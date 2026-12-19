import React from "react";
import { interpolate, spring } from "remotion";
import { FONT_STACK, PALETTE } from "../theme/palette";
import { stepFrame } from "../utils/stopMotion";

interface TitleBadgeProps {
  title: string;
  subtitle?: string;
  accentColor: string;
  frame: number;
  fps: number;
  appearFrame?: number;
  hideFrame?: number;
}

/**
 * Warm cream & wood-trimmed cinematic title card styled to complement
 * real stop-motion claymation film photography.
 */
export const TitleBadge: React.FC<TitleBadgeProps> = ({
  title,
  subtitle,
  accentColor,
  frame,
  fps,
  appearFrame = 4,
  hideFrame = 92,
}) => {
  const sf = stepFrame(frame, 2);
  if (frame < appearFrame) return null;

  const enter = spring({
    frame: Math.max(0, sf - appearFrame),
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.72 },
  });

  const exit = interpolate(frame, [hideFrame, hideFrame + 14], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = enter * exit;
  if (scale <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 38,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `scale(${scale})`,
        transformOrigin: "center top",
        pointerEvents: "none",
        zIndex: 35,
      }}
    >
      <div
        style={{
          padding: "11px 38px",
          borderRadius: 999,
          background: `linear-gradient(180deg, rgba(255,255,255,0.22) 0%, ${accentColor} 45%, rgba(0,0,0,0.2) 100%)`,
          backgroundColor: accentColor,
          color: "#FFFBF4",
          fontFamily: FONT_STACK.display,
          fontSize: 44,
          fontWeight: 900,
          letterSpacing: 0.4,
          border: "3px solid rgba(255, 248, 232, 0.78)",
          textShadow: "0 3px 8px rgba(24,15,8,0.38)",
          boxShadow: "0 10px 24px rgba(20,12,6,0.34)",
        }}
      >
        {title}
      </div>
      {subtitle && (
        <div
          style={{
            marginTop: 8,
            padding: "5px 22px",
            borderRadius: 999,
            background: "rgba(255, 249, 238, 0.88)",
            backdropFilter: "blur(6px)",
            color: "#352418",
            fontFamily: FONT_STACK.body,
            fontSize: 21,
            fontWeight: 800,
            border: "2px solid rgba(139, 98, 60, 0.45)",
            boxShadow: "0 6px 14px rgba(20,12,6,0.24)",
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};

/**
 * Compact rainbow progress dots set inside a warm cream/wood pill in the top-right corner.
 */
export const ColorProgressPills: React.FC<{
  activeCount: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  frame: number;
  fps: number;
}> = ({ activeCount, frame, fps }) => {
  const sf = stepFrame(frame, 2);
  const pills = [
    { label: "R", full: "RED", color: PALETTE.red, light: PALETTE.redLight },
    { label: "O", full: "ORANGE", color: PALETTE.orange, light: PALETTE.orangeLight },
    { label: "Y", full: "YELLOW", color: PALETTE.yellow, light: PALETTE.yellowLight },
    { label: "G", full: "GREEN", color: PALETTE.green, light: PALETTE.greenLight },
    { label: "B", full: "BLUE", color: PALETTE.blue, light: PALETTE.blueLight },
    { label: "I", full: "INDIGO", color: PALETTE.indigo, light: PALETTE.indigoLight },
    { label: "V", full: "VIOLET", color: PALETTE.violet, light: PALETTE.violetLight },
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: 26,
        right: 32,
        display: "flex",
        gap: 8,
        padding: "8px 14px",
        borderRadius: 999,
        background: "rgba(255, 249, 238, 0.82)",
        backdropFilter: "blur(6px)",
        border: "2px solid rgba(139, 98, 60, 0.5)",
        boxShadow: "0 6px 16px rgba(20,12,6,0.28)",
        zIndex: 38,
        pointerEvents: "none",
      }}
    >
      {pills.map((p, i) => {
        const unlocked = i < activeCount;
        const pop = unlocked
          ? spring({
              frame: Math.max(0, sf - i * 3),
              fps,
              config: { damping: 12, stiffness: 150 },
            })
          : 1;
        return (
          <div
            key={p.full}
            style={{
              width: 22,
              height: 22,
              borderRadius: 999,
              background: unlocked
                ? `radial-gradient(circle at 32% 28%, ${p.light}, ${p.color} 64%, rgba(0,0,0,0.3) 120%)`
                : "rgba(180, 160, 138, 0.45)",
              border: unlocked
                ? "2px solid rgba(255,255,255,0.85)"
                : "1px solid rgba(110, 84, 58, 0.35)",
              transform: `scale(${unlocked ? pop : 0.86})`,
              boxShadow: unlocked
                ? "0 2px 6px rgba(20,12,6,0.28)"
                : "inset 0 1px 3px rgba(0,0,0,0.16)",
            }}
          />
        );
      })}
    </div>
  );
};
