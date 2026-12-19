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

export const TitleBadge: React.FC<TitleBadgeProps> = ({
  title,
  subtitle,
  accentColor,
  frame,
  fps,
  appearFrame = 4,
  hideFrame = 92,
}) => {
  const sf = stepFrame(frame, 3);
  if (sf < appearFrame) return null;

  const enter = spring({
    frame: sf - appearFrame,
    fps,
    config: { damping: 12, stiffness: 150, mass: 0.72 },
  });

  const exit = interpolate(sf, [hideFrame, hideFrame + 15], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = enter * exit;
  if (scale <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 84,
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
          padding: "16px 50px",
          borderRadius: 42,
          background: `linear-gradient(180deg, rgba(255,255,255,0.28) 0%, ${accentColor} 38%, rgba(0,0,0,0.22) 100%)`,
          backgroundColor: accentColor,
          color: "#FFFBF4",
          fontFamily: FONT_STACK.display,
          fontSize: 58,
          fontWeight: 900,
          letterSpacing: 0.6,
          textShadow: "0 4px 8px rgba(32,20,12,0.34)",
          boxShadow:
            "inset 0 6px 10px rgba(255,255,255,0.38), inset 0 -8px 12px rgba(0,0,0,0.24), 0 12px 22px rgba(26,18,12,0.32)",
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
            background: "linear-gradient(180deg, #FFFBF4 0%, #E7D5BE 100%)",
            color: PALETTE.ink,
            fontFamily: FONT_STACK.body,
            fontSize: 26,
            fontWeight: 800,
            boxShadow:
              "inset 0 3px 6px rgba(255,255,255,0.85), inset 0 -4px 8px rgba(110,80,48,0.22), 0 8px 16px rgba(26,18,12,0.24)",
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
  const sf = stepFrame(frame, 3);
  const pills = [
    { label: "R", full: "RED", color: PALETTE.red, light: PALETTE.redLight },
    { label: "O", full: "ORANGE", color: PALETTE.orange, light: PALETTE.orangeLight },
    { label: "Y", full: "YELLOW", color: PALETTE.yellow, light: PALETTE.yellowLight },
    { label: "G", full: "GREEN", color: PALETTE.green, light: PALETTE.greenLight },
    { label: "B", full: "BLUE", color: PALETTE.blue, light: PALETTE.blueLight },
    { label: "I", full: "INDIGO", color: PALETTE.indigo, light: PALETTE.indigoLight },
    { label: "V", full: "VIOLET", color: PALETTE.violet, light: PALETTE.violetLight },
  ];

  const compact = activeCount > 3;

  return (
    <div
      style={{
        position: "absolute",
        top: 32,
        right: 40,
        display: "flex",
        gap: compact ? 9 : 10,
        padding: "10px 16px",
        borderRadius: 999,
        background: "linear-gradient(180deg, #FFFBF4 0%, #E7D5BE 100%)",
        boxShadow:
          "inset 0 4px 6px rgba(255,255,255,0.8), inset 0 -5px 8px rgba(110,80,48,0.2), 0 8px 16px rgba(26,18,12,0.25)",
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
              width: compact ? 36 : "auto",
              height: 36,
              padding: compact ? 0 : "0 14px",
              borderRadius: 999,
              background: unlocked
                ? `radial-gradient(circle at 32% 28%, ${p.light}, ${p.color} 60%, rgba(0,0,0,0.28) 120%)`
                : "linear-gradient(180deg, #DDD2C3 0%, #C4B5A3 100%)",
              color: unlocked ? (p.full === "YELLOW" ? PALETTE.ink : "#FFFFFF") : "rgba(48,35,28,0.38)",
              fontFamily: FONT_STACK.display,
              fontSize: 19,
              fontWeight: 900,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${unlocked ? pop : 0.9})`,
              boxShadow: unlocked ? "0 4px 8px rgba(26,18,12,0.25)" : "inset 0 2px 4px rgba(0,0,0,0.16)",
            }}
          >
            {compact ? p.label : p.full}
          </div>
        );
      })}
    </div>
  );
};
