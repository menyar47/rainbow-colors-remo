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
  SunnyCharacter,
} from "../components/Characters";
import {
  BroccoliIcon,
  LeafIcon,
  PearIcon,
  SpotObjectBadge,
} from "../components/ColorObjects";
import { KaraokeBar } from "../components/KaraokeBar";
import { MeadowWorld } from "../components/MeadowWorld";
import { ColorProgressPills, TitleBadge } from "../components/TitleBadge";
import { EPISODE_META, GREEN_LYRICS } from "../data/episodes";
import { HANDOFF_POSITIONS, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH } from "../theme/palette";

interface SceneProps {
  globalFrameOffset?: number;
  includeAudio?: boolean;
}

export const RainbowGreenScene: React.FC<SceneProps> = ({
  globalFrameOffset = 1350,
  includeAudio = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = globalFrameOffset + frame;

  // Smoothly scale and spread the existing 3 characters into 4-cast layout
  const moveT = interpolate(frame, [0, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const castScale = interpolate(moveT, [0, 1], [1.0, HANDOFF_POSITIONS.v4Scale], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rubyX = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v3EndRuby.x, HANDOFF_POSITIONS.v4End.ruby.x]);
  const rubyY = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v3EndRuby.y, HANDOFF_POSITIONS.v4End.ruby.y]);
  const pipX = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v3EndPip.x, HANDOFF_POSITIONS.v4End.pip.x]);
  const pipY = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v3EndPip.y, HANDOFF_POSITIONS.v4End.pip.y]);
  const sunnyX = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v3EndSunny.x, HANDOFF_POSITIONS.v4End.sunny.x]);
  const sunnyY = interpolate(moveT, [0, 1], [HANDOFF_POSITIONS.v3EndSunny.y, HANDOFF_POSITIONS.v4End.sunny.y]);

  // Fern hops in from right along the glowing green trail!
  const fernX = interpolate(frame, [0, 68], [2020, HANDOFF_POSITIONS.v4End.fern.x], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fernEnterHop = frame < 68 ? Math.abs(Math.sin((frame / 68) * Math.PI * 3)) * 64 : 0;

  const greenTrailOpacity = interpolate(frame, [0, 52, 120], [1, 0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const blueTrailOpacity = interpolate(frame, [360, 425], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const greenBandProgress = interpolate(frame, [240, 330], [0, 1], {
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
    isDancing ? Math.abs(Math.sin(((frame - 240) / 15) * Math.PI + offset)) * 32 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.skyMid, overflow: "hidden" }}>
      {includeAudio && <Audio src={staticFile("audio/rainbow-04-green.wav")} />}

      <MeadowWorld
        globalFrame={globalFrame}
        redBandProgress={1}
        orangeBandProgress={1}
        yellowBandProgress={1}
        greenBandProgress={greenBandProgress}
        greenTrailOpacity={greenTrailOpacity}
        blueTrailOpacity={blueTrailOpacity}
        rainbowShimmer={rainbowShimmer}
      />

      <svg width={VIDEO_WIDTH} height={VIDEO_HEIGHT} viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`} style={{ position: "absolute", top: 0, left: 0 }}>
        <RubyCharacter x={rubyX} y={rubyY} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={jump(0)} />
        <PipCharacter x={pipX} y={pipY} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={jump(0.4)} />
        <SunnyCharacter x={sunnyX} y={sunnyY} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={jump(0.8)} />
        <FernCharacter x={fernX} y={HANDOFF_POSITIONS.v4End.fern.y} scale={castScale} frame={globalFrame} wave={waveAll} jumpY={fernEnterHop + jump(1.2)} />
      </svg>

      <SpotObjectBadge x={640} y={390} label="Leaf" accentColor={PALETTE.green} frame={frame} fps={fps} appearFrame={96} exitFrame={228}>
        <LeafIcon />
      </SpotObjectBadge>
      <SpotObjectBadge x={1060} y={365} label="Broccoli" accentColor={PALETTE.green} frame={frame} fps={fps} appearFrame={132} exitFrame={228}>
        <BroccoliIcon />
      </SpotObjectBadge>
      <SpotObjectBadge x={1480} y={395} label="Pear" accentColor={PALETTE.green} frame={frame} fps={fps} appearFrame={168} exitFrame={228}>
        <PearIcon />
      </SpotObjectBadge>

      <TitleBadge title={EPISODE_META.green.title} subtitle="Meet Fern the Green Frog" accentColor={PALETTE.green} frame={frame} fps={fps} appearFrame={4} hideFrame={86} />
      <ColorProgressPills activeCount={4} frame={frame} fps={fps} />
      <KaraokeBar lines={GREEN_LYRICS} frame={frame} accentColor={PALETTE.green} accentLight={PALETTE.greenLight} />
    </AbsoluteFill>
  );
};
