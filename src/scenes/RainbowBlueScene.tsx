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
  PipCharacter,
  RubyCharacter,
  SkyeCharacter,
  SunnyCharacter,
} from "../components/Characters";
import {
  BalloonIcon,
  BlueberryIcon,
  RaindropIcon,
  SpotObjectBadge,
} from "../components/ColorObjects";
import { KaraokeBar } from "../components/KaraokeBar";
import { MeadowWorld } from "../components/MeadowWorld";
import { ColorProgressPills, TitleBadge } from "../components/TitleBadge";
import { BLUE_LYRICS, EPISODE_META } from "../data/episodes";
import { HANDOFF_POSITIONS, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH } from "../theme/palette";

interface SceneProps {
  globalFrameOffset?: number;
  includeAudio?: boolean;
}

export const RainbowBlueScene: React.FC<SceneProps> = ({
  globalFrameOffset = 1800,
  includeAudio = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = globalFrameOffset + frame;

  const moveT = interpolate(frame, [0, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const castScale = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v4Scale, HANDOFF_POSITIONS.v5Scale]);

  const rubyX = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v4End.ruby.x, HANDOFF_POSITIONS.v5End.ruby.x]);
  const rubyY = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v4End.ruby.y, HANDOFF_POSITIONS.v5End.ruby.y]);
  const pipX = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v4End.pip.x, HANDOFF_POSITIONS.v5End.pip.x]);
  const pipY = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v4End.pip.y, HANDOFF_POSITIONS.v5End.pip.y]);
  const sunnyX = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v4End.sunny.x, HANDOFF_POSITIONS.v5End.sunny.x]);
  const sunnyY = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v4End.sunny.y, HANDOFF_POSITIONS.v5End.sunny.y]);
  const fernX = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v4End.fern.x, HANDOFF_POSITIONS.v5End.fern.x]);
  const fernY = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v4End.fern.y, HANDOFF_POSITIONS.v5End.fern.y]);

  const skyeX = interpolate(frame, [0, 68], [2020, HANDOFF_POSITIONS.v5End.skye.x], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const skyeEnterHop = frame < 68 ? Math.abs(Math.sin((frame / 68) * Math.PI * 2.5)) * 52 : 0;

  const blueTrailOpacity = interpolate(frame, [0, 52, 120], [1, 0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const indigoTrailOpacity = interpolate(frame, [360, 425], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const blueBandProgress = interpolate(frame, [240, 330], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const rainbowShimmer = interpolate(frame, [240, 330, 449], [0.25, 1.0, 0.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isDancing = frame >= 240;
  const waveAll = frame < 95 || frame >= 240;
  const jump = (offset: number) =>
    isDancing ? Math.abs(Math.sin(((frame - 240) / 15) * Math.PI + offset)) * 30 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.skyMid, overflow: "hidden" }}>
      {includeAudio && <Audio src={staticFile("audio/rainbow-05-blue.wav")} />}

      <MeadowWorld
        globalFrame={globalFrame}
        redBandProgress={1}
        orangeBandProgress={1}
        yellowBandProgress={1}
        greenBandProgress={1}
        blueBandProgress={blueBandProgress}
        blueTrailOpacity={blueTrailOpacity}
        indigoTrailOpacity={indigoTrailOpacity}
        rainbowShimmer={rainbowShimmer}
      />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`} style={{ position: "absolute", top: 0, left: 0 }}>
        <RubyCharacter x={rubyX} y={rubyY} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={jump(0)} />
        <PipCharacter x={pipX} y={pipY} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={jump(0.35)} />
        <SunnyCharacter x={sunnyX} y={sunnyY} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={jump(0.7)} />
        <FernCharacter x={fernX} y={fernY} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={jump(1.05)} />
        <SkyeCharacter x={skyeX} y={HANDOFF_POSITIONS.v5End.skye.y} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={skyeEnterHop + jump(1.4)} />
      </svg>

      <SpotObjectBadge x={580} y={395} label="Blueberry" accentColor={PALETTE.blue} frame={frame} fps={fps} appearFrame={96} exitFrame={228}>
        <BlueberryIcon />
      </SpotObjectBadge>
      <SpotObjectBadge x={1010} y={365} label="Raindrop" accentColor={PALETTE.blue} frame={frame} fps={fps} appearFrame={132} exitFrame={228}>
        <RaindropIcon />
      </SpotObjectBadge>
      <SpotObjectBadge x={1440} y={395} label="Blue Balloon" accentColor={PALETTE.blue} frame={frame} fps={fps} appearFrame={168} exitFrame={228}>
        <BalloonIcon />
      </SpotObjectBadge>

      <TitleBadge title={EPISODE_META.blue.title} subtitle="Meet Skye the Blue Whale" accentColor={PALETTE.blue} frame={frame} fps={fps} appearFrame={4} hideFrame={86} />
      <ColorProgressPills activeCount={5} frame={frame} fps={fps} />
      <KaraokeBar lines={BLUE_LYRICS} frame={frame} accentColor={PALETTE.blue} accentLight={PALETTE.blueLight} />
    </AbsoluteFill>
  );
};
