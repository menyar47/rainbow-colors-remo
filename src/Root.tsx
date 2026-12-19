import React from "react";
import { Composition } from "remotion";
import { RainbowBlueScene } from "./scenes/RainbowBlueScene";
import { RainbowFull105s } from "./scenes/RainbowFull105s";
import { RainbowFull45s } from "./scenes/RainbowFull45s";
import { RainbowGreenScene } from "./scenes/RainbowGreenScene";
import { RainbowIndigoScene } from "./scenes/RainbowIndigoScene";
import { RainbowOrangeScene } from "./scenes/RainbowOrangeScene";
import { RainbowRedScene } from "./scenes/RainbowRedScene";
import { RainbowVioletScene } from "./scenes/RainbowVioletScene";
import { RainbowYellowScene } from "./scenes/RainbowYellowScene";
import {
  EPISODE_FRAMES,
  FULL_105_FRAMES,
  FULL_45_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./theme/palette";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Rainbow-01-Red"
        component={RainbowRedScene}
        durationInFrames={EPISODE_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ globalFrameOffset: 0, includeAudio: true }}
      />
      <Composition
        id="Rainbow-02-Orange"
        component={RainbowOrangeScene}
        durationInFrames={EPISODE_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ globalFrameOffset: EPISODE_FRAMES, includeAudio: true }}
      />
      <Composition
        id="Rainbow-03-Yellow"
        component={RainbowYellowScene}
        durationInFrames={EPISODE_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ globalFrameOffset: EPISODE_FRAMES * 2, includeAudio: true }}
      />
      <Composition
        id="Rainbow-04-Green"
        component={RainbowGreenScene}
        durationInFrames={EPISODE_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ globalFrameOffset: EPISODE_FRAMES * 3, includeAudio: true }}
      />
      <Composition
        id="Rainbow-05-Blue"
        component={RainbowBlueScene}
        durationInFrames={EPISODE_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ globalFrameOffset: EPISODE_FRAMES * 4, includeAudio: true }}
      />
      <Composition
        id="Rainbow-06-Indigo"
        component={RainbowIndigoScene}
        durationInFrames={EPISODE_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ globalFrameOffset: EPISODE_FRAMES * 5, includeAudio: true }}
      />
      <Composition
        id="Rainbow-07-Violet"
        component={RainbowVioletScene}
        durationInFrames={EPISODE_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ globalFrameOffset: EPISODE_FRAMES * 6, includeAudio: true }}
      />
      <Composition
        id="Rainbow-Full-45s"
        component={RainbowFull45s}
        durationInFrames={FULL_45_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="Rainbow-Full-105s"
        component={RainbowFull105s}
        durationInFrames={FULL_105_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
    </>
  );
};
