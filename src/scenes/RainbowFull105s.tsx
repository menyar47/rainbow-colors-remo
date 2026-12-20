import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ClayDefs } from "../components/ClayFilters";
import { ConfettiBurst } from "../components/ConfettiBurst";
import { KaraokeBar } from "../components/KaraokeBar";
import { ColorProgressPills, TitleBadge } from "../components/TitleBadge";
import { SONG_SECTIONS, SYNCED_SONG_LYRICS } from "../data/songTimeline";
import {
  VIDEO_AVAILABILITY,
  type VideoClipKey,
} from "../data/videoAvailability";
import { PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH } from "../theme/palette";
import { stepFrame } from "../utils/stopMotion";

const S = SONG_SECTIONS;
const CROSS_FADE = 18; // 0.6s smooth cross-dissolve overlap between clips

interface ClipSegmentProps {
  clipKey: VideoClipKey;
  videoSrc: string;
  fallbackImgSrc: string;
  durationInFrames: number;
  playbackRate?: number;
  startFrom?: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;
  zIndex: number;
}

/**
 * Plays one zero-loop muted `<OffthreadVideo>` clip inside a `<Sequence>` when
 * available in `public/videos/`, or cleanly falls back to its matching
 * `public/scenes/*.jpg` plate if missing. Uses only a very subtle 1.00–1.035
 * breathing scale so real claymation character animation shines cleanly.
 */
