import { PALETTE } from "../theme/palette";

export interface LyricWord {
  text: string;
  startFrame: number;
  endFrame: number;
}

export interface LyricLine {
  id: string;
  startFrame: number;
  endFrame: number;
  words: LyricWord[];
}

export const RED_LYRICS: LyricLine[] = [
  {
    id: "r1",
    startFrame: 12,
    endFrame: 88,
    words: [
      { text: "Red,", startFrame: 15, endFrame: 30 },
      { text: "red,", startFrame: 30, endFrame: 45 },
      { text: "say", startFrame: 45, endFrame: 60 },
      { text: "hello!", startFrame: 60, endFrame: 86 },
    ],
  },
  {
    id: "r2",
    startFrame: 90,
    endFrame: 164,
    words: [
      { text: "Red", startFrame: 90, endFrame: 105 },
      { text: "strawberry,", startFrame: 105, endFrame: 132 },
      { text: "ladybug", startFrame: 132, endFrame: 150 },
      { text: "too,", startFrame: 150, endFrame: 164 },
    ],
  },
  {
    id: "r3",
    startFrame: 165,
    endFrame: 238,
    words: [
      { text: "Shiny", startFrame: 165, endFrame: 184 },
      { text: "apple,", startFrame: 184, endFrame: 204 },
      { text: "red", startFrame: 204, endFrame: 218 },
      { text: "for", startFrame: 218, endFrame: 226 },
      { text: "you!", startFrame: 226, endFrame: 238 },
    ],
  },
  {
    id: "r4",
    startFrame: 240,
    endFrame: 356,
    words: [
      { text: "Sing", startFrame: 240, endFrame: 256 },
      { text: "the", startFrame: 256, endFrame: 268 },
      { text: "rainbow,", startFrame: 268, endFrame: 295 },
      { text: "bright", startFrame: 295, endFrame: 314 },
      { text: "and", startFrame: 314, endFrame: 328 },
      { text: "RED!", startFrame: 328, endFrame: 354 },
    ],
  },
  {
    id: "r5",
    startFrame: 360,
    endFrame: 446,
    words: [
      { text: "Who's", startFrame: 360, endFrame: 375 },
      { text: "on", startFrame: 375, endFrame: 386 },
      { text: "the", startFrame: 386, endFrame: 396 },
      { text: "orange", startFrame: 396, endFrame: 416 },
      { text: "trail", startFrame: 416, endFrame: 430 },
      { text: "ahead?", startFrame: 430, endFrame: 446 },
    ],
  },
];

export const ORANGE_LYRICS: LyricLine[] = [
  {
    id: "o1",
    startFrame: 12,
    endFrame: 88,
    words: [
      { text: "Orange,", startFrame: 15, endFrame: 32 },
      { text: "orange,", startFrame: 32, endFrame: 48 },
      { text: "come", startFrame: 48, endFrame: 60 },
      { text: "and", startFrame: 60, endFrame: 68 },
      { text: "play!", startFrame: 68, endFrame: 86 },
    ],
  },
  {
    id: "o2",
    startFrame: 90,
    endFrame: 164,
    words: [
      { text: "Carrot,", startFrame: 90, endFrame: 112 },
      { text: "butterfly", startFrame: 112, endFrame: 136 },
      { text: "take", startFrame: 136, endFrame: 149 },
      { text: "flight,", startFrame: 149, endFrame: 164 },
    ],
  },
  {
    id: "o3",
    startFrame: 165,
    endFrame: 238,
    words: [
      { text: "Juicy", startFrame: 165, endFrame: 184 },
      { text: "orange,", startFrame: 184, endFrame: 204 },
      { text: "warm", startFrame: 204, endFrame: 218 },
      { text: "and", startFrame: 218, endFrame: 226 },
      { text: "bright!", startFrame: 226, endFrame: 238 },
    ],
  },
  {
    id: "o4",
    startFrame: 240,
    endFrame: 356,
    words: [
      { text: "RED", startFrame: 240, endFrame: 262 },
      { text: "and", startFrame: 262, endFrame: 276 },
      { text: "ORANGE", startFrame: 276, endFrame: 304 },
      { text: "in", startFrame: 304, endFrame: 318 },
      { text: "the", startFrame: 318, endFrame: 330 },
      { text: "sky!", startFrame: 330, endFrame: 354 },
    ],
  },
  {
    id: "o5",
    startFrame: 360,
    endFrame: 446,
    words: [
      { text: "See", startFrame: 360, endFrame: 376 },
      { text: "the", startFrame: 376, endFrame: 388 },
      { text: "yellow", startFrame: 388, endFrame: 410 },
      { text: "sparkles", startFrame: 410, endFrame: 428 },
      { text: "fly!", startFrame: 428, endFrame: 446 },
    ],
  },
];

