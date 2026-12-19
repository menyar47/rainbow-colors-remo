/**
 * Stop-motion timing helpers that turn smooth 30fps frames into authentic
 * hand-animated stepped motion ("on 3s" ≈ 10fps or "on 2s" = 15fps)
 * plus subtle deterministic "clay boil" micro-jitter per stepped frame.
 */

export const stepFrame = (frame: number, step = 3): number =>
  Math.floor(Math.max(0, frame) / step) * step;

/** Deterministic pseudo-random value in [-1, 1] keyed to stepped frame & seed */
export const clayJitter = (frame: number, seed: number, step = 3): number => {
  const s = Math.floor(Math.max(0, frame) / step);
  const x = Math.sin(s * 12.9898 + seed * 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
};

/** Subtle organic clay boil transform values (tiny rotation, scaleX/Y squash-stretch, nudge) */
export const clayBoil = (frame: number, seed: number, step = 3, strength = 1) => {
  const dx = clayJitter(frame, seed + 1, step) * 1.4 * strength;
  const dy = clayJitter(frame, seed + 2, step) * 1.4 * strength;
  const rot = clayJitter(frame, seed + 3, step) * 0.9 * strength;
  const sx = 1 + clayJitter(frame, seed + 4, step) * 0.016 * strength;
  const sy = 1 - clayJitter(frame, seed + 5, step) * 0.016 * strength;
  return { dx, dy, rot, sx, sy };
};

/**
 * Exaggerated claymation squash-and-stretch factor from jump height or bounce velocity.
 * Rising/peaking stretches vertically; landing squashes horizontally.
 */
export const squashFromJump = (jumpY: number, maxJump = 36) => {
  const t = Math.max(0, Math.min(1, jumpY / maxJump));
  // At ground (t=0) slight squash; mid-air stretches vertically
  const sy = 0.92 + t * 0.18;
  const sx = 1 / sy;
  return { sx, sy };
};
