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
  GrapesIcon,
  PlumIcon,
  SpotObjectBadge,
  VioletFlowerIcon,
} from "../components/ColorObjects";
import { ConfettiBurst } from "../components/ConfettiBurst";
import { KaraokeBar } from "../components/KaraokeBar";
import { MeadowWorld } from "../components/MeadowWorld";
import { ColorProgressPills, TitleBadge } from "../components/TitleBadge";
import { EPISODE_META, VIOLET_LYRICS } from "../data/episodes";
import { HANDOFF_POSITIONS, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH } from "../theme/palette";

interface SceneProps {
  globalFrameOffset?: number;
  includeAudio?: boolean;
}

export const RainbowVioletScene: React.FC<SceneProps> = ({
  globalFrameOffset = 2700,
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
  const castScale = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v6Scale, HANDOFF_POSITIONS.v7Scale]);

  const rubyX = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v6End.ruby.x, HANDOFF_POSITIONS.v7End.ruby.x]);
  const rubyY = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v6End.ruby.y, HANDOFF_POSITIONS.v7End.ruby.y]);
  const pipX = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v6End.pip.x, HANDOFF_POSITIONS.v7End.pip.x]);
  const pipY = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v6End.pip.y, HANDOFF_POSITIONS.v7End.pip.y]);
  const sunnyX = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v6End.sunny.x, HANDOFF_POSITIONS.v7End.sunny.x]);
  const sunnyY = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v6End.sunny.y, HANDOFF_POSITIONS.v7End.sunny.y]);
  const fernX = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v6End.fern.x, HANDOFF_POSITIONS.v7End.fern.x]);
  const fernY = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v6End.fern.y, HANDOFF_POSITIONS.v7End.fern.y]);
  const skyeX = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v6End.skye.x, HANDOFF_POSITIONS.v7End.skye.x]);
  const skyeY = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v6End.skye.y, HANDOFF_POSITIONS.v7End.skye.y]);
  const indyX = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v6End.indy.x, HANDOFF_POSITIONS.v7End.indy.x]);
  const indyY = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v6End.indy.y, HANDOFF_POSITIONS.v7End.indy.y]);

  const viviX = interpolate(frame, [0, 72], [2020, HANDOFF_POSITIONS.v7End.vivi.x], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const viviEnterHop = frame < 72 ? Math.abs(Math.sin((frame / 72) * Math.PI * 3)) * 50 : 0;

  const violetTrailOpacity = interpolate(frame, [0, 52, 120], [1, 0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 7th & final band draws across!
  const violetBandProgress = interpolate(frame, [240, 326], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const rainbowShimmer = interpolate(frame, [240, 326, 449], [0.35, 1.0, 0.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isDancing = frame >= 240;
  const waveAll = frame < 95 || frame >= 240;
  const jump = (offset: number) =>
    isDancing ? Math.abs(Math.sin(((frame - 240) / 15) * Math.PI + offset)) * 32 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.skyMid, overflow: "hidden" }}>
      {includeAudio && <Audio src={staticFile("audio/rainbow-07-violet.wav")} />}

      <MeadowWorld
        globalFrame={globalFrame}
        redBandProgress={1}
        orangeBandProgress={1}
        yellowBandProgress={1}
        greenBandProgress={1}
        blueBandProgress={1}
        indigoBandProgress={1}
        violetBandProgress={violetBandProgress}
        violetTrailOpacity={violetTrailOpacity}
        rainbowShimmer={rainbowShimmer}
      />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`} style={{ position: "absolute", top: 0, left: 0 }}>
        <RubyCharacter x={rubyX} y={rubyY} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={jump(0)} />
        <PipCharacter x={pipX} y={pipY} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={jump(0.28)} />
        <SunnyCharacter x={sunnyX} y={sunnyY} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={jump(0.56)} />
        <FernCharacter x={fernX} y={fernY} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={jump(0.84)} />
        <SkyeCharacter x={skyeX} y={skyeY} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={jump(1.12)} />
        <IndyCharacter x={indyX} y={indyY} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={jump(1.4)} />
        <ViviCharacter x={viviX} y={HANDOFF_POSITIONS.v7End.vivi.y} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={viviEnterHop + jump(1.68)} />
      </svg>

      <SpotObjectBadge x={580} y={395} label="Grapes" accentColor={PALETTE.violet} frame={frame} fps={fps} appearFrame={96} exitFrame={228}>
        <GrapesIcon />
      </SpotObjectBadge>
      <SpotObjectBadge x={1010} y={365} label="Violet Flower" accentColor={PALETTE.violet} frame={frame} fps={fps} appearFrame={132} exitFrame={228}>
        <VioletFlowerIcon />
      </SpotObjectBadge>
      <SpotObjectBadge x={1440} y={395} label="Plum" accentColor={PALETTE.violet} frame={frame} fps={fps} appearFrame={168} exitFrame={228}>
        <PlumIcon />
      </SpotObjectBadge>

      <TitleBadge title={EPISODE_META.violet.title} subtitle="Meet Vivi the Violet Butterfly" accentColor={PALETTE.violet} frame={frame} fps={fps} appearFrame={4} hideFrame={86} />
      <TitleBadge title="All 7 Rainbow Colors!" subtitle="Red • Orange • Yellow • Green • Blue • Indigo • Violet" accentColor={PALETTE.violet} frame={frame} fps={fps} appearFrame={352} hideFrame={460} />

      <ColorProgressPills activeCount={7} frame={frame} fps={fps} />
      <ConfettiBurst frame={frame} startFrame={324} />
      <KaraokeBar lines={VIOLET_LYRICS} frame={frame} accentColor={PALETTE.violet} accentLight={PALETTE.violetLight} />
    </AbsoluteFill>
  );
};