export const YELLOW_LYRICS: LyricLine[] = [
  {
    id: "y1",
    startFrame: 12,
    endFrame: 88,
    words: [
      { text: "Yellow,", startFrame: 15, endFrame: 32 },
      { text: "yellow,", startFrame: 32, endFrame: 48 },
      { text: "shine", startFrame: 48, endFrame: 62 },
      { text: "so", startFrame: 62, endFrame: 71 },
      { text: "bright!", startFrame: 71, endFrame: 86 },
    ],
  },
  {
    id: "y2",
    startFrame: 90,
    endFrame: 164,
    words: [
      { text: "Banana,", startFrame: 90, endFrame: 112 },
      { text: "sunflower,", startFrame: 112, endFrame: 138 },
      { text: "buzzing", startFrame: 138, endFrame: 152 },
      { text: "bee,", startFrame: 152, endFrame: 164 },
    ],
  },
  {
    id: "y3",
    startFrame: 165,
    endFrame: 238,
    words: [
      { text: "Happy", startFrame: 165, endFrame: 184 },
      { text: "yellow,", startFrame: 184, endFrame: 204 },
      { text: "one,", startFrame: 204, endFrame: 215 },
      { text: "two,", startFrame: 215, endFrame: 226 },
      { text: "three!", startFrame: 226, endFrame: 238 },
    ],
  },
  {
    id: "y4",
    startFrame: 240,
    endFrame: 356,
    words: [
      { text: "RED,", startFrame: 240, endFrame: 266 },
      { text: "ORANGE,", startFrame: 266, endFrame: 294 },
      { text: "YELLOW", startFrame: 294, endFrame: 326 },
      { text: "— glow!", startFrame: 326, endFrame: 354 },
    ],
  },
  {
    id: "y5",
    startFrame: 360,
    endFrame: 446,
    words: [
      { text: "Now", startFrame: 360, endFrame: 376 },
      { text: "see", startFrame: 376, endFrame: 390 },
      { text: "the", startFrame: 390, endFrame: 402 },
      { text: "green", startFrame: 402, endFrame: 420 },
      { text: "trail", startFrame: 420, endFrame: 433 },
      { text: "grow!", startFrame: 433, endFrame: 446 },
    ],
  },
];

export const GREEN_LYRICS: LyricLine[] = [
  {
    id: "g1",
    startFrame: 12,
    endFrame: 88,
    words: [
      { text: "Green,", startFrame: 15, endFrame: 32 },
      { text: "green,", startFrame: 32, endFrame: 48 },
      { text: "hop", startFrame: 48, endFrame: 62 },
      { text: "on", startFrame: 62, endFrame: 72 },
      { text: "in!", startFrame: 72, endFrame: 86 },
    ],
  },
  {
    id: "g2",
    startFrame: 90,
    endFrame: 164,
    words: [
      { text: "Leaf", startFrame: 90, endFrame: 106 },
      { text: "and", startFrame: 106, endFrame: 118 },
      { text: "broccoli", startFrame: 118, endFrame: 144 },
      { text: "so", startFrame: 144, endFrame: 154 },
      { text: "crisp,", startFrame: 154, endFrame: 164 },
    ],
  },
  {
    id: "g3",
    startFrame: 165,
    endFrame: 238,
    words: [
      { text: "Juicy", startFrame: 165, endFrame: 184 },
      { text: "pear,", startFrame: 184, endFrame: 202 },
      { text: "green", startFrame: 202, endFrame: 215 },
      { text: "on", startFrame: 215, endFrame: 223 },
      { text: "the", startFrame: 223, endFrame: 230 },
      { text: "list!", startFrame: 230, endFrame: 238 },
    ],
  },
  {
    id: "g4",
    startFrame: 240,
    endFrame: 356,
    words: [
      { text: "RED,", startFrame: 240, endFrame: 266 },
      { text: "ORANGE,", startFrame: 266, endFrame: 294 },
      { text: "YELLOW,", startFrame: 294, endFrame: 324 },
      { text: "GREEN!", startFrame: 324, endFrame: 354 },
    ],
  },
  {
    id: "g5",
    startFrame: 360,
    endFrame: 446,
    words: [
      { text: "Who's", startFrame: 360, endFrame: 376 },
      { text: "on", startFrame: 376, endFrame: 386 },
      { text: "the", startFrame: 386, endFrame: 396 },
      { text: "blue", startFrame: 396, endFrame: 412 },
      { text: "trail", startFrame: 412, endFrame: 426 },
      { text: "ahead?", startFrame: 426, endFrame: 446 },
    ],
  },
];