const ClipSegment: React.FC<ClipSegmentProps> = ({
  clipKey,
  videoSrc,
  fallbackImgSrc,
  durationInFrames,
  playbackRate = 1,
  startFrom = 0,
  fadeInFrames = 0,
  fadeOutFrames = 0,
  zIndex,
}) => {
  const localFrame = useCurrentFrame();
  const sf = stepFrame(localFrame, 3);

  const fadeIn =
    fadeInFrames > 0
      ? interpolate(localFrame, [0, fadeInFrames], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const fadeOut =
    fadeOutFrames > 0
      ? interpolate(
          localFrame,
          [durationInFrames - fadeOutFrames, durationInFrames],
          [1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        )
      : 1;
  const opacity = fadeIn * fadeOut;

  const progress = interpolate(localFrame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const breathScale = 1.0 + 0.024 * progress + 0.01 * Math.sin(sf * 0.06);

  const useVideo = VIDEO_AVAILABILITY[clipKey];

  return (
    <AbsoluteFill
      style={{
        opacity,
        overflow: "hidden",
        zIndex,
        backgroundColor: "#1B1512",
      }}
    >
      <AbsoluteFill
        style={{
          transform: `scale(${breathScale.toFixed(4)})`,
          transformOrigin: "center center",
        }}
      >
        {useVideo ? (
          <OffthreadVideo
            src={staticFile(videoSrc)}
            muted
            volume={0}
            playbackRate={playbackRate}
            startFrom={startFrom}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <Img
            src={staticFile(fallbackImgSrc)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Soft drifting clay-sparkle & twinkling star layer for Choruses and Finale. */
const ChorusSparkles: React.FC<{ frame: number; intensity: number }> = ({
  frame,
  intensity,
}) => {
  if (intensity <= 0.01) return null;
  const sf = stepFrame(frame, 3);
  const colors = [
    PALETTE.yellowLight,
    PALETTE.redLight,
    PALETTE.orangeLight,
    PALETTE.greenLight,
    PALETTE.blueLight,
    PALETTE.violetLight,
    "#FFFFFF",
  ];

  return (
    <svg
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        pointerEvents: "none",
        opacity: intensity,
        zIndex: 24,
      }}
    >
      {Array.from({ length: 24 }).map((_, i) => {
        const baseX = ((i * 197 + 80) % 1760) + 80;
        const baseY = ((i * 131 + 70) % 620) + 60;
        const driftY = Math.sin(sf * 0.08 + i * 1.1) * 18;
        const pulse = 0.45 + 0.55 * Math.abs(Math.sin(sf * 0.14 + i * 0.9));
        const r = (9 + (i % 4) * 4) * pulse;
        const rot = sf * 1.6 + i * 29;
        const col = colors[i % colors.length];
        return (
          <g
            key={i}
            transform={`translate(${baseX}, ${baseY + driftY}) rotate(${rot})`}
            opacity={0.4 + 0.6 * pulse}
          >
            <path
              d={`M 0 ${-r * 1.4} L ${r * 0.36} ${-r * 0.36} L ${r * 1.4} 0 L ${r * 0.36} ${r * 0.36} L 0 ${r * 1.4} L ${-r * 0.36} ${r * 0.36} L ${-r * 1.4} 0 L ${-r * 0.36} ${-r * 0.36} Z`}
              fill={col}
            />
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Zero-Loop 10-Clip Claymation Movie (`Rainbow-Full-105s`, 3,253 frames @ 30 fps)
 * stitched tightly to `public/audio/sing_the_rainbow_together.mp3`, featuring
 * Option A floating sculpted Play-Doh bubble titles (NO box/button!) and
 * word-by-word squash-and-stretch entrance/exit animations.
 */
export const RainbowFull105s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sf2 = stepFrame(frame, 2);
  const sf3 = stepFrame(frame, 3);
  const beatPeriod = 15; // 120 BPM @ 30 fps
  const beatWave = Math.abs(Math.sin((sf2 / beatPeriod) * Math.PI));

  const inChorus1 = frame >= S.chorus1Start && frame < S.verse3Yellow;
  const inChorus2 = frame >= S.chorus2Start && frame < S.verse5Blue;
  const inFinale = frame >= S.finaleRollCall;

  // --- Active accent color & progress dot count ---
  let accent: string = PALETTE.red;
  let accentLight: string = PALETTE.redLight;
  let activeCount: 1 | 2 | 3 | 4 | 5 | 6 | 7 = 1;

  if (frame < S.verse2Orange) {
    accent = PALETTE.red;
    accentLight = PALETTE.redLight;
    activeCount = 1;
  } else if (frame < S.verse3Yellow) {
    accent = PALETTE.orange;
    accentLight = PALETTE.orangeLight;
    activeCount = 2;
  } else if (frame < S.verse4Green) {
    accent = PALETTE.yellowDark;
    accentLight = PALETTE.yellowLight;
    activeCount = 3;
  } else if (frame < S.verse5Blue) {
    accent = PALETTE.green;
    accentLight = PALETTE.greenLight;
    activeCount = 4;
  } else if (frame < S.verse6Indigo) {
    accent = PALETTE.blue;
    accentLight = PALETTE.blueLight;
    activeCount = 5;
  } else if (frame < S.verse7Violet) {
    accent = PALETTE.indigo;
    accentLight = PALETTE.indigoLight;
    activeCount = 6;
  } else {
    accent = PALETTE.violet;
    accentLight = PALETTE.violetLight;
    activeCount = 7;
  }

  // Soft warm light-leak bloom on Chorus 1, Chorus 2 & Grand Finale
  const lightLeakStrength =
    (inChorus1 ? 0.18 : inChorus2 ? 0.22 : inFinale ? 0.18 : 0.0) *
    (0.65 + 0.35 * beatWave);

  const sparkleIntensity = inChorus1 ? 0.78 : inChorus2 ? 0.9 : inFinale ? 1 : 0;

  // Soft twilight fade-out on "Bye-bye!"
  const endFadeOut = interpolate(frame, [S.songEnd - 40, S.songEnd], [0, 0.78], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1B1512", overflow: "hidden" }}>
      {/* Master soundtrack (all 10 video clips below are muted) */}
      <Audio src={staticFile("audio/sing_the_rainbow_together.mp3")} />

      {/* Hidden SVG defs providing sculpted 3D clay gradients for ConfettiBurst */}
      <svg
        width={0}
        height={0}
        style={{ position: "absolute", pointerEvents: "none" }}
        aria-hidden
      >
        <ClayDefs boilSeed={Math.floor(frame / 3)} />
      </svg>

      {/* --- 1. Intro: 00-intro.mp4 (0-285 f / 00:00.0-00:09.5, 9.5 s @ 1.0x) --- */}
      <Sequence from={0} durationInFrames={S.verse1Red + 9}>
        <ClipSegment
          clipKey="intro"
          videoSrc="videos/00-intro.mp4"
          fallbackImgSrc="scenes/01-intro-red.jpg"
          durationInFrames={S.verse1Red + 9}
          playbackRate={1.0}
          fadeOutFrames={CROSS_FADE}
          zIndex={1}
        />
      </Sequence>

      {/* --- 2. Verse 1 RED: 01-red.mp4 (285-525 f / 00:09.5-00:17.5, 8.0 s @ 1.0x) --- */}
      <Sequence from={S.verse1Red - 9} durationInFrames={S.verse2Orange - S.verse1Red + 18}>
        <ClipSegment
          clipKey="red"
          videoSrc="videos/01-red.mp4"
          fallbackImgSrc="scenes/01-intro-red.jpg"
          durationInFrames={S.verse2Orange - S.verse1Red + 18}
          playbackRate={1.0}
          fadeInFrames={CROSS_FADE}
          fadeOutFrames={CROSS_FADE}
          zIndex={2}
        />
      </Sequence>

      {/* --- 3. Verse 2 ORANGE: 02-orange.mp4 (525-765 f / 00:17.5-00:25.5, 8.0 s @ 1.0x, NO loop) --- */}
      <Sequence from={S.verse2Orange - 9} durationInFrames={S.chorus1Start - S.verse2Orange + 18}>
        <ClipSegment
          clipKey="orange"
          videoSrc="videos/02-orange.mp4"
          fallbackImgSrc="scenes/02-orange-chorus1.jpg"
          durationInFrames={S.chorus1Start - S.verse2Orange + 18}
          playbackRate={1.0}
          fadeInFrames={CROSS_FADE}
          fadeOutFrames={CROSS_FADE}
          zIndex={3}
        />
      </Sequence>

      {/* --- 4. Chorus 1 Dance Party: 02b-chorus1-bridge.mp4 (765-1200 f / 00:25.5-00:40.0, 14.5 s @ 0.72x) --- */}
      <Sequence from={S.chorus1Start - 9} durationInFrames={S.verse3Yellow - S.chorus1Start + 18}>
        <ClipSegment
          clipKey="chorus1Bridge"
          videoSrc="videos/02b-chorus1-bridge.mp4"
          fallbackImgSrc="scenes/02-orange-chorus1.jpg"
          durationInFrames={S.verse3Yellow - S.chorus1Start + 18}
          playbackRate={0.72}
          fadeInFrames={CROSS_FADE}
          fadeOutFrames={CROSS_FADE}
          zIndex={4}
        />
      </Sequence>

      {/* --- 5. Yellow -> Green: 03-yellow-green.mp4 (1200-1725 f / 00:40.0-00:57.5, 17.5 s @ 0.60x, NO loop) --- */}
      <Sequence from={S.verse3Yellow - 9} durationInFrames={S.chorus2Start - S.verse3Yellow + 18}>
        <ClipSegment
          clipKey="yellowGreen"
          videoSrc="videos/03-yellow-green.mp4"
          fallbackImgSrc="scenes/03-yellow-green-chorus2.jpg"
          durationInFrames={S.chorus2Start - S.verse3Yellow + 18}
          playbackRate={0.60}
          fadeInFrames={CROSS_FADE}
          fadeOutFrames={CROSS_FADE}
          zIndex={5}
        />
      </Sequence>

      {/* --- 6. Chorus 2 4-Friend Dance: 03b-chorus2-bridge.mp4 (1725-2145 f / 00:57.5-01:11.5, 14.0 s @ 0.75x) --- */}
      <Sequence from={S.chorus2Start - 9} durationInFrames={S.verse5Blue - S.chorus2Start + 18}>
        <ClipSegment
          clipKey="chorus2Bridge"
          videoSrc="videos/03b-chorus2-bridge.mp4"
          fallbackImgSrc="scenes/03-yellow-green-chorus2.jpg"
          durationInFrames={S.verse5Blue - S.chorus2Start + 18}
          playbackRate={0.75}
          fadeInFrames={CROSS_FADE}
          fadeOutFrames={CROSS_FADE}
          zIndex={6}
        />
      </Sequence>

      {/* --- 7. Verse 5 BLUE: 04-blue.mp4 (2145-2385 f / 01:11.5-01:19.5, 8.0 s trim @ 1.0x) --- */}
      <Sequence from={S.verse5Blue - 9} durationInFrames={S.verse6Indigo - S.verse5Blue + 18}>
        <ClipSegment
          clipKey="blue"
          videoSrc="videos/04-blue.mp4"
          fallbackImgSrc="scenes/04-blue.jpg"
          durationInFrames={S.verse6Indigo - S.verse5Blue + 18}
          playbackRate={1.0}
          fadeInFrames={CROSS_FADE}
          fadeOutFrames={CROSS_FADE}
          zIndex={7}
        />
      </Sequence>

      {/* --- 8. Verse 6 INDIGO: 05-indigo.mp4 (2385-2685 f / 01:19.5-01:29.5, 10.0 s @ 1.0x) --- */}
      <Sequence from={S.verse6Indigo - 9} durationInFrames={S.verse7Violet - S.verse6Indigo + 18}>
        <ClipSegment
          clipKey="indigo"
          videoSrc="videos/05-indigo.mp4"
          fallbackImgSrc="scenes/05-indigo.jpg"
          durationInFrames={S.verse7Violet - S.verse6Indigo + 18}
          playbackRate={1.0}
          fadeInFrames={CROSS_FADE}
          fadeOutFrames={CROSS_FADE}
          zIndex={8}
        />
      </Sequence>

      {/* --- 9. Verse 7 VIOLET: 06-violet-finale.mp4 (2685-2985 f / 01:29.5-01:39.5, 10.0 s @ 1.0x, NO loop) --- */}
      <Sequence from={S.verse7Violet - 9} durationInFrames={2985 - S.verse7Violet + 18}>
        <ClipSegment
          clipKey="violetFinale"
          videoSrc="videos/06-violet-finale.mp4"
          fallbackImgSrc="scenes/06-violet-finale.jpg"
          durationInFrames={2985 - S.verse7Violet + 18}
          playbackRate={1.0}
          fadeInFrames={CROSS_FADE}
          fadeOutFrames={CROSS_FADE}
          zIndex={9}
        />
      </Sequence>

      {/* --- 10. Grand Finale Goodbye: 06b-finale-goodbye.mp4 (2985-3253 f / 01:39.5-01:48.4, 8.9 s @ 1.0x) --- */}
      <Sequence from={2976} durationInFrames={S.songEnd - 2976}>
        <ClipSegment
          clipKey="finaleGoodbye"
          videoSrc="videos/06b-finale-goodbye.mp4"
          fallbackImgSrc="scenes/06-violet-finale.jpg"
          durationInFrames={S.songEnd - 2976}
          playbackRate={1.0}
          fadeInFrames={CROSS_FADE}
          fadeOutFrames={0}
          zIndex={10}
        />
      </Sequence>

      {/* --- Warm Studio Light-Leak Bloom (Choruses & Finale) --- */}
      {lightLeakStrength > 0.01 && (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 20,
            mixBlendMode: "screen",
            opacity: lightLeakStrength,
            background: inChorus2
              ? "radial-gradient(circle at 18% 22%, rgba(255,226,148,0.95) 0%, rgba(164,238,186,0.45) 38%, rgba(0,0,0,0) 72%)"
              : inFinale
              ? "radial-gradient(circle at 50% 18%, rgba(255,216,158,0.9) 0%, rgba(186,140,255,0.48) 42%, rgba(0,0,0,0) 76%)"
              : "radial-gradient(circle at 82% 20%, rgba(255,210,120,0.95) 0%, rgba(255,148,96,0.42) 38%, rgba(0,0,0,0) 70%)",
          }}
        />
      )}

      {/* --- Subtle Studio Film Grain --- */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 21,
          opacity: 0.04,
          mixBlendMode: "overlay",
        }}
        aria-hidden
      >
        <filter id="cinemaGrain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="2"
            seed={sf3 % 47}
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#cinemaGrain)" />
      </svg>

      {/* --- Warm Studio Corner Vignette --- */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          zIndex: 22,
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 58%, rgba(24,14,8,0.34) 100%)",
        }}
      />

      {/* --- Popping Clay Sparkles & Confetti Bursts --- */}
      <ChorusSparkles frame={frame} intensity={sparkleIntensity} />
      <ConfettiBurst frame={frame} startFrame={S.chorus1Start + 25} />
      <ConfettiBurst frame={frame} startFrame={S.chorus2Start + 25} />
      <ConfettiBurst frame={frame} startFrame={S.finaleRollCall} />

      {/* --- Option A: Floating 3D Sculpted Play-Doh Bubble Titles (NO box!) --- */}
      <TitleBadge
        title="Sunny Rainbow Valley"
        subtitle="Let's sing the rainbow together!"
        accentColor={PALETTE.orange}
        frame={frame}
        fps={fps}
        appearFrame={18}
        hideFrame={S.verse1Red - 24}
      />
      <TitleBadge
        title="Color 1: RED!"
        subtitle="Ruby the Red Robin"
        accentColor={PALETTE.red}
        frame={frame}
        fps={fps}
        appearFrame={S.verse1Red}
        hideFrame={S.verse1Red + 58}
      />
      <TitleBadge
        title="Color 2: ORANGE!"
        subtitle="Pip the Orange Fox"
        accentColor={PALETTE.orange}
        frame={frame}
        fps={fps}
        appearFrame={S.verse2Orange}
        hideFrame={S.verse2Orange + 58}
      />
      <TitleBadge
        title="Sing the Rainbow!"
        subtitle="Chorus Dance Party"
        accentColor={PALETTE.orange}
        frame={frame}
        fps={fps}
        appearFrame={S.chorus1Start + 10}
        hideFrame={S.chorus1Start + 102}
      />
      <TitleBadge
        title="Color 3: YELLOW!"
        subtitle="Sunny the Yellow Chick"
        accentColor={PALETTE.yellowDark}
        frame={frame}
        fps={fps}
        appearFrame={S.verse3Yellow}
        hideFrame={S.verse3Yellow + 58}
      />
      <TitleBadge
        title="Color 4: GREEN!"
        subtitle="Fern the Green Frog"
        accentColor={PALETTE.green}
        frame={frame}
        fps={fps}
        appearFrame={S.verse4Green}
        hideFrame={S.verse4Green + 58}
      />
      <TitleBadge
        title="Dance Together!"
        subtitle="All 7 Colors Shining Bright"
        accentColor={PALETTE.blue}
        frame={frame}
        fps={fps}
        appearFrame={S.chorus2Start + 10}
        hideFrame={S.chorus2Start + 102}
      />
      <TitleBadge
        title="Color 5: BLUE!"
        subtitle="Skye the Blue Whale"
        accentColor={PALETTE.blue}
        frame={frame}
        fps={fps}
        appearFrame={S.verse5Blue}
        hideFrame={S.verse5Blue + 58}
      />
      <TitleBadge
        title="Color 6: INDIGO!"
        subtitle="Indy the Indigo Owl"
        accentColor={PALETTE.indigo}
        frame={frame}
        fps={fps}
        appearFrame={S.verse6Indigo}
        hideFrame={S.verse6Indigo + 58}
      />
      <TitleBadge
        title="Color 7: VIOLET!"
        subtitle="Vivi the Violet Butterfly"
        accentColor={PALETTE.violet}
        frame={frame}
        fps={fps}
        appearFrame={S.verse7Violet}
        hideFrame={S.verse7Violet + 58}
      />
      <TitleBadge
        title="All 7 Rainbow Colors!"
        subtitle="Yay for colors! Bye-bye!"
        accentColor={PALETTE.violet}
        frame={frame}
        fps={fps}
        appearFrame={S.finaleCelebrate}
        hideFrame={S.songEnd - 22}
      />

      {/* --- Compact Rainbow Progress Dots --- */}
      <ColorProgressPills activeCount={activeCount} frame={frame} fps={fps} />

      {/* --- Bottom Safe-Zone Karaoke Pill --- */}
      <KaraokeBar
        lines={SYNCED_SONG_LYRICS}
        frame={frame}
        accentColor={accent}
        accentLight={accentLight}
      />

      {/* --- Gentle Closing Fade on "Bye-bye!" --- */}
      {endFadeOut > 0.005 && (
        <AbsoluteFill
          style={{
            backgroundColor: "#140D1A",
            opacity: endFadeOut,
            pointerEvents: "none",
            zIndex: 50,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
