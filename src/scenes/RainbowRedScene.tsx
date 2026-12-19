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
import { RubyCharacter } from "../components/Characters";
import {
  AppleIcon,
  LadybugIcon,
  SpotObjectBadge,
  StrawberryIcon,
} from "../components/ColorObjects";
import { KaraokeBar } from "../components/KaraokeBar";
import { MeadowWorld } from "../components/MeadowWorld";
import { ColorProgressPills, TitleBadge } from "../components/TitleBadge";
import { EPISODE_META, RED_LYRICS } from "../data/episodes";
import { HANDOFF_POSITIONS, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH } from "../theme/palette";

interface SceneProps {
  globalFrameOffset?: number;
  includeAudio?: boolean;
}

export const RainbowRedScene: React.FC<SceneProps> = ({
  globalFrameOffset = 0,
  includeAudio = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = globalFrameOffset + frame;

  // Ruby hops in from left (0..58) and rests at exact handoff spot (560, 690)
  const rubyX = interpolate(frame, [0, 58], [-160, HANDOFF_POSITIONS.v1EndRuby.x], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const enterHop =
    frame < 58 ? Math.abs(Math.sin((frame / 58) * Math.PI * 3)) * 55 : 0;
  const chorusJump =
    frame >= 240 && frame < 360
      ? Math.abs(Math.sin(((frame - 240) / 15) * Math.PI)) * 34
      : 0;
  const rubyWave = frame >= 36 && (frame < 90 || frame >= 240);

  // Red rainbow band draws smoothly during chorus (240..332)
  const redBandProgress = interpolate(frame, [240, 332], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const rainbowShimmer = interpolate(frame, [240, 332, 420], [0, 1, 0.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Glowing orange trail lights up at the end (360..425) for handoff to Video 2
  const orangeTrailOpacity = interpolate(frame, [360, 425], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.skyMid, overflow: "hidden" }}>
      {includeAudio && <Audio src={staticFile("audio/rainbow-01-red.wav")} />}

      <MeadowWorld
        globalFrame={globalFrame}
        redBandProgress={redBandProgress}
        orangeBandProgress={0}
        yellowBandProgress={0}
        orangeTrailOpacity={orangeTrailOpacity}
        rainbowShimmer={rainbowShimmer}
      />

      {/* Character layer */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <RubyCharacter
          x={rubyX}
          y={HANDOFF_POSITIONS.v1EndRuby.y}
          frame={globalFrame}
          wave={rubyWave}
          jumpY={enterHop + chorusJump}
          facing={1}
        />
      </svg>

      {/* Spot-the-Red-Object Badges */}
      <SpotObjectBadge
        x={960}
        y={420}
        label="Strawberry"
        accentColor={PALETTE.red}
        frame={frame}
        fps={fps}
        appearFrame={96}
        exitFrame={228}
      >
        <StrawberryIcon />
      </SpotObjectBadge>

      <SpotObjectBadge
        x={1290}
        y={480}
        label="Ladybug"
        accentColor={PALETTE.red}
        frame={frame}
        fps={fps}
        appearFrame={132}
        exitFrame={228}
      >
        <LadybugIcon />
      </SpotObjectBadge>

      <SpotObjectBadge
        x={1590}
        y={400}
        label="Shiny Apple"
        accentColor={PALETTE.red}
        frame={frame}
        fps={fps}
        appearFrame={168}
        exitFrame={228}
      >
        <AppleIcon />
      </SpotObjectBadge>

      <TitleBadge
        title={EPISODE_META.red.title}
        subtitle="Meet Ruby the Red Robin"
        accentColor={PALETTE.red}
        frame={frame}
        fps={fps}
        appearFrame={4}
        hideFrame={86}
      />

      <ColorProgressPills activeCount={1} frame={frame} fps={fps} />

      <KaraokeBar
        lines={RED_LYRICS}
        frame={frame}
        accentColor={PALETTE.red}
        accentLight={PALETTE.redLight}
      />
    </AbsoluteFill>
  );
};
