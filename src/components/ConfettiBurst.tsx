import React from "react";
import { interpolate } from "remotion";
import { PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH } from "../theme/palette";

interface ConfettiBurstProps {
  frame: number;
  startFrame: number;
}

const TinyHeart: React.FC<{ x: number; y: number; s: number; color: string; rot: number }> = ({
  x,
  y,
  s,
  color,
  rot,
}) => (
  <path
    d="M 0 6 C -8 0, -10 -8, -4 -10 C -1 -11, 0 -8, 0 -6 C 0 -8, 1 -11, 4 -10 C 10 -8, 8 0, 0 6 Z"
    fill={color}
    stroke={PALETTE.ink}
    strokeWidth={1.2}
    transform={`translate(${x}, ${y}) rotate(${rot}) scale(${s})`}
  />
);

/**
 * Cozy floating dots, open ink-ring bubbles, tiny warm coral hearts, and white specks
 * inspired directly by 1000038790.jpg and 1000038791.jpg.
 */
export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ frame, startFrame }) => {
  if (frame < startFrame) return null;
  const elapsed = frame - startFrame;
  const opacity = interpolate(elapsed, [0, 14, 100, 130], [0, 1, 0.9, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (opacity <= 0.01) return null;

  const dotColors = [PALETTE.cream, PALETTE.blush, PALETTE.yellowLight, PALETTE.red, PALETTE.orangeLight];

  return (
    <svg
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
      style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none", opacity }}
    >
      {Array.from({ length: 46 }).map((_, i) => {
        const x0 = 110 + ((i * 47) % 1700);
        const speedY = 1.6 + (i % 4) * 0.55;
        const swayX = Math.sin(elapsed * 0.06 + i * 0.9) * 26;
        const y = -30 + ((elapsed * speedY + i * 32) % 1080);
        const kind = i % 4;
        const cx = x0 + swayX;

        if (kind === 0) {
          // Tiny warm coral heart
          return (
            <TinyHeart
              key={i}
              x={cx}
              y={y}
              s={1.15 + (i % 3) * 0.25}
              color={i % 8 === 0 ? PALETTE.red : PALETTE.blush}
              rot={Math.sin(elapsed * 0.07 + i) * 18}
            />
          );
        }
        if (kind === 1) {
          // Open ring bubble like 1000038790.jpg
          return (
            <circle
              key={i}
              cx={cx}
              cy={y}
              r={7 + (i % 3) * 2.5}
              fill="none"
              stroke={PALETTE.ink}
              strokeWidth={2}
              opacity={0.55}
            />
          );
        }
        if (kind === 2) {
          // Delicate white/cream speck
          return <circle key={i} cx={cx} cy={y} r={3.5 + (i % 2) * 1.8} fill={PALETTE.creamSoft} opacity={0.9} />;
        }
        // Soft colored storybook dot
        return (
          <circle
            key={i}
            cx={cx}
            cy={y}
            r={5.5 + (i % 3) * 1.6}
            fill={dotColors[i % dotColors.length]}
            stroke={PALETTE.ink}
            strokeWidth={1.3}
            opacity={0.82}
          />
        );
      })}
    </svg>
  );
};