export const BLUE_LYRICS: LyricLine[] = [
  {
    id: "b1",
    startFrame: 12,
    endFrame: 88,
    words: [
      { text: "Blue,", startFrame: 15, endFrame: 32 },
      { text: "blue,", startFrame: 32, endFrame: 48 },
      { text: "splash", startFrame: 48, endFrame: 62 },
      { text: "and", startFrame: 62, endFrame: 72 },
      { text: "sway!", startFrame: 72, endFrame: 86 },
    ],
  },
  {
    id: "b2",
    startFrame: 90,
    endFrame: 164,
    words: [
      { text: "Blueberry,", startFrame: 90, endFrame: 118 },
      { text: "raindrop", startFrame: 118, endFrame: 142 },
      { text: "from", startFrame: 142, endFrame: 152 },
      { text: "above,", startFrame: 152, endFrame: 164 },
    ],
  },
  {
    id: "b3",
    startFrame: 165,
    endFrame: 238,
    words: [
      { text: "Blue", startFrame: 165, endFrame: 182 },
      { text: "balloon", startFrame: 182, endFrame: 204 },
      { text: "we", startFrame: 204, endFrame: 214 },
      { text: "love", startFrame: 214, endFrame: 226 },
      { text: "to", startFrame: 226, endFrame: 232 },
      { text: "float!", startFrame: 232, endFrame: 238 },
    ],
  },
  {
    id: "b4",
    startFrame: 240,
    endFrame: 356,
    words: [
      { text: "Five", startFrame: 240, endFrame: 262 },
      { text: "bright", startFrame: 262, endFrame: 282 },
      { text: "colors", startFrame: 282, endFrame: 306 },
      { text: "— BLUE", startFrame: 306, endFrame: 332 },
      { text: "shines!", startFrame: 332, endFrame: 354 },
    ],
  },
  {
    id: "b5",
    startFrame: 360,
    endFrame: 446,
    words: [
      { text: "Look!", startFrame: 360, endFrame: 376 },
      { text: "Indigo", startFrame: 376, endFrame: 404 },
      { text: "stars", startFrame: 404, endFrame: 422 },
      { text: "call", startFrame: 422, endFrame: 434 },
      { text: "you!", startFrame: 434, endFrame: 446 },
    ],
  },
];

export const INDIGO_LYRICS: LyricLine[] = [
  {
    id: "i1",
    startFrame: 12,
    endFrame: 88,
    words: [
      { text: "Indigo,", startFrame: 15, endFrame: 36 },
      { text: "indigo,", startFrame: 36, endFrame: 56 },
      { text: "wink", startFrame: 56, endFrame: 70 },
      { text: "and", startFrame: 70, endFrame: 78 },
      { text: "gleam!", startFrame: 78, endFrame: 86 },
    ],
  },
  {
    id: "i2",
    startFrame: 90,
    endFrame: 164,
    words: [
      { text: "Denim", startFrame: 90, endFrame: 108 },
      { text: "jeans", startFrame: 108, endFrame: 126 },
      { text: "and", startFrame: 126, endFrame: 136 },
      { text: "iris", startFrame: 136, endFrame: 152 },
      { text: "bloom,", startFrame: 152, endFrame: 164 },
    ],
  },
  {
    id: "i3",
    startFrame: 165,
    endFrame: 238,
    words: [
      { text: "Ink", startFrame: 165, endFrame: 180 },
      { text: "drop", startFrame: 180, endFrame: 196 },
      { text: "twinkling", startFrame: 196, endFrame: 222 },
      { text: "bright!", startFrame: 222, endFrame: 238 },
    ],
  },
  {
    id: "i4",
    startFrame: 240,
    endFrame: 356,
    words: [
      { text: "Six", startFrame: 240, endFrame: 262 },
      { text: "rich", startFrame: 262, endFrame: 282 },
      { text: "colors", startFrame: 282, endFrame: 306 },
      { text: "— INDIGO", startFrame: 306, endFrame: 334 },
      { text: "glow!", startFrame: 334, endFrame: 354 },
    ],
  },
  {
    id: "i5",
    startFrame: 360,
    endFrame: 446,
    words: [
      { text: "Follow", startFrame: 360, endFrame: 380 },
      { text: "the", startFrame: 380, endFrame: 392 },
      { text: "violet", startFrame: 392, endFrame: 414 },
      { text: "sparkle", startFrame: 414, endFrame: 432 },
      { text: "light!", startFrame: 432, endFrame: 446 },
    ],
  },
];

