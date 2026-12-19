export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const VIDEO_FPS = 30;
export const EPISODE_FRAMES = 450; // 15 seconds at 30 fps
export const FULL_45_FRAMES = EPISODE_FRAMES * 3; // 1350 frames = 45 seconds
/** Exact length of sing_the_rainbow_together.mp3 (108.408125 s) at 30 fps rounded up so zero audio is clipped */
export const FULL_105_FRAMES = 3253;

/**
 * Rich, tactile Plasticine / Play-Doh miniature studio palette.
 */
export const PALETTE = {
  ink: "#30231C",
  inkSoft: "#59443A",
  cream: "#F5ECE0",
  creamWarm: "#E8D8C3",
  creamSoft: "#FFFBF4",
  blush: "#EE8278",

  // Studio cyclorama sky
  skyTop: "#5FA2D6",
  skyMid: "#7DB9E8",
  skyBottom: "#B6DCF7",

  // Clay sun
  sunCore: "#FFC83D",
  sunRay: "#F0A824",
  sunCheek: "#EE8278",

  // Play-Doh meadow mounds
  hillFar: "#58AE55",
  hillMid: "#65B848",
  hillNear: "#72BE45",
  hillHighlight: "#A5E068",
  sage: "#3CB04B",
  sageLight: "#8FD87E",
  sageDark: "#246B2F",
  pathBase: "#E5C089",
  pathEdge: "#B88E56",

  // Rich glossy Plasticine 7-band rainbow
  red: "#E53E32",
  redLight: "#FF8A7A",
  redDark: "#9B1C16",
  orange: "#F27A24",
  orangeLight: "#FFC178",
  orangeDark: "#A6460B",
  yellow: "#F7C22A",
  yellowLight: "#FFF4A8",
  yellowDark: "#BA7F08",
  green: "#3CB04B",
  greenLight: "#A4EB8E",
  greenDark: "#1D6E2E",
  blue: "#2F80ED",
  blueLight: "#9ED4FF",
  blueDark: "#164A9E",
  indigo: "#4F46CE",
  indigoLight: "#A9ABFF",
  indigoDark: "#29237C",
  violet: "#9B47E0",
  violetLight: "#E4B5FF",
  violetDark: "#5C2094",

  cardBg: "rgba(245, 236, 224, 0.96)",
  shadow: "rgba(38, 25, 18, 0.28)",
  white: "#FFFFFF",
} as const;

export const FONT_STACK = {
  display: '"Fredoka", "Nunito", "Quicksand", "Trebuchet MS", system-ui, sans-serif',
  body: '"Nunito", "Quicksand", "Trebuchet MS", system-ui, sans-serif',
} as const;

/**
 * Exact canonical handoff coordinates and scales so cast grows cleanly 1 -> 7
 * across 1920x1080 without overlapping edges or the karaoke banner.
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
