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
import { PipCharacter, RubyCharacter } from "../components/Characters";
import {
  ButterflyIcon,
  CarrotIcon,
  OrangeFruitIcon,
  SpotObjectBadge,
} from "../components/ColorObjects";
import { KaraokeBar } from "../components/KaraokeBar";
import { MeadowWorld } from "../components/MeadowWorld";
import { ColorProgressPills, TitleBadge } from "../components/TitleBadge";
import { EPISODE_META, ORANGE_LYRICS } from "../data/episodes";
import { HANDOFF_POSITIONS, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH } from "../theme/palette";

interface SceneProps {
  globalFrameOffset?: number;
  includeAudio?: boolean;
}

export const RainbowOrangeScene: React.FC<SceneProps> = ({
  globalFrameOffset = 450,
  includeAudio = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = globalFrameOffset + frame;

  // Exact continuity: Ruby starts at v1EndRuby (560, 690) and slides gently left near handoff (495, 690)
  const rubyX = interpolate(
    frame,
    [0, 340, 420],
    [HANDOFF_POSITIONS.v1EndRuby.x, HANDOFF_POSITIONS.v1EndRuby.x, HANDOFF_POSITIONS.v2EndRuby.x],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  // Pip bounds in from the right along the glowing orange trail!
  const pipX = interpolate(frame, [0, 64, 340, 420], [2020, 1020, 1020, HANDOFF_POSITIONS.v2EndPip.x], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const pipEnterHop =
    frame < 64 ? Math.abs(Math.sin((frame / 64) * Math.PI * 3)) * 58 : 0;

  const chorusJumpRuby =
    frame >= 240 && frame < 360
      ? Math.abs(Math.sin(((frame - 240) / 15) * Math.PI)) * 32
      : 0;
  const chorusJumpPip =
    frame >= 240 && frame < 360
      ? Math.abs(Math.sin(((frame - 240) / 15) * Math.PI + 0.5)) * 36
      : 0;

  // Orange trail fades softly after Pip arrives
  const orangeTrailOpacity = interpolate(frame, [0, 50, 120], [1, 0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Yellow trail lights up at the end (360..425) for Video 3 handoff
  const yellowTrailOpacity = interpolate(frame, [360, 425], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Red band stays glowing; Orange band draws during chorus (240..332)
  const orangeBandProgress = interpolate(frame, [240, 332], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const rainbowShimmer = interpolate(frame, [240, 332, 420], [0.2, 1, 0.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const waveTogether = frame < 95 || frame >= 240;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.skyMid, overflow: "hidden" }}>
      {includeAudio && <Audio src={staticFile("audio/rainbow-02-orange.wav")} />}

      <MeadowWorld
        globalFrame={globalFrame}
        redBandProgress={1}
        orangeBandProgress={orangeBandProgress}
        yellowBandProgress={0}
        orangeTrailOpacity={orangeTrailOpacity}
        yellowTrailOpacity={yellowTrailOpacity}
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
          y={HANDOFF_POSITIONS.v2EndRuby.y}
          frame={globalFrame}
          wave={waveTogether}
          jumpY={chorusJumpRuby}
          facing={1}
        />
        <PipCharacter
          x={pipX}
          y={HANDOFF_POSITIONS.v2EndPip.y}
          frame={globalFrame}
          wave={waveTogether}
          jumpY={pipEnterHop + chorusJumpPip}
          facing={1}
        />
      </svg>

      {/* Spot-the-Orange-Object Badges */}
      <SpotObjectBadge
        x={1290}
        y={390}
        label="Carrot"
        accentColor={PALETTE.orange}
        frame={frame}
        fps={fps}
        appearFrame={96}
        exitFrame={228}
      >
        <CarrotIcon />
      </SpotObjectBadge>

      <SpotObjectBadge
        x={1590}
        y={470}
        label="Butterfly"
        accentColor={PALETTE.orange}
        frame={frame}
        fps={fps}
        appearFrame={132}
        exitFrame={228}
      >
        <ButterflyIcon frame={globalFrame} />
      </SpotObjectBadge>

      <SpotObjectBadge
        x={760}
        y={380}
        label="Orange"
        accentColor={PALETTE.orange}
        frame={frame}
        fps={fps}
        appearFrame={168}
        exitFrame={228}
      >
        <OrangeFruitIcon />
      </SpotObjectBadge>

      <TitleBadge
        title={EPISODE_META.orange.title}
        subtitle="Meet Pip the Orange Fox"
        accentColor={PALETTE.orange}
        frame={frame}
        fps={fps}
        appearFrame={4}
        hideFrame={86}
      />

      <ColorProgressPills activeCount={2} frame={frame} fps={fps} />

      <KaraokeBar
        lines={ORANGE_LYRICS}
        frame={frame}
        accentColor={PALETTE.orange}
        accentLight={PALETTE.orangeLight}
      />
    </AbsoluteFill>
  );
};
