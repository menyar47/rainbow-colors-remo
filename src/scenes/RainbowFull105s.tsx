import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  FernCharacter,
  IndyCharacter,
  PipCharacter,
  RubyCharacter,
  SkyeCharacter,
  SunnyCharacter,
  ViviCharacter,
} from "../components/Characters";
import {
  AppleIcon,
  BalloonIcon,
  BananaIcon,
  BeeIcon,
  BlueberryIcon,
  BroccoliIcon,
  ButterflyIcon,
  CarrotIcon,
  GrapesIcon,
  InkDropIcon,
  IrisFlowerIcon,
  JeansIcon,
  LadybugIcon,
  LeafIcon,
  OrangeFruitIcon,
  PearIcon,
  PlumIcon,
  RaindropIcon,
  SpotObjectBadge,
  StrawberryIcon,
  SunflowerIcon,
  VioletFlowerIcon,
} from "../components/ColorObjects";
import { ConfettiBurst } from "../components/ConfettiBurst";
import { KaraokeBar } from "../components/KaraokeBar";
import { MeadowWorld } from "../components/MeadowWorld";
import { ColorProgressPills, TitleBadge } from "../components/TitleBadge";
import { SONG_SECTIONS, SYNCED_SONG_LYRICS } from "../data/songTimeline";
import {
  HANDOFF_POSITIONS,
  PALETTE,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "../theme/palette";

const S = SONG_SECTIONS;

/**
 * Full 108.4 s (3253 frames @ 30 fps) animated music video tightly synced to
 * `public/audio/sing_the_rainbow_together.mp3`.
 */
export const RainbowFull105s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- Active accent color & progress pill count per section ---
  let accent: string = PALETTE.red;
  let accentLight: string = PALETTE.redLight;
  let activeCount: 1 | 2 | 3 | 4 | 5 | 6 | 7 = 1;

  if (frame < S.verse2Orange) {
    accent = PALETTE.red;
    accentLight = PALETTE.redLight;
    activeCount = 1;
  } else if (frame < S.chorus1Start) {
    accent = PALETTE.orange;
    accentLight = PALETTE.orangeLight;
    activeCount = 2;
  } else if (frame < S.verse3Yellow) {
    accent = PALETTE.orange;
    accentLight = PALETTE.orangeLight;
    activeCount = 2;
  } else if (frame < S.verse4Green) {
    accent = PALETTE.yellowDark;
    accentLight = PALETTE.yellowLight;
    activeCount = 3;
  } else if (frame < S.chorus2Start) {
    accent = PALETTE.green;
    accentLight = PALETTE.greenLight;
    activeCount = 4;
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

  // --- Progressive rainbow band drawing + glowing chorus previews ---
  const inChorus1 = frame >= S.chorus1Start && frame < S.verse3Yellow;
  const inChorus2 = frame >= S.chorus2Start && frame < S.verse5Blue;
  const inFinale = frame >= S.finaleRollCall;

  const chorus1Preview = interpolate(
    frame,
    [S.chorus1Start, S.chorus1Start + 42, S.verse3Yellow - 24, S.verse3Yellow],
    [0, 0.9, 0.9, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const chorus2Preview = interpolate(
    frame,
    [S.chorus2Start, S.chorus2Start + 36, S.verse5Blue - 24, S.verse5Blue],
    [0, 0.92, 0.92, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const redBand = interpolate(frame, [S.verse1Red + 120, S.verse1Red + 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const orangeBand = interpolate(frame, [S.verse2Orange + 120, S.verse2Orange + 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const yellowBand = Math.max(
    chorus1Preview,
    interpolate(frame, [S.verse3Yellow + 120, S.verse3Yellow + 215], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    })
  );
  const greenBand = Math.max(
    chorus1Preview,
    interpolate(frame, [S.verse4Green + 115, S.verse4Green + 205], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    })
  );
  const blueBand = Math.max(
    chorus1Preview,
    chorus2Preview,
    interpolate(frame, [S.verse5Blue + 115, S.verse5Blue + 205], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    })
  );
  const indigoBand = Math.max(
    chorus1Preview,
    chorus2Preview,
    interpolate(frame, [S.verse6Indigo + 115, S.verse6Indigo + 215], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    })
  );
  const violetBand = Math.max(
    chorus1Preview,
    chorus2Preview,
    interpolate(frame, [S.verse7Violet + 110, S.verse7Violet + 195], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    })
  );

  const rainbowShimmer = inChorus1 || inChorus2 || inFinale ? 0.92 : 0.35;

  // --- Smooth cast scale & positions across the whole song ---
  const castScale = interpolate(
    frame,
    [
      0,
      S.verse3Yellow,
      S.verse4Green,
      S.verse4Green + 60,
      S.verse5Blue,
      S.verse5Blue + 60,
      S.verse6Indigo,
      S.verse6Indigo + 60,
      S.verse7Violet,
      S.verse7Violet + 60,
    ],
    [
      1.0,
      1.0,
      1.0,
      HANDOFF_POSITIONS.v4Scale,
      HANDOFF_POSITIONS.v4Scale,
      HANDOFF_POSITIONS.v5Scale,
      HANDOFF_POSITIONS.v5Scale,
      HANDOFF_POSITIONS.v6Scale,
      HANDOFF_POSITIONS.v6Scale,
      HANDOFF_POSITIONS.v7Scale,
    ],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) }
  );

  const rubyX = interpolate(
    frame,
    [
      0,
      S.verse1Red,
      S.verse1Red + 56,
      S.verse2Orange,
      S.verse2Orange + 50,
      S.verse4Green,
      S.verse4Green + 60,
      S.verse5Blue,
      S.verse5Blue + 60,
      S.verse6Indigo,
      S.verse6Indigo + 60,
      S.verse7Violet,
      S.verse7Violet + 60,
    ],
    [
      -180,
      -140,
      HANDOFF_POSITIONS.v1EndRuby.x,
      HANDOFF_POSITIONS.v1EndRuby.x,
      HANDOFF_POSITIONS.v2EndRuby.x,
      HANDOFF_POSITIONS.v3EndRuby.x,
      HANDOFF_POSITIONS.v4End.ruby.x,
      HANDOFF_POSITIONS.v4End.ruby.x,
      HANDOFF_POSITIONS.v5End.ruby.x,
      HANDOFF_POSITIONS.v5End.ruby.x,
      HANDOFF_POSITIONS.v6End.ruby.x,
      HANDOFF_POSITIONS.v6End.ruby.x,
      HANDOFF_POSITIONS.v7End.ruby.x,
    ],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const rubyY = interpolate(
    frame,
    [0, S.verse4Green, S.verse4Green + 60, S.verse5Blue + 60, S.verse6Indigo + 60, S.verse7Violet + 60],
    [690, 690, 700, 710, 718, 724],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const pipX = interpolate(
    frame,
    [
      S.verse2Orange,
      S.verse2Orange + 58,
      S.verse4Green,
      S.verse4Green + 60,
      S.verse5Blue,
      S.verse5Blue + 60,
      S.verse6Indigo,
      S.verse6Indigo + 60,
      S.verse7Violet,
      S.verse7Violet + 60,
    ],
    [
      2080,
      HANDOFF_POSITIONS.v2EndPip.x,
      HANDOFF_POSITIONS.v3EndPip.x,
      HANDOFF_POSITIONS.v4End.pip.x,
      HANDOFF_POSITIONS.v4End.pip.x,
      HANDOFF_POSITIONS.v5End.pip.x,
      HANDOFF_POSITIONS.v5End.pip.x,
      HANDOFF_POSITIONS.v6End.pip.x,
      HANDOFF_POSITIONS.v6End.pip.x,
      HANDOFF_POSITIONS.v7End.pip.x,
    ],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const pipY = interpolate(
    frame,
    [0, S.verse4Green, S.verse4Green + 60, S.verse5Blue + 60, S.verse6Indigo + 60, S.verse7Violet + 60],
    [695, 695, 704, 712, 720, 726],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const sunnyX = interpolate(
    frame,
    [
      S.verse3Yellow,
      S.verse3Yellow + 58,
      S.verse4Green,
      S.verse4Green + 60,
      S.verse5Blue,
      S.verse5Blue + 60,
      S.verse6Indigo,
      S.verse6Indigo + 60,
      S.verse7Violet,
      S.verse7Violet + 60,
    ],
    [
      2080,
      HANDOFF_POSITIONS.v3EndSunny.x,
      HANDOFF_POSITIONS.v3EndSunny.x,
      HANDOFF_POSITIONS.v4End.sunny.x,
      HANDOFF_POSITIONS.v4End.sunny.x,
      HANDOFF_POSITIONS.v5End.sunny.x,
      HANDOFF_POSITIONS.v5End.sunny.x,
      HANDOFF_POSITIONS.v6End.sunny.x,
      HANDOFF_POSITIONS.v6End.sunny.x,
      HANDOFF_POSITIONS.v7End.sunny.x,
    ],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const sunnyY = interpolate(
    frame,
    [0, S.verse4Green, S.verse4Green + 60, S.verse5Blue + 60, S.verse6Indigo + 60, S.verse7Violet + 60],
    [682, 682, 694, 704, 712, 718],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const fernX = interpolate(
    frame,
    [
      S.verse4Green,
      S.verse4Green + 60,
      S.verse5Blue,
      S.verse5Blue + 60,
      S.verse6Indigo,
      S.verse6Indigo + 60,
      S.verse7Violet,
      S.verse7Violet + 60,
    ],
    [
      2080,
      HANDOFF_POSITIONS.v4End.fern.x,
      HANDOFF_POSITIONS.v4End.fern.x,
      HANDOFF_POSITIONS.v5End.fern.x,
      HANDOFF_POSITIONS.v5End.fern.x,
      HANDOFF_POSITIONS.v6End.fern.x,
      HANDOFF_POSITIONS.v6End.fern.x,
      HANDOFF_POSITIONS.v7End.fern.x,
    ],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const fernY = interpolate(
    frame,
    [0, S.verse5Blue, S.verse5Blue + 60, S.verse6Indigo + 60, S.verse7Violet + 60],
    [706, 706, 712, 720, 726],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const skyeX = interpolate(
    frame,
    [
      S.verse5Blue,
      S.verse5Blue + 60,
      S.verse6Indigo,
      S.verse6Indigo + 60,
      S.verse7Violet,
      S.verse7Violet + 60,
    ],
    [
      2080,
      HANDOFF_POSITIONS.v5End.skye.x,
      HANDOFF_POSITIONS.v5End.skye.x,
      HANDOFF_POSITIONS.v6End.skye.x,
      HANDOFF_POSITIONS.v6End.skye.x,
      HANDOFF_POSITIONS.v7End.skye.x,
    ],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const skyeY = interpolate(
    frame,
    [0, S.verse6Indigo, S.verse6Indigo + 60, S.verse7Violet + 60],
    [702, 702, 710, 716],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const indyX = interpolate(
    frame,
    [S.verse6Indigo, S.verse6Indigo + 60, S.verse7Violet, S.verse7Violet + 60],
    [2080, HANDOFF_POSITIONS.v6End.indy.x, HANDOFF_POSITIONS.v6End.indy.x, HANDOFF_POSITIONS.v7End.indy.x],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const indyY = interpolate(
    frame,
    [0, S.verse7Violet, S.verse7Violet + 60],
    [716, 716, 722],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const viviX = interpolate(
    frame,
    [S.verse7Violet, S.verse7Violet + 64],
    [2080, HANDOFF_POSITIONS.v7End.vivi.x],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );

  // --- Bouncy dance jumps during choruses & finale ---
  const danceBounce = (phase: number, amp = 32) =>
    inChorus1 || inChorus2 || inFinale
      ? Math.abs(Math.sin((frame / 14) * Math.PI + phase)) * amp
      : 0;

  const waveAll = inChorus1 || inChorus2 || frame >= S.finaleRollCall;

  // --- Glowing transition sparkle trails before each new color arrives ---
  const orangeTrail = interpolate(
    frame,
    [S.verse2Orange - 50, S.verse2Orange - 10, S.verse2Orange + 65, S.verse2Orange + 110],
    [0, 1, 0.9, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const yellowTrail = interpolate(
    frame,
    [S.verse3Yellow - 50, S.verse3Yellow - 10, S.verse3Yellow + 65, S.verse3Yellow + 110],
    [0, 1, 0.9, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const greenTrail = interpolate(
    frame,
    [S.verse4Green - 50, S.verse4Green - 10, S.verse4Green + 65, S.verse4Green + 110],
    [0, 1, 0.9, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const blueTrail = interpolate(
    frame,
    [S.verse5Blue - 50, S.verse5Blue - 10, S.verse5Blue + 65, S.verse5Blue + 110],
    [0, 1, 0.9, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const indigoTrail = interpolate(
    frame,
    [S.verse6Indigo - 50, S.verse6Indigo - 10, S.verse6Indigo + 65, S.verse6Indigo + 110],
    [0, 1, 0.9, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const violetTrail = interpolate(
    frame,
    [S.verse7Violet - 50, S.verse7Violet - 10, S.verse7Violet + 65, S.verse7Violet + 110],
    [0, 1, 0.9, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.skyMid, overflow: "hidden" }}>
      <Audio src={staticFile("audio/sing_the_rainbow_together.mp3")} />

      <MeadowWorld
        globalFrame={frame}
        redBandProgress={redBand}
        orangeBandProgress={orangeBand}
        yellowBandProgress={yellowBand}
        greenBandProgress={greenBand}
        blueBandProgress={blueBand}
        indigoBandProgress={indigoBand}
        violetBandProgress={violetBand}
        orangeTrailOpacity={orangeTrail}
        yellowTrailOpacity={yellowTrail}
        greenTrailOpacity={greenTrail}
        blueTrailOpacity={blueTrail}
        indigoTrailOpacity={indigoTrail}
        violetTrailOpacity={violetTrail}
        rainbowShimmer={rainbowShimmer}
      />

      {/* Full growing cast (1 -> 7) */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <RubyCharacter
          x={rubyX}
          y={rubyY}
          scale={castScale}
          frame={frame}
          wave={waveAll || frame < S.verse1Red + 110}
          jumpY={danceBounce(0, 34)}
        />
        {frame >= S.verse2Orange - 5 && (
          <PipCharacter
            x={pipX}
            y={pipY}
            scale={castScale}
            frame={frame}
            wave={waveAll || frame < S.verse2Orange + 90}
            jumpY={danceBounce(0.35, 36)}
          />
        )}
        {frame >= S.verse3Yellow - 5 && (
          <SunnyCharacter
            x={sunnyX}
            y={sunnyY}
            scale={castScale}
            frame={frame}
            wave={waveAll || frame < S.verse3Yellow + 90}
            jumpY={danceBounce(0.7, 36)}
          />
        )}
        {frame >= S.verse4Green - 5 && (
          <FernCharacter
            x={fernX}
            y={fernY}
            scale={castScale}
            frame={frame}
            wave={waveAll || frame < S.verse4Green + 90}
            jumpY={danceBounce(1.05, 34)}
          />
        )}
        {frame >= S.verse5Blue - 5 && (
          <SkyeCharacter
            x={skyeX}
            y={skyeY}
            scale={castScale}
            frame={frame}
            wave={waveAll || frame < S.verse5Blue + 90}
            jumpY={danceBounce(1.4, 30)}
          />
        )}
        {frame >= S.verse6Indigo - 5 && (
          <IndyCharacter
            x={indyX}
            y={indyY}
            scale={castScale}
            frame={frame}
            wave={waveAll || frame < S.verse6Indigo + 90}
            jumpY={danceBounce(1.75, 32)}
          />
        )}
        {frame >= S.verse7Violet - 5 && (
          <ViviCharacter
            x={viviX}
            y={HANDOFF_POSITIONS.v7End.vivi.y}
            scale={castScale}
            frame={frame}
            wave={waveAll || frame < S.verse7Violet + 90}
            jumpY={danceBounce(2.1, 34)}
          />
        )}
      </svg>

      {/* --- Section Title Badges --- */}
      <TitleBadge title="Sunny Rainbow Valley" subtitle="Let's sing the rainbow together!" accentColor={PALETTE.orange} frame={frame} fps={fps} appearFrame={20} hideFrame={S.verse1Red - 12} />
      <TitleBadge title="Color 1: RED!" subtitle="Meet Ruby the Red Robin" accentColor={PALETTE.red} frame={frame} fps={fps} appearFrame={S.verse1Red} hideFrame={S.verse1Red + 58} />
      <TitleBadge title="Color 2: ORANGE!" subtitle="Meet Pip the Orange Fox" accentColor={PALETTE.orange} frame={frame} fps={fps} appearFrame={S.verse2Orange} hideFrame={S.verse2Orange + 58} />
      <TitleBadge title="Sing the Rainbow!" subtitle="Chorus Dance Party" accentColor={PALETTE.orange} frame={frame} fps={fps} appearFrame={S.chorus1Start + 10} hideFrame={S.chorus1Start + 115} />
      <TitleBadge title="Color 3: YELLOW!" subtitle="Meet Sunny the Sunbeam Chick" accentColor={PALETTE.yellowDark} frame={frame} fps={fps} appearFrame={S.verse3Yellow} hideFrame={S.verse3Yellow + 58} />
      <TitleBadge title="Color 4: GREEN!" subtitle="Meet Fern the Green Frog" accentColor={PALETTE.green} frame={frame} fps={fps} appearFrame={S.verse4Green} hideFrame={S.verse4Green + 58} />
      <TitleBadge title="Dance Together!" subtitle="All 7 Colors Shining Bright" accentColor={PALETTE.blue} frame={frame} fps={fps} appearFrame={S.chorus2Start + 10} hideFrame={S.chorus2Start + 115} />
      <TitleBadge title="Color 5: BLUE!" subtitle="Meet Skye the Blue Whale" accentColor={PALETTE.blue} frame={frame} fps={fps} appearFrame={S.verse5Blue} hideFrame={S.verse5Blue + 58} />
      <TitleBadge title="Color 6: INDIGO!" subtitle="Meet Indy the Indigo Owl" accentColor={PALETTE.indigo} frame={frame} fps={fps} appearFrame={S.verse6Indigo} hideFrame={S.verse6Indigo + 58} />
      <TitleBadge title="Color 7: VIOLET!" subtitle="Meet Vivi the Violet Butterfly" accentColor={PALETTE.violet} frame={frame} fps={fps} appearFrame={S.verse7Violet} hideFrame={S.verse7Violet + 58} />
      <TitleBadge title="All 7 Rainbow Colors!" subtitle="Yay for colors! Bye-bye!" accentColor={PALETTE.violet} frame={frame} fps={fps} appearFrame={S.finaleCelebrate} hideFrame={S.songEnd + 10} />

      {/* --- Spot-the-Object Badges synced to exact lyrics --- */}
      {/* RED */}
      <SpotObjectBadge x={960} y={405} label="Strawberry" accentColor={PALETTE.red} frame={frame} fps={fps} appearFrame={S.verse1Red + 68} exitFrame={S.verse1Red + 178}><StrawberryIcon /></SpotObjectBadge>
      <SpotObjectBadge x={1285} y={465} label="Ladybug" accentColor={PALETTE.red} frame={frame} fps={fps} appearFrame={S.verse1Red + 96} exitFrame={S.verse1Red + 178}><LadybugIcon /></SpotObjectBadge>
      <SpotObjectBadge x={1580} y={395} label="Shiny Apple" accentColor={PALETTE.red} frame={frame} fps={fps} appearFrame={S.verse1Red + 126} exitFrame={S.verse1Red + 178}><AppleIcon /></SpotObjectBadge>

      {/* ORANGE */}
      <SpotObjectBadge x={1240} y={390} label="Carrot" accentColor={PALETTE.orange} frame={frame} fps={fps} appearFrame={S.verse2Orange + 68} exitFrame={S.verse2Orange + 178}><CarrotIcon /></SpotObjectBadge>
      <SpotObjectBadge x={1560} y={465} label="Butterfly" accentColor={PALETTE.orange} frame={frame} fps={fps} appearFrame={S.verse2Orange + 96} exitFrame={S.verse2Orange + 178}><ButterflyIcon frame={frame} /></SpotObjectBadge>
      <SpotObjectBadge x={760} y={385} label="Orange" accentColor={PALETTE.orange} frame={frame} fps={fps} appearFrame={S.verse2Orange + 126} exitFrame={S.verse2Orange + 178}><OrangeFruitIcon /></SpotObjectBadge>

      {/* YELLOW */}
      <SpotObjectBadge x={700} y={390} label="Banana" accentColor={PALETTE.yellowDark} frame={frame} fps={fps} appearFrame={S.verse3Yellow + 78} exitFrame={S.verse3Yellow + 210}><BananaIcon /></SpotObjectBadge>
      <SpotObjectBadge x={1150} y={365} label="Sunflower" accentColor={PALETTE.yellowDark} frame={frame} fps={fps} appearFrame={S.verse3Yellow + 108} exitFrame={S.verse3Yellow + 210}><SunflowerIcon frame={frame} /></SpotObjectBadge>
      <SpotObjectBadge x={1570} y={405} label="Buzzing Bee" accentColor={PALETTE.yellowDark} frame={frame} fps={fps} appearFrame={S.verse3Yellow + 138} exitFrame={S.verse3Yellow + 210}><BeeIcon frame={frame} /></SpotObjectBadge>

      {/* GREEN */}
      <SpotObjectBadge x={640} y={390} label="Leaf" accentColor={PALETTE.green} frame={frame} fps={fps} appearFrame={S.verse4Green + 68} exitFrame={S.verse4Green + 178}><LeafIcon /></SpotObjectBadge>
      <SpotObjectBadge x={1060} y={365} label="Broccoli" accentColor={PALETTE.green} frame={frame} fps={fps} appearFrame={S.verse4Green + 96} exitFrame={S.verse4Green + 178}><BroccoliIcon /></SpotObjectBadge>
      <SpotObjectBadge x={1480} y={395} label="Pear" accentColor={PALETTE.green} frame={frame} fps={fps} appearFrame={S.verse4Green + 126} exitFrame={S.verse4Green + 178}><PearIcon /></SpotObjectBadge>

      {/* BLUE */}
      <SpotObjectBadge x={580} y={395} label="Blueberry" accentColor={PALETTE.blue} frame={frame} fps={fps} appearFrame={S.verse5Blue + 68} exitFrame={S.verse5Blue + 178}><BlueberryIcon /></SpotObjectBadge>
      <SpotObjectBadge x={1010} y={365} label="Raindrop" accentColor={PALETTE.blue} frame={frame} fps={fps} appearFrame={S.verse5Blue + 96} exitFrame={S.verse5Blue + 178}><RaindropIcon /></SpotObjectBadge>
      <SpotObjectBadge x={1440} y={395} label="Blue Balloon" accentColor={PALETTE.blue} frame={frame} fps={fps} appearFrame={S.verse5Blue + 126} exitFrame={S.verse5Blue + 178}><BalloonIcon /></SpotObjectBadge>

      {/* INDIGO */}
      <SpotObjectBadge x={580} y={395} label="Denim Jeans" accentColor={PALETTE.indigo} frame={frame} fps={fps} appearFrame={S.verse6Indigo + 72} exitFrame={S.verse6Indigo + 195}><JeansIcon /></SpotObjectBadge>
      <SpotObjectBadge x={1010} y={365} label="Iris Flower" accentColor={PALETTE.indigo} frame={frame} fps={fps} appearFrame={S.verse6Indigo + 102} exitFrame={S.verse6Indigo + 195}><IrisFlowerIcon /></SpotObjectBadge>
      <SpotObjectBadge x={1440} y={395} label="Ink Drop" accentColor={PALETTE.indigo} frame={frame} fps={fps} appearFrame={S.verse6Indigo + 132} exitFrame={S.verse6Indigo + 195}><InkDropIcon /></SpotObjectBadge>

      {/* VIOLET */}
      <SpotObjectBadge x={580} y={395} label="Grapes" accentColor={PALETTE.violet} frame={frame} fps={fps} appearFrame={S.verse7Violet + 72} exitFrame={S.verse7Violet + 185}><GrapesIcon /></SpotObjectBadge>
      <SpotObjectBadge x={1010} y={365} label="Violet Flower" accentColor={PALETTE.violet} frame={frame} fps={fps} appearFrame={S.verse7Violet + 102} exitFrame={S.verse7Violet + 185}><VioletFlowerIcon /></SpotObjectBadge>
      <SpotObjectBadge x={1440} y={395} label="Plum" accentColor={PALETTE.violet} frame={frame} fps={fps} appearFrame={S.verse7Violet + 132} exitFrame={S.verse7Violet + 185}><PlumIcon /></SpotObjectBadge>

      <ColorProgressPills activeCount={activeCount} frame={frame} fps={fps} />

      {/* Confetti celebrations on Chorus 1 peak, Chorus 2 peak, and Grand Finale */}
      <ConfettiBurst frame={frame} startFrame={S.chorus1Start + 25} />
      <ConfettiBurst frame={frame} startFrame={S.chorus2Start + 25} />
      <ConfettiBurst frame={frame} startFrame={S.finaleRollCall} />

      <KaraokeBar
        lines={SYNCED_SONG_LYRICS}
        frame={frame}
        accentColor={accent}
        accentLight={accentLight}
      />
    </AbsoluteFill>
  );
};
