import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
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
import { PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH } from "../theme/palette";
import { stepFrame } from "../utils/stopMotion";

const S = SONG_SECTIONS;

/** Safely clamp Ken Burns pan so edges never expose empty space, even under tilt. */
const clampPan = (tx: number, ty: number, scale: number, extraMargin = 32) => {
  const maxX = Math.max(0, ((scale - 1) / 2) * VIDEO_WIDTH - extraMargin);
  const maxY = Math.max(0, ((scale - 1) / 2) * VIDEO_HEIGHT - extraMargin);
  return {
    x: Math.max(-maxX, Math.min(maxX, tx)),
    y: Math.max(-maxY, Math.min(maxY, ty)),
  };
};

interface CameraPose {
  scale: number;
  x: number;
  y: number;
  rotate?: number;
}

const interpolatePose = (
  frame: number,
  frames: number[],
  scales: number[],
  xs: number[],
  ys: number[]
): CameraPose => {
  const opts = {
    extrapolateLeft: "clamp" as const,
    extrapolateRight: "clamp" as const,
    easing: Easing.inOut(Easing.cubic),
  };
  const scale = interpolate(frame, frames, scales, opts);
  const rawX = interpolate(frame, frames, xs, opts);
  const rawY = interpolate(frame, frames, ys, opts);
  const clamped = clampPan(rawX, rawY, scale);
  return { scale, x: clamped.x, y: clamped.y };
};

interface ScenePlateProps {
  src: string;
  pose: CameraPose;
  opacity: number;
  irisRadiusPct?: number; // 0..150 when doing a circular iris wipe reveal
  zIndex: number;
}

