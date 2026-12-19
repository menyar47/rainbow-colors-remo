import React from "react";
import { interpolate } from "remotion";
import { LyricLine } from "../data/episodes";
import { FONT_STACK, PALETTE } from "../theme/palette";

interface KaraokeBarProps {
  lines: LyricLine[];
  frame: number;
  accentColor: string;
  accentLight: string;
}

export const KaraokeBar: React.FC<KaraokeBarProps> = ({
  lines,
  frame,
  accentColor,
  accentLight,
}) => {
  const activeLine = lines.find(
    (line) => frame >= line.startFrame && frame <= line.endFrame
  );
  if (!activeLine) return null;

  const lineFadeIn = interpolate(
    frame,
    [activeLine.startFrame, activeLine.startFrame + 8],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const lineFadeOut = interpolate(
    frame,
    [activeLine.endFrame - 6, activeLine.endFrame],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const opacity = lineFadeIn * lineFadeOut;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 62,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 20,
          padding: "22px 46px",
          borderRadius: 999,
          backgroundColor: PALETTE.cardBg,
          border: `6px solid ${accentColor}`,
          boxShadow: "0 16px 38px rgba(43, 33, 58, 0.22)",
        }}
      >
        <span
          style={{
            fontSize: 40,
            lineHeight: 1,
            color: accentColor,
            transform: `translateY(${Math.sin(frame * 0.42) * 5}px)`,
            display: "inline-block",
          }}
        >
          ♪
        </span>
        <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
          {activeLine.words.map((word, idx) => {
            const isActive = frame >= word.startFrame && frame < word.endFrame;
            const isDone = frame >= word.endFrame;
            const progress = interpolate(
              frame,
              [word.startFrame, word.endFrame],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            const bounceY = isActive
              ? -Math.sin(progress * Math.PI) * 18
              : 0;
            const scale = isActive
              ? 1 + Math.sin(progress * Math.PI) * 0.16
              : 1;

            return (
              <div
                key={`${activeLine.id}-${idx}`}
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                {/* Bouncing sing-along ball above active word */}
                {isActive && (
                  <div
                    style={{
                      position: "absolute",
                      top: -28 + bounceY * 0.65,
                      width: 18,
                      height: 18,
                      borderRadius: 999,
                      backgroundColor: accentColor,
                      border: "3px solid #FFFFFF",
                      boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                    }}
                  />
                )}
                <span
                  style={{
                    fontFamily: FONT_STACK.display,
                    fontSize: 52,
                    fontWeight: 900,
                    lineHeight: 1.1,
                    color: isActive
                      ? accentColor
                      : isDone
                      ? PALETTE.ink
                      : "rgba(43, 33, 58, 0.48)",
                    transform: `translateY(${bounceY}px) scale(${scale})`,
                    textShadow: isActive ? `0 4px 0 ${accentLight}` : "none",
                    display: "inline-block",
                  }}
                >
                  {word.text}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
