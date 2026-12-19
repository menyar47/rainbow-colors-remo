export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const VIDEO_FPS = 30;
export const EPISODE_FRAMES = 450; // 15 seconds at 30 fps
export const FULL_45_FRAMES = EPISODE_FRAMES * 3; // 1350 frames = 45 seconds
/** Exact length of sing_the_rainbow_together.mp3 (108.408125 s) at 30 fps rounded up so zero audio is clipped */
export const FULL_105_FRAMES = 3253;

/**
 * Cozy hand-drawn vintage picture-book palette inspired by the 3 reference illustrations.
 */
export const PALETTE = {
  // Charcoal-brown delicate ink & paper tones
  ink: "#2D2623",
  inkSoft: "#594D46",
  cloudInk: "#6F8796",
  cream: "#FAF3DF",
  creamWarm: "#F4E9CE",
  creamSoft: "#FDF9EE",
  blush: "#F2A89B",

  // Sky & atmosphere (dusty slate/powder blue -> warm cream-blue horizon)
  skyTop: "#9CB9CD",
  skyMid: "#B9CEDB",
  skyBottom: "#DCE4E1",

  // Soft sunlit sun
  sunCore: "#F7C948",
  sunRay: "#F5D97E",
  sunCheek: "#F2A89B",

  // Sunlit chartreuse / olive-lime meadow & botanical sage leaves
  hillFar: "#B8C47E",
  hillMid: "#B4BE52",
  hillNear: "#C7CA5A",
  hillHighlight: "#D6DA7C",
  sage: "#789B63",
  sageLight: "#9CB789",
  sageDark: "#5B7A4A",
  pathBase: "#F1E3C2",
  pathEdge: "#9E8B6B",

  // Harmonious muted-bright 7-band storybook rainbow
  red: "#DC5A45",
  redLight: "#F2A89B",
  redDark: "#A93F30",
  orange: "#F09E4F",
  orangeLight: "#F9CDA0",
  orangeDark: "#C2752E",
  yellow: "#F7C948",
  yellowLight: "#FBE59B",
  yellowDark: "#B98D1F",
  green: "#789B63",
  greenLight: "#B6CFA4",
  greenDark: "#527041",
  blue: "#5A85A2",
  blueLight: "#AFC7D6",
  blueDark: "#3D627A",
  indigo: "#4B567C",
  indigoLight: "#9AA4C2",
  indigoDark: "#323A57",
  violet: "#8E6FA3",
  violetLight: "#CBB8D8",
  violetDark: "#634B75",

  // UI surfaces
  cardBg: "rgba(250, 243, 223, 0.96)",
  shadow: "rgba(45, 38, 35, 0.14)",
  white: "#FFFFFF",
} as const;

export const FONT_STACK = {
  display: '"Fraunces", "Georgia", "Quicksand", "Trebuchet MS", serif',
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