const ScenePlate: React.FC<ScenePlateProps> = ({
  src,
  pose,
  opacity,
  irisRadiusPct,
  zIndex,
}) => {
  if (opacity <= 0.005) return null;
  const clipPath =
    irisRadiusPct !== undefined && irisRadiusPct < 149
      ? `circle(${irisRadiusPct}% at 50% 50%)`
      : undefined;

  return (
    <AbsoluteFill
      style={{
        opacity,
        clipPath,
        overflow: "hidden",
        zIndex,
        backgroundColor: "#1B1512",
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `translate3d(${pose.x.toFixed(1)}px, ${pose.y.toFixed(1)}px, 0) scale(${pose.scale.toFixed(4)}) rotate(${(pose.rotate ?? 0).toFixed(2)}deg)`,
          transformOrigin: "center center",
        }}
      />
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
 * Cinema-style miniature claymation music video (108.4 s / 3253 frames @ 30 fps)
 * built directly around the 6 generated Aardman-style claymation image plates
 * in `public/scenes/` and tightly synced to `sing_the_rainbow_together.mp3`.
 */
export const RainbowFull105s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Stepped stop-motion frame ("on 3s" for micro-jitter/breath, "on 2s" for snappy dance hits)
  const sf3 = stepFrame(frame, 3);
  const sf2 = stepFrame(frame, 2);

  // 120 BPM = 2 beats/sec = 1 beat every 15 frames at 30 fps
  const beatPeriod = 15;
  const beatWave = Math.abs(Math.sin((sf2 / beatPeriod) * Math.PI));
  const beatIndex = Math.floor(sf2 / beatPeriod);
  const inChorus1 = frame >= S.chorus1Start && frame < S.verse3Yellow;
  const inChorus2 = frame >= S.chorus2Start && frame < S.verse5Blue;
  const inFinale = frame >= S.finaleRollCall;
  const isDanceSection = inChorus1 || inChorus2 || inFinale;

  // Gentle stepped stop-motion camera breath & dance bounce
  const breathY = Math.sin(sf3 * 0.14) * 3.5;
  const breathScale = Math.sin(sf3 * 0.09) * 0.004;
  const danceBounceY = isDanceSection ? -beatWave * 11 : 0;
  const danceScale = isDanceSection ? beatWave * 0.024 : 0;
  const danceTilt = isDanceSection
    ? (beatIndex % 2 === 0 ? 1 : -1) *
      (inChorus2 ? 1.6 : inFinale ? 1.0 : 1.3) *
      Math.sin(((sf2 % beatPeriod) / beatPeriod) * Math.PI)
    : Math.sin(sf3 * 0.06) * 0.25;

  const applyFeel = (pose: CameraPose): CameraPose => {
    const scale = pose.scale + breathScale + danceScale;
    const clamped = clampPan(pose.x, pose.y + breathY + danceBounceY, scale);
    return {
      scale,
      x: clamped.x,
      y: clamped.y,
      rotate: danceTilt,
    };
  };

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

  // --- Act 1: 01-intro-red.jpg (0 -> 525) ---
  const p1Pose = applyFeel(
    interpolatePose(
      frame,
      [0, 225, 285, 348, 378, 412, 468, 525],
      [1.04, 1.12, 1.24, 1.32, 1.34, 1.32, 1.10, 1.05],
      [0, 0, 0, 195, -140, -250, -30, 0],
      [0, -10, 38, -110, -128, -58, -12, 0]
    )
  );
  const p1Opacity = interpolate(frame, [510, 535], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Act 2: 02-orange-chorus1.jpg (525 -> 1200) ---
  // Iris wipe reveal entering Act 2
  const p2Iris = interpolate(frame, [510, 538], [0, 150], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const p2Pose = applyFeel(
    interpolatePose(
      frame,
      [510, 592, 622, 654, 708, 765, 860, 960, 1080, 1200],
      [1.06, 1.14, 1.28, 1.30, 1.32, 1.08, 1.14, 1.10, 1.16, 1.07],
      [0, -35, 215, -265, -245, 0, 45, -55, 20, 0],
      [0, 12, -120, 24, -140, 30, 8, -18, 12, 0]
    )
  );
  const p2Opacity =
    interpolate(frame, [510, 520], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [1182, 1212], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // --- Act 3: 03-yellow-green-chorus2.jpg (1200 -> 2145) ---
  // Smooth cross-dissolve in; pan left for Yellow (Sunny/sunflower/banana/bee),
  // pan right for Green (Fern/broccoli/pear), pull wide for Chorus 2!
  const p3Pose = applyFeel(
    interpolatePose(
      frame,
      [1182, 1270, 1320, 1360, 1415, 1485, 1545, 1605, 1668, 1725, 1850, 1980, 2145],
      [1.06, 1.24, 1.32, 1.30, 1.26, 1.08, 1.26, 1.28, 1.34, 1.08, 1.15, 1.10, 1.06],
      [0, 195, 280, 295, 190, 25, -145, -235, -310, 0, -40, 45, 0],
      [0, -85, -15, 55, -100, 18, -90, 36, -90, 12, -12, 14, 0]
    )
  );
  const p3Opacity =
    interpolate(frame, [1182, 1212], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [2126, 2158], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // --- Act 4: 04-blue.jpg (2145 -> 2385) ---
  // Circular iris wipe reveal entering the Rainbow Amphitheater
  const p4Iris = interpolate(frame, [2126, 2156], [0, 150], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const p4Pose = applyFeel(
    interpolatePose(
      frame,
      [2126, 2210, 2245, 2275, 2328, 2385],
      [1.06, 1.24, 1.30, 1.32, 1.30, 1.06],
      [0, 0, 195, -180, -235, 0],
      [0, -90, -145, 40, 145, 8]
    )
  );
  const p4Opacity =
    interpolate(frame, [2126, 2138], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [2368, 2400], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // --- Act 5: 05-indigo.jpg (2385 -> 2685) ---
  const p5Pose = applyFeel(
    interpolatePose(
      frame,
      [2368, 2460, 2498, 2532, 2590, 2685],
      [1.06, 1.28, 1.32, 1.34, 1.36, 1.06],
      [0, -220, -52, 180, 145, 0],
      [0, 18, -148, -96, -155, 12]
    )
  );
  const p5Opacity =
    interpolate(frame, [2368, 2400], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [2666, 2700], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // --- Act 6: 06-violet-finale.jpg (2685 -> 3253) ---
  // Focus right on Vivi & grapes/plum during Violet verse, then slowly pull out
  // across all 7 cheering friends waving goodbye!
  const p6Pose = applyFeel(
    interpolatePose(
      frame,
      [2666, 2758, 2816, 2880, 2995, 3105, 3253],
      [1.06, 1.28, 1.32, 1.20, 1.08, 1.04, 1.02],
      [0, -255, -268, -90, 0, 0, 0],
      [0, -32, -142, -25, 0, 0, 0]
    )
  );
  const p6Opacity = interpolate(frame, [2666, 2700], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // --- Warm light-leak bloom on Chorus 1, Chorus 2 & Grand Finale ---
  const lightLeakStrength =
    (inChorus1 ? 0.24 : inChorus2 ? 0.28 : inFinale ? 0.22 : 0.0) *
    (0.65 + 0.35 * beatWave);

  // --- Soft farewell fade at the very end ---
  const endFadeOut = interpolate(frame, [S.songEnd - 38, S.songEnd], [0, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sparkleIntensity = inChorus1 ? 0.8 : inChorus2 ? 0.92 : inFinale ? 1 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1B1512", overflow: "hidden" }}>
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

      {/* --- 6 Aardman-Style Claymation Scene Plates --- */}
      <ScenePlate
        src="scenes/01-intro-red.jpg"
        pose={p1Pose}
        opacity={p1Opacity}
        zIndex={1}
      />
      <ScenePlate
        src="scenes/02-orange-chorus1.jpg"
        pose={p2Pose}
        opacity={p2Opacity}
        irisRadiusPct={frame < 542 ? p2Iris : undefined}
        zIndex={2}
      />
      <ScenePlate
        src="scenes/03-yellow-green-chorus2.jpg"
        pose={p3Pose}
        opacity={p3Opacity}
        zIndex={3}
      />
      <ScenePlate
        src="scenes/04-blue.jpg"
        pose={p4Pose}
        opacity={p4Opacity}
        irisRadiusPct={frame < 2160 ? p4Iris : undefined}
        zIndex={4}
      />
      <ScenePlate
        src="scenes/05-indigo.jpg"
        pose={p5Pose}
        opacity={p5Opacity}
        zIndex={5}
      />
      <ScenePlate
        src="scenes/06-violet-finale.jpg"
        pose={p6Pose}
        opacity={p6Opacity}
        zIndex={6}
      />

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
          opacity: 0.065,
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
            "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 56%, rgba(24,14,8,0.42) 100%)",
        }}
      />

      {/* --- Popping Clay Sparkles & Confetti Bursts --- */}
      <ChorusSparkles frame={frame} intensity={sparkleIntensity} />
      <ConfettiBurst frame={frame} startFrame={S.chorus1Start + 25} />
      <ConfettiBurst frame={frame} startFrame={S.chorus2Start + 25} />
      <ConfettiBurst frame={frame} startFrame={S.finaleRollCall} />

      {/* --- Section Title Cards --- */}
      <TitleBadge
        title="Sunny Rainbow Valley"
        subtitle="Let's sing the rainbow together!"
        accentColor={PALETTE.orange}
        frame={frame}
        fps={fps}
        appearFrame={18}
        hideFrame={S.verse1Red - 14}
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
        hideFrame={S.chorus1Start + 105}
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
        hideFrame={S.chorus2Start + 105}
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
        hideFrame={S.songEnd + 10}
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

      {/* --- Gentle Closing Fade --- */}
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
