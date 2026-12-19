import React from "react";
import { interpolate, spring } from "remotion";
import { FONT_STACK, PALETTE } from "../theme/palette";

interface TitleBadgeProps {
  title: string;
  subtitle?: string;
  accentColor: string;
  frame: number;
  fps: number;
  appearFrame?: number;
  hideFrame?: number;
}

export const TitleBadge: React.FC<TitleBadgeProps> = ({
  title,
  subtitle,
  accentColor,
  frame,
  fps,
  appearFrame = 4,
  hideFrame = 92,
}) => {
  if (frame < appearFrame) return null;

  const enter = spring({
    frame: frame - appearFrame,
    fps,
    config: { damping: 12, stiffness: 140, mass: 0.7 },
  });

  const exit = interpolate(frame, [hideFrame, hideFrame + 16], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = enter * exit;
  if (scale <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 96,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `scale(${scale})`,
        transformOrigin: "center top",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          padding: "16px 48px",
          borderRadius: 999,
          backgroundColor: accentColor,
          color: PALETTE.white,
          fontFamily: FONT_STACK.display,
          fontSize: 60,
          fontWeight: 900,
          letterSpacing: 1,
          border: "7px solid #FFFFFF",
          boxShadow: "0 16px 34px rgba(43, 33, 58, 0.22)",
        }}
      >
        {title}
      </div>
      {subtitle && (
        <div
          style={{
            marginTop: 12,
            padding: "8px 28px",
            borderRadius: 999,
            backgroundColor: "rgba(255,255,255,0.92)",
            color: PALETTE.ink,
            fontFamily: FONT_STACK.body,
            fontSize: 28,
            fontWeight: 800,
            boxShadow: "0 8px 18px rgba(43, 33, 58, 0.14)",
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};

export const ColorProgressPills: React.FC<{
  activeCount: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  frame: number;
  fps: number;
}> = ({ activeCount, frame, fps }) => {
  const pills = [
    { label: "R", full: "RED", color: PALETTE.red },
    { label: "O", full: "ORANGE", color: PALETTE.orange },
    { label: "Y", full: "YELLOW", color: PALETTE.yellowDark, bg: PALETTE.yellow },
    { label: "G", full: "GREEN", color: PALETTE.green },
    { label: "B", full: "BLUE", color: PALETTE.blue },
    { label: "I", full: "INDIGO", color: PALETTE.indigo },
    { label: "V", full: "VIOLET", color: PALETTE.violet },
  ];

  const compact = activeCount > 3;

  return (
    <div
      style={{
        position: "absolute",
        top: 34,
        right: 40,
        display: "flex",
        gap: compact ? 8 : 10,
      }}
    >
      {pills.map((p, i) => {
        const unlocked = i < activeCount;
        const pop = unlocked
          ? spring({
              frame: Math.max(0, frame - i * 3),
              fps,
              config: { damping: 14, stiffness: 140 },
            })
          : 1;
        return (
          <div
            key={p.full}
            style={{
              padding: compact ? "8px 14px" : "9px 18px",
              borderRadius: 999,
              backgroundColor: unlocked ? p.bg ?? p.color : "rgba(255,255,255,0.55)",
              color: unlocked ? (p.full === "YELLOW" ? PALETTE.ink : "#FFFFFF") : "rgba(43,33,58,0.38)",
              border: unlocked ? "4px solid #FFFFFF" : "3px dashed rgba(43,33,58,0.22)",
              fontFamily: FONT_STACK.display,
              fontSize: compact ? 21 : 22,
              fontWeight: 900,
              transform: `scale(${unlocked ? pop : 0.92})`,
              boxShadow: unlocked ? "0 8px 18px rgba(43,33,58,0.16)" : "none",
            }}
          >
            {compact ? p.label : p.full}
          </div>
        );
      })}
    </div>
  );
};
