import { VIDEO_FPS } from "../theme/palette";
import { LyricLine } from "./episodes";

/** Convert seconds to exact frame number at 30 fps */
export const sec = (s: number) => Math.round(s * VIDEO_FPS);

/**
 * Exact section boundaries verified against the uploaded
 * `sing_the_rainbow_together.mp3` (108.408125 s = 3253 frames @ 30 fps).
 */
export const SONG_SECTIONS = {
  introStart: sec(0.0),         // 0
  introVocal: sec(7.5),         // 225
  verse1Red: sec(9.5),          // 285
  verse2Orange: sec(17.5),      // 525
  chorus1Start: sec(25.5),      // 765
  verse3Yellow: sec(40.0),      // 1200
  verse4Green: sec(49.5),       // 1485
  chorus2Start: sec(57.5),      // 1725
  verse5Blue: sec(71.5),        // 2145
  verse6Indigo: sec(79.5),      // 2385
  verse7Violet: sec(89.5),      // 2685
  finaleRollCall: sec(96.0),    // 2880
  finaleCelebrate: sec(100.0),  // 3000
  byeByeStart: sec(103.5),      // 3105
  songEnd: 3253,                // 108.408125s -> ceil = 3253 frames
} as const;

const makeLine = (
  id: string,
  startSec: number,
  endSec: number,
  words: string[]
): LyricLine => {
  const sFrame = sec(startSec);
  const eFrame = sec(endSec);
  const totalLen = words.reduce((acc, w) => acc + Math.max(2, w.length), 0);
  let cursor = sFrame;
  const wordTimings = words.map((text, idx) => {
    const share = Math.max(2, text.length) / totalLen;
    const wEnd =
      idx === words.length - 1
        ? eFrame
        : Math.min(eFrame, Math.round(cursor + share * (eFrame - sFrame)));
    const item = { text, startFrame: cursor, endFrame: Math.max(cursor + 1, wEnd) };
    cursor = item.endFrame;
    return item;
  });
  return { id, startFrame: sFrame, endFrame: eFrame, words: wordTimings };
};

/**
 * Full word-by-word karaoke lyrics tightly synced to `sing_the_rainbow_together.mp3`.
 */