export const VIOLET_LYRICS: LyricLine[] = [
  {
    id: "v1",
    startFrame: 12,
    endFrame: 88,
    words: [
      { text: "Violet,", startFrame: 15, endFrame: 36 },
      { text: "violet,", startFrame: 36, endFrame: 56 },
      { text: "flutter", startFrame: 56, endFrame: 74 },
      { text: "here!", startFrame: 74, endFrame: 86 },
    ],
  },
  {
    id: "v2",
    startFrame: 90,
    endFrame: 164,
    words: [
      { text: "Grapes", startFrame: 90, endFrame: 112 },
      { text: "and", startFrame: 112, endFrame: 122 },
      { text: "violet", startFrame: 122, endFrame: 142 },
      { text: "flower", startFrame: 142, endFrame: 154 },
      { text: "sweet,", startFrame: 154, endFrame: 164 },
    ],
  },
  {
    id: "v3",
    startFrame: 165,
    endFrame: 238,
    words: [
      { text: "Yummy", startFrame: 165, endFrame: 184 },
      { text: "plum,", startFrame: 184, endFrame: 204 },
      { text: "a", startFrame: 204, endFrame: 212 },
      { text: "purple", startFrame: 212, endFrame: 226 },
      { text: "treat!", startFrame: 226, endFrame: 238 },
    ],
  },
  {
    id: "v4",
    startFrame: 240,
    endFrame: 356,
    words: [
      { text: "Red,", startFrame: 240, endFrame: 256 },
      { text: "Orange,", startFrame: 256, endFrame: 272 },
      { text: "Yellow,", startFrame: 272, endFrame: 288 },
      { text: "Green,", startFrame: 288, endFrame: 304 },
      { text: "Blue,", startFrame: 304, endFrame: 320 },
      { text: "Indigo,", startFrame: 320, endFrame: 338 },
      { text: "Violet!", startFrame: 338, endFrame: 354 },
    ],
  },
  {
    id: "v5",
    startFrame: 360,
    endFrame: 446,
    words: [
      { text: "Seven", startFrame: 360, endFrame: 380 },
      { text: "colors", startFrame: 380, endFrame: 400 },
      { text: "— sing", startFrame: 400, endFrame: 416 },
      { text: "the", startFrame: 416, endFrame: 426 },
      { text: "rainbow!", startFrame: 426, endFrame: 446 },
    ],
  },
];

export const EPISODE_META = {
  red: {
    title: "Color 1: RED!",
    character: "Ruby the Red Robin",
    accent: PALETTE.red,
    accentLight: PALETTE.redLight,
  },
  orange: {
    title: "Color 2: ORANGE!",
    character: "Pip the Orange Fox",
    accent: PALETTE.orange,
    accentLight: PALETTE.orangeLight,
  },
  yellow: {
    title: "Color 3: YELLOW!",
    character: "Sunny the Sunbeam Chick",
    accent: PALETTE.yellowDark,
    accentLight: PALETTE.yellowLight,
  },
  green: {
    title: "Color 4: GREEN!",
    character: "Fern the Green Frog",
    accent: PALETTE.green,
    accentLight: PALETTE.greenLight,
  },
  blue: {
    title: "Color 5: BLUE!",
    character: "Skye the Blue Whale",
    accent: PALETTE.blue,
    accentLight: PALETTE.blueLight,
  },
  indigo: {
    title: "Color 6: INDIGO!",
    character: "Indy the Indigo Owl",
    accent: PALETTE.indigo,
    accentLight: PALETTE.indigoLight,
  },
  violet: {
    title: "Color 7: VIOLET!",
    character: "Vivi the Violet Butterfly",
    accent: PALETTE.violet,
    accentLight: PALETTE.violetLight,
  },
} as const;
