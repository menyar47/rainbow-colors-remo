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
    config: { damping: 14, stiffness: 130, mass: 0.75 },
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
        top: 86,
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
          padding: "16px 46px",
          borderRadius: 30,
          backgroundColor: PALETTE.cream,
          color: PALETTE.ink,
          fontFamily: FONT_STACK.display,
          fontSize: 56,
          fontWeight: 700,
          letterSpacing: 0.5,
          border: `3px solid ${PALETTE.ink}`,
          boxShadow: `0 7px 0 ${accentColor}`,
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <span
          style={{
            width: 18,
            height: 18,
            borderRadius: 999,
            backgroundColor: accentColor,
            border: `2.5px solid ${PALETTE.ink}`,
            display: "inline-block",
          }}
        />
        <span>{title}</span>
      </div>
      {subtitle && (
        <div
          style={{
            marginTop: 14,
            padding: "7px 26px",
            borderRadius: 999,
            backgroundColor: PALETTE.creamSoft,
            color: PALETTE.inkSoft,
            fontFamily: FONT_STACK.body,
            fontSize: 26,
            fontWeight: 700,
            border: `2.2px solid ${PALETTE.ink}`,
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
    { label: "Y", full: "YELLOW", color: PALETTE.yellow },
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
        top: 32,
        right: 40,
        display: "flex",
        gap: compact ? 8 : 10,
        padding: "8px 14px",
        borderRadius: 999,
        backgroundColor: PALETTE.cardBg,
        border: `2.5px solid ${PALETTE.ink}`,
        boxShadow: "0 4px 0 rgba(45, 38, 35, 0.12)",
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
              width: compact ? 34 : "auto",
              height: 34,
              padding: compact ? 0 : "0 14px",
              borderRadius: 999,
              backgroundColor: unlocked ? p.color : PALETTE.creamWarm,
              color: unlocked ? (p.full === "YELLOW" ? PALETTE.ink : PALETTE.creamSoft) : "rgba(45,38,35,0.4)",
              border: `2.2px solid ${PALETTE.ink}`,
              fontFamily: FONT_STACK.display,
              fontSize: 18,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${unlocked ? pop : 0.9})`,
            }}
          >
            {compact ? p.label : p.full}
          </div>
        );
      })}
    </div>
  );
};
