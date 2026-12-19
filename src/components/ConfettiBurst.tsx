import React from "react";
import { interpolate } from "remotion";
import { VIDEO_HEIGHT, VIDEO_WIDTH } from "../theme/palette";
import { stepFrame } from "../utils/stopMotion";

interface ConfettiBurstProps {
  frame: number;
  startFrame: number;
}

const CLAY_GRADS = [
  "clayRed",
  "clayOrange",
  "clayYellow",
  "clayGreen",
  "clayBlue",
  "clayIndigo",
  "clayViolet",
  "clayCream",
];

/**
 * Popping sculpted 3D clay beads, stars, and flattened Play-Doh dots
 * animated on stepped stop-motion frames with soft cast drop shadows.
 */
export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ frame, startFrame }) => {
  const sf = stepFrame(frame, 3);
  if (sf < startFrame) return null;
  const elapsed = sf - startFrame;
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
      style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none", opacity, zIndex: 25 }}
    >
      <g filter="url(#clayShadowSoft)">
        {Array.from({ length: 44 }).map((_, i) => {
          const x0 = 120 + ((i * 45) % 1680);
          const speedY = 2.6 + (i % 5) * 0.9;
          const swayX = Math.sin(elapsed * 0.09 + i * 0.8) * 28;
          const y = -40 + ((elapsed * speedY + i * 30) % 1080);
          const cx = x0 + swayX;
          const grad = CLAY_GRADS[i % CLAY_GRADS.length];
          const rot = i * 37 + elapsed * 4;
          const kind = i % 3;

          if (kind === 0) {
            // Sculpted 3D clay sphere bead
            const r = 10 + (i % 4) * 2.5;
            return (
              <g key={i} transform={`translate(${cx}, ${y})`}>
                <circle cx={0} cy={0} r={r} fill={`url(#${grad})`} />
                <ellipse cx={-r * 0.3} cy={-r * 0.3} rx={r * 0.32} ry={r * 0.18} fill="#FFFFFF" opacity={0.55} transform="rotate(-24)" />
              </g>
            );
          }
          if (kind === 1) {
            // Chubby sculpted clay star
            return (
              <path
                key={i}
                d="M 0 -14 L 4.5 -4.5 L 14 -4 L 6.5 3 L 9 13 L 0 7.5 L -9 13 L -6.5 3 L -14 -4 L -4.5 -4.5 Z"
                fill={`url(#${grad})`}
                transform={`translate(${cx}, ${y}) rotate(${rot}) scale(${0.9 + (i % 3) * 0.15})`}
              />
            );
          }
          // Flattened oval Play-Doh dot
          return (
            <ellipse
              key={i}
              cx={cx}
              cy={y}
              rx={13}
              ry={9}
              fill={`url(#${grad})`}
              transform={`rotate(${rot} ${cx} ${y})`}
            />
          );
        })}
      </g>
    </svg>
  );
};
