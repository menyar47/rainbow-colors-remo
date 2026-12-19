import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { EPISODE_FRAMES, PALETTE } from "../theme/palette";
import { RainbowBlueScene } from "./RainbowBlueScene";
import { RainbowGreenScene } from "./RainbowGreenScene";
import { RainbowIndigoScene } from "./RainbowIndigoScene";
import { RainbowOrangeScene } from "./RainbowOrangeScene";
import { RainbowRedScene } from "./RainbowRedScene";
import { RainbowVioletScene } from "./RainbowVioletScene";
import { RainbowYellowScene } from "./RainbowYellowScene";

/**
 * Stitches all seven 15-second episodes seamlessly into a single 105-second (3150 frame)
 * video with one continuous audio track and unbroken world/character continuity.
 */
export const RainbowFull105s: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.skyMid }}>
      <Audio src={staticFile("audio/rainbow-full-105s.wav")} />

      <Sequence from={0} durationInFrames={EPISODE_FRAMES} name="01 - Red (Ruby)">
        <RainbowRedScene globalFrameOffset={0} includeAudio={false} />
      </Sequence>
      <Sequence from={EPISODE_FRAMES} durationInFrames={EPISODE_FRAMES} name="02 - Orange (Pip)">
        <RainbowOrangeScene globalFrameOffset={EPISODE_FRAMES} includeAudio={false} />
      </Sequence>
      <Sequence from={EPISODE_FRAMES * 2} durationInFrames={EPISODE_FRAMES} name="03 - Yellow (Sunny)">
        <RainbowYellowScene globalFrameOffset={EPISODE_FRAMES * 2} includeAudio={false} />
      </Sequence>
      <Sequence from={EPISODE_FRAMES * 3} durationInFrames={EPISODE_FRAMES} name="04 - Green (Fern)">
        <RainbowGreenScene globalFrameOffset={EPISODE_FRAMES * 3} includeAudio={false} />
      </Sequence>
      <Sequence from={EPISODE_FRAMES * 4} durationInFrames={EPISODE_FRAMES} name="05 - Blue (Skye)">
        <RainbowBlueScene globalFrameOffset={EPISODE_FRAMES * 4} includeAudio={false} />
      </Sequence>
      <Sequence from={EPISODE_FRAMES * 5} durationInFrames={EPISODE_FRAMES} name="06 - Indigo (Indy)">
        <RainbowIndigoScene globalFrameOffset={EPISODE_FRAMES * 5} includeAudio={false} />
      </Sequence>
      <Sequence from={EPISODE_FRAMES * 6} durationInFrames={EPISODE_FRAMES} name="07 - Violet (Vivi)">
        <RainbowVioletScene globalFrameOffset={EPISODE_FRAMES * 6} includeAudio={false} />
      </Sequence>
    </AbsoluteFill>
  );
};
