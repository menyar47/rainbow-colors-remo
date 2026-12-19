import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { EPISODE_FRAMES, PALETTE } from "../theme/palette";
import { RainbowOrangeScene } from "./RainbowOrangeScene";
import { RainbowRedScene } from "./RainbowRedScene";
import { RainbowYellowScene } from "./RainbowYellowScene";

/**
 * Stitches all three 15-second episodes seamlessly into a single 45-second (1350 frame)
 * video with one continuous audio track and unbroken world/character continuity.
 */
export const RainbowFull45s: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.skyMid }}>
      <Audio src={staticFile("audio/rainbow-full-45s.wav")} />

      <Sequence from={0} durationInFrames={EPISODE_FRAMES} name="01 - Red (Ruby)">
        <RainbowRedScene globalFrameOffset={0} includeAudio={false} />
      </Sequence>

      <Sequence from={EPISODE_FRAMES} durationInFrames={EPISODE_FRAMES} name="02 - Orange (Pip)">
        <RainbowOrangeScene globalFrameOffset={EPISODE_FRAMES} includeAudio={false} />
      </Sequence>

      <Sequence from={EPISODE_FRAMES * 2} durationInFrames={EPISODE_FRAMES} name="03 - Yellow (Sunny)">
        <RainbowYellowScene globalFrameOffset={EPISODE_FRAMES * 2} includeAudio={false} />
      </Sequence>
    </AbsoluteFill>
  );
};
