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
import { PipCharacter, RubyCharacter, SunnyCharacter } from "../components/Characters";
import {
  BananaIcon,
  BeeIcon,
  SpotObjectBadge,
  SunflowerIcon,
} from "../components/ColorObjects";
import { ConfettiBurst } from "../components/ConfettiBurst";
import { KaraokeBar } from "../components/KaraokeBar";
import { MeadowWorld } from "../components/MeadowWorld";
import { ColorProgressPills, TitleBadge } from "../components/TitleBadge";
import { EPISODE_META, YELLOW_LYRICS } from "../data/episodes";
import { HANDOFF_POSITIONS, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH } from "../theme/palette";

interface SceneProps {
  globalFrameOffset?: number;
  includeAudio?: boolean;
}

export const RainbowYellowScene: React.FC<SceneProps> = ({
  globalFrameOffset = 900,
  includeAudio = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = globalFrameOffset + frame;

  const sunnyX = interpolate(frame, [0, 66], [2020, HANDOFF_POSITIONS.v3EndSunny.x], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const sunnyEnterHop =
    frame < 66 ? Math.abs(Math.sin((frame / 66) * Math.PI * 3)) * 56 : 0;

  const yellowTrailOpacity = interpolate(frame, [0, 52, 120], [1, 0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Glowing green sparkle trail lights up at the end (360..425) for handoff to Episode 4 (Green)
  const greenTrailOpacity = interpolate(frame, [360, 425], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const yellowBandProgress = interpolate(frame, [240, 326], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const rainbowShimmer = interpolate(frame, [240, 326, 449], [0.3, 1.0, 0.65], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isDancing = frame >= 240;
  const jumpRuby = isDancing ? Math.abs(Math.sin(((frame - 240) / 15) * Math.PI)) * 34 : 0;
  const jumpPip = isDancing ? Math.abs(Math.sin(((frame - 240) / 15) * Math.PI + 0.45)) * 36 : 0;
  const jumpSunny = isDancing ? Math.abs(Math.sin(((frame - 240) / 15) * Math.PI + 0.9)) * 40 : 0;

  const waveAll = frame < 95 || frame >= 240;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.skyMid, overflow: "hidden" }}>
      {includeAudio && <Audio src={staticFile("audio/rainbow-03-yellow.wav")} />}

      <MeadowWorld
        globalFrame={globalFrame}
        redBandProgress={1}
        orangeBandProgress={1}
        yellowBandProgress={yellowBandProgress}
        yellowTrailOpacity={yellowTrailOpacity}
        greenTrailOpacity={greenTrailOpacity}
        rainbowShimmer={rainbowShimmer}
      />

      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <RubyCharacter
          x={HANDOFF_POSITIONS.v3EndRuby.x}
          y={HANDOFF_POSITIONS.v3EndRuby.y}
          frame={globalFrame}
          wave={waveAll}
          jumpY={jumpRuby}
          facing={1}
        />
        <PipCharacter
          x={HANDOFF_POSITIONS.v3EndPip.x}
          y={HANDOFF_POSITIONS.v3EndPip.y}
          frame={globalFrame}
          wave={waveAll}
          jumpY={jumpPip}
          facing={1}
        />
        <SunnyCharacter
          x={sunnyX}
          y={HANDOFF_POSITIONS.v3EndSunny.y}
          frame={globalFrame}
          wave={waveAll}
          jumpY={sunnyEnterHop + jumpSunny}
          facing={1}
        />
      </svg>

      <SpotObjectBadge x={720} y={390} label="Banana" accentColor={PALETTE.yellowDark} frame={frame} fps={fps} appearFrame={96} exitFrame={228}>
        <BananaIcon />
      </SpotObjectBadge>
      <SpotObjectBadge x={1160} y={360} label="Sunflower" accentColor={PALETTE.yellowDark} frame={frame} fps={fps} appearFrame={132} exitFrame={228}>
        <SunflowerIcon frame={globalFrame} />
      </SpotObjectBadge>
      <SpotObjectBadge x={1590} y={410} label="Buzzing Bee" accentColor={PALETTE.yellowDark} frame={frame} fps={fps} appearFrame={168} exitFrame={228}>
        <BeeIcon frame={globalFrame} />
      </SpotObjectBadge>

      <TitleBadge
        title={EPISODE_META.yellow.title}
        subtitle="Meet Sunny the Sunbeam Chick"
        accentColor={PALETTE.yellowDark}
        frame={frame}
        fps={fps}
        appearFrame={4}
        hideFrame={86}
      />

      <ColorProgressPills activeCount={3} frame={frame} fps={fps} />

      <ConfettiBurst frame={frame} startFrame={328} />

      <KaraokeBar
        lines={YELLOW_LYRICS}
        frame={frame}
        accentColor={PALETTE.yellowDark}
        accentLight={PALETTE.yellowLight}
      />
    </AbsoluteFill>
  );
};
