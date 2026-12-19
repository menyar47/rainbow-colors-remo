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
} from "../components/Characters";
import {
  InkDropIcon,
  IrisFlowerIcon,
  JeansIcon,
  SpotObjectBadge,
} from "../components/ColorObjects";
import { KaraokeBar } from "../components/KaraokeBar";
import { MeadowWorld } from "../components/MeadowWorld";
import { ColorProgressPills, TitleBadge } from "../components/TitleBadge";
import { EPISODE_META, INDIGO_LYRICS } from "../data/episodes";
import { HANDOFF_POSITIONS, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH } from "../theme/palette";

interface SceneProps {
  globalFrameOffset?: number;
  includeAudio?: boolean;
}

export const RainbowIndigoScene: React.FC<SceneProps> = ({
  globalFrameOffset = 2250,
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
  const castScale = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v5Scale, HANDOFF_POSITIONS.v6Scale]);

  const rubyX = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v5End.ruby.x, HANDOFF_POSITIONS.v6End.ruby.x]);
  const rubyY = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v5End.ruby.y, HANDOFF_POSITIONS.v6End.ruby.y]);
  const pipX = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v5End.pip.x, HANDOFF_POSITIONS.v6End.pip.x]);
  const pipY = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v5End.pip.y, HANDOFF_POSITIONS.v6End.pip.y]);
  const sunnyX = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v5End.sunny.x, HANDOFF_POSITIONS.v6End.sunny.x]);
  const sunnyY = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v5End.sunny.y, HANDOFF_POSITIONS.v6End.sunny.y]);
  const fernX = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v5End.fern.x, HANDOFF_POSITIONS.v6End.fern.x]);
  const fernY = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v5End.fern.y, HANDOFF_POSITIONS.v6End.fern.y]);
  const skyeX = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v5End.skye.x, HANDOFF_POSITIONS.v6End.skye.x]);
  const skyeY = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v5End.skye.y, HANDOFF_POSITIONS.v6End.skye.y]);

  const indyX = interpolate(frame, [0, 68], [2020, HANDOFF_POSITIONS.v6End.indy.x], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const indyEnterHop = frame < 68 ? Math.abs(Math.sin((frame / 68) * Math.PI * 3)) * 54 : 0;

  const indigoTrailOpacity = interpolate(frame, [0, 52, 120], [1, 0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const violetTrailOpacity = interpolate(frame, [360, 425], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const indigoBandProgress = interpolate(frame, [240, 330], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const rainbowShimmer = interpolate(frame, [240, 330, 449], [0.25, 1.0, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isDancing = frame >= 240;
  const waveAll = frame < 95 || frame >= 240;
  const jump = (offset: number) =>
    isDancing ? Math.abs(Math.sin(((frame - 240) / 15) * Math.PI + offset)) * 28 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.skyMid, overflow: "hidden" }}>
      {includeAudio && <Audio src={staticFile("audio/rainbow-06-indigo.wav")} />}

      <MeadowWorld
        globalFrame={globalFrame}
        redBandProgress={1}
        orangeBandProgress={1}
        yellowBandProgress={1}
        greenBandProgress={1}
        blueBandProgress={1}
        indigoBandProgress={indigoBandProgress}
        indigoTrailOpacity={indigoTrailOpacity}
        violetTrailOpacity={violetTrailOpacity}
        rainbowShimmer={rainbowShimmer}
      />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`} style={{ position: "absolute", top: 0, left: 0 }}>
        <RubyCharacter x={rubyX} y={rubyY} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={jump(0)} />
        <PipCharacter x={pipX} y={pipY} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={jump(0.3)} />
        <SunnyCharacter x={sunnyX} y={sunnyY} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={jump(0.6)} />
        <FernCharacter x={fernX} y={fernY} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={jump(0.9)} />
        <SkyeCharacter x={skyeX} y={skyeY} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={jump(1.2)} />
        <IndyCharacter x={indyX} y={HANDOFF_POSITIONS.v6End.indy.y} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={indyEnterHop + jump(1.5)} />
      </svg>

      <SpotObjectBadge x={580} y={395} label="Denim Jeans" accentColor={PALETTE.indigo} frame={frame} fps={fps} appearFrame={96} exitFrame={228}>
        <JeansIcon />
      </SpotObjectBadge>
      <SpotObjectBadge x={1010} y={365} label="Iris Flower" accentColor={PALETTE.indigo} frame={frame} fps={fps} appearFrame={132} exitFrame={228}>
        <IrisFlowerIcon />
      </SpotObjectBadge>
      <SpotObjectBadge x={1440} y={395} label="Ink Drop" accentColor={PALETTE.indigo} frame={frame} fps={fps} appearFrame={168} exitFrame={228}>
        <InkDropIcon />
      </SpotObjectBadge>

      <TitleBadge title={EPISODE_META.indigo.title} subtitle="Meet Indy the Indigo Owl" accentColor={PALETTE.indigo} frame={frame} fps={fps} appearFrame={4} hideFrame={86} />
      <ColorProgressPills activeCount={6} frame={frame} fps={fps} />
      <KaraokeBar lines={INDIGO_LYRICS} frame={frame} accentColor={PALETTE.indigo} accentLight={PALETTE.indigoLight} />
    </AbsoluteFill>
  );
};
