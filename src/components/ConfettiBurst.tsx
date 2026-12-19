import React from "react";
import { interpolate } from "remotion";
import { PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH } from "../theme/palette";

interface ConfettiBurstProps {
  frame: number;
  startFrame: number;
}

const COLORS = [
  PALETTE.red,
  PALETTE.orange,
  PALETTE.yellow,
  PALETTE.green,
  PALETTE.blue,
  PALETTE.indigo,
  PALETTE.violet,
  "#FFFFFF",
];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ frame, startFrame }) => {
  if (frame < startFrame) return null;
  const elapsed = frame - startFrame;
  const opacity = interpolate(elapsed, [0, 12, 95, 125], [0, 1, 0.92, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (opacity <= 0.01) return null;

  return (
    <svg
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
      style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none", opacity }}
    >
      {Array.from({ length: 56 }).map((_, i) => {
        const seed = (i * 137.5) % 360;
        const x0 = 120 + ((i * 39) % 1680);
        const speedY = 2.6 + (i % 5) * 0.85;
        const swayX = Math.sin(elapsed * 0.09 + i * 0.8) * 32;
        const y = -40 + ((elapsed * speedY + i * 26) % 1080);
        const rot = seed + elapsed * (3 + (i % 4) * 1.5);
        const color = COLORS[i % COLORS.length];
        const isCircle = i % 3 === 0;
        return isCircle ? (
          <circle key={i} cx={x0 + swayX} cy={y} r={9 + (i % 4) * 2} fill={color} />
        ) : (
          <rect
            key={i}
            x={x0 + swayX - 8}
            y={y - 12}
            width={16}
            height={24}
            rx={4}
            fill={color}
            transform={`rotate(${rot} ${x0 + swayX} ${y})`}
          />
        );
      })}
    </svg>
  );
};