export const SYNCED_SONG_LYRICS: LyricLine[] = [
  // Intro (00:07.5 - 00:09.5)
  makeLine("intro", 7.4, 9.5, ["Let's", "sing", "the", "rainbow", "together!"]),

  // Verse 1: RED (00:09.5 - 00:17.5)
  makeLine("v1-1", 9.7, 11.7, ["Red,", "red,", "say", "hello!"]),
  makeLine("v1-2", 11.8, 13.7, ["Red", "strawberry,", "ladybug", "too,"]),
  makeLine("v1-3", 13.8, 15.6, ["Shiny", "apple,", "red", "for", "you!"]),
  makeLine("v1-4", 15.7, 17.5, ["Sing", "the", "rainbow,", "bright", "and", "RED!"]),

  // Verse 2: ORANGE (00:17.5 - 00:25.5)
  makeLine("v2-1", 17.7, 19.7, ["Orange,", "orange,", "come", "and", "play!"]),
  makeLine("v2-2", 19.8, 21.7, ["Carrot,", "butterfly", "take", "flight,"]),
  makeLine("v2-3", 21.8, 23.6, ["Juicy", "orange,", "warm", "and", "bright!"]),
  makeLine("v2-4", 23.7, 25.5, ["RED", "and", "ORANGE", "in", "the", "sky!"]),

  // Chorus 1 (00:25.5 - 00:40.0)
  makeLine("c1-1", 25.7, 28.9, ["Red", "and", "orange,", "yellow,", "green,"]),
  makeLine("c1-2", 29.0, 32.3, ["blue", "and", "indigo", "and", "violet", "seen!"]),
  makeLine("c1-3", 32.4, 35.8, ["Colors", "of", "the", "rainbow", "shining", "so", "bright,"]),
  makeLine("c1-4", 35.9, 39.7, ["filling", "our", "whole", "world", "with", "beautiful", "light!"]),

  // Verse 3: YELLOW (00:40.0 - 00:49.5)
  makeLine("v3-1", 40.3, 42.5, ["Yellow,", "yellow,", "shine", "so", "bright!"]),
  makeLine("v3-2", 42.6, 44.8, ["Banana,", "sunflower,", "buzzing", "bee,"]),
  makeLine("v3-3", 44.9, 47.2, ["Happy", "yellow,", "one,", "two,", "three!"]),
  makeLine("v3-4", 47.3, 49.4, ["RED,", "ORANGE,", "YELLOW,", "glow!"]),

  // Verse 4: GREEN (00:49.5 - 00:57.5)
  makeLine("v4-1", 49.7, 51.7, ["Green,", "green,", "hop", "on", "in!"]),
  makeLine("v4-2", 51.8, 53.7, ["Leaf", "and", "broccoli", "so", "crisp,"]),
  makeLine("v4-3", 53.8, 55.6, ["Juicy", "pear,", "green", "on", "the", "list!"]),
  makeLine("v4-4", 55.7, 57.5, ["RED", "and", "ORANGE", "in", "the", "sky!"]),

  // Chorus 2 (00:57.5 - 01:11.5)
  makeLine("c2-1", 57.7, 60.9, ["Red", "and", "orange,", "yellow,", "green,"]),
  makeLine("c2-2", 61.0, 64.2, ["blue", "and", "indigo", "and", "violet", "seen!"]),
  makeLine("c2-3", 64.3, 67.6, ["Colors", "of", "the", "rainbow", "shining", "so", "bright,"]),
  makeLine("c2-4", 67.7, 71.3, ["filling", "our", "whole", "world", "with", "beautiful", "light!"]),

  // Verse 5: BLUE (01:11.5 - 01:19.5)
  makeLine("v5-1", 71.7, 73.7, ["Blue,", "blue,", "splash", "and", "sway!"]),
  makeLine("v5-2", 73.8, 75.7, ["Blueberry,", "raindrop", "from", "above,"]),
  makeLine("v5-3", 75.8, 77.6, ["Blue", "balloon", "we", "love", "to", "float!"]),
  makeLine("v5-4", 77.7, 79.5, ["Five", "bright", "colors,", "BLUE", "shines!"]),

  // Verse 6: INDIGO (01:19.5 - 01:29.5)
  makeLine("v6-1", 79.8, 82.0, ["Indigo,", "indigo,", "wink", "and", "gleam!"]),
  makeLine("v6-2", 82.1, 84.1, ["Denim", "jeans", "and", "iris", "bloom,"]),
  makeLine("v6-3", 84.2, 86.2, ["Ink", "drop", "twinkling", "bright!"]),
  makeLine("v6-4", 86.3, 89.4, ["Six", "rich", "colors,", "INDIGO", "glow!"]),

  // Verse 7: VIOLET & Grand Finale (01:29.5 - end)
  makeLine("v7-1", 89.8, 91.9, ["Violet,", "violet,", "flutter", "here!"]),
  makeLine("v7-2", 92.0, 93.9, ["Grapes", "and", "violet", "flower", "sweet,"]),
  makeLine("v7-3", 94.0, 95.9, ["Yummy", "plum,", "a", "purple", "treat!"]),
  makeLine("v7-4", 96.0, 99.8, ["Red,", "Orange,", "Yellow,", "Green,", "Blue,", "Indigo,", "Violet!"]),
  makeLine("v7-5", 99.9, 102.0, ["Seven", "colors,", "sing", "the", "rainbow!"]),
  makeLine("v7-6", 102.1, 103.5, ["Yay", "for", "colors!"]),
  makeLine("v7-7", 103.6, 105.6, ["Bye-bye!"]),
];
