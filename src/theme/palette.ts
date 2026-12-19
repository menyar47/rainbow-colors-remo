export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const VIDEO_FPS = 30;
export const EPISODE_FRAMES = 450; // 15 seconds at 30 fps
export const FULL_45_FRAMES = EPISODE_FRAMES * 3; // 1350 frames = 45 seconds
/** Exact length of sing_the_rainbow_together.mp3 (108.408125 s) at 30 fps rounded up so zero audio is clipped */
export const FULL_105_FRAMES = 3253;

export const PALETTE = {
  // Sky & atmosphere
  skyTop: "#7AD0FF",
  skyMid: "#C8EEFF",
  skyBottom: "#FFF9E6",

  // Sun
  sunCore: "#FFE047",
  sunRay: "#FFC928",
  sunCheek: "#FF9E80",

  // Meadow hills
  hillFar: "#B7E4C7",
  hillMid: "#74C69D",
  hillNear: "#40B66E",
  hillHighlight: "#95D5B2",
  pathBase: "#F4E2C1",
  pathEdge: "#E5C99A",

  // All 7 Rainbow bands
  red: "#EF4444",
  redLight: "#FCA5A5",
  redDark: "#B91C1C",
  orange: "#F97316",
  orangeLight: "#FDBA74",
  orangeDark: "#C2410C",
  yellow: "#FACC15",
  yellowLight: "#FEF08A",
  yellowDark: "#CA8A04",
  green: "#22C55E",
  greenLight: "#86EFAC",
  greenDark: "#15803D",
  blue: "#3B82F6",
  blueLight: "#93C5FD",
  blueDark: "#1D4ED8",
  indigo: "#4F46E5",
  indigoLight: "#A5B4FC",
  indigoDark: "#312E81",
  violet: "#9333EA",
  violetLight: "#D8B4FE",
  violetDark: "#6B21A8",

  // UI & text
  ink: "#2B213A",
  cardBg: "rgba(255, 255, 255, 0.92)",
  shadow: "rgba(43, 33, 58, 0.16)",
  white: "#FFFFFF",
} as const;

export const FONT_STACK = {
  display: '"Fredoka", "Nunito", "Quicksand", "Trebuchet MS", "Comic Sans MS", system-ui, sans-serif',
  body: '"Nunito", "Quicksand", "Trebuchet MS", system-ui, sans-serif',
} as const;

/**
 * Exact canonical handoff coordinates and scales so cast grows cleanly 1 -> 7
 * across 1920x1080 without overlapping edges or the karaoke bar.
 */
export const HANDOFF_POSITIONS = {
  v1EndRuby: { x: 560, y: 690 },
  v2EndRuby: { x: 495, y: 690 },
  v2EndPip: { x: 960, y: 695 },
  v3EndRuby: { x: 495, y: 690 },
  v3EndPip: { x: 960, y: 695 },
  v3EndSunny: { x: 1410, y: 682 },

  v4Scale: 0.88,
  v4End: {
    ruby: { x: 320, y: 700 },
    pip: { x: 690, y: 704 },
    sunny: { x: 1060, y: 694 },
    fern: { x: 1440, y: 706 },
  },

  v5Scale: 0.78,
  v5End: {
    ruby: { x: 250, y: 710 },
    pip: { x: 565, y: 712 },
    sunny: { x: 880, y: 704 },
    fern: { x: 1195, y: 712 },
    skye: { x: 1520, y: 702 },
  },

  v6Scale: 0.70,
  v6End: {
    ruby: { x: 210, y: 718 },
    pip: { x: 475, y: 720 },
    sunny: { x: 740, y: 712 },
    fern: { x: 1005, y: 720 },
    skye: { x: 1275, y: 710 },
    indy: { x: 1555, y: 716 },
  },

  v7Scale: 0.64,
  v7End: {
    ruby: { x: 185, y: 724 },
    pip: { x: 445, y: 726 },
    sunny: { x: 705, y: 718 },
    fern: { x: 965, y: 726 },
    skye: { x: 1225, y: 716 },
    indy: { x: 1485, y: 722 },
    vivi: { x: 1740, y: 712 },
  },
} as const;
