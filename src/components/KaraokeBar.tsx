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
        bottom: 58,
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
          gap: 18,
          padding: "20px 44px",
          borderRadius: 34,
          backgroundColor: PALETTE.cream,
          border: `3px solid ${PALETTE.ink}`,
          boxShadow: "0 8px 0 rgba(45, 38, 35, 0.14)",
        }}
      >
        <span
          style={{
            fontSize: 34,
            lineHeight: 1,
            color: accentColor,
            transform: `translateY(${Math.sin(frame * 0.36) * 4}px)`,
            display: "inline-block",
          }}
        >
          ♪
        </span>
        <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "nowrap" }}>
          {activeLine.words.map((word, idx) => {
            const isActive = frame >= word.startFrame && frame < word.endFrame;
            const isDone = frame >= word.endFrame;
            const progress = interpolate(
              frame,
              [word.startFrame, word.endFrame],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            const bounceY = isActive ? -Math.sin(progress * Math.PI) * 14 : 0;
            const scale = isActive ? 1 + Math.sin(progress * Math.PI) * 0.12 : 1;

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
                {isActive && (
                  <div
                    style={{
                      position: "absolute",
                      top: -24 + bounceY * 0.65,
                      width: 14,
                      height: 14,
                      borderRadius: 999,
                      backgroundColor: accentColor,
                      border: `2.5px solid ${PALETTE.ink}`,
                    }}
                  />
                )}
                <span
                  style={{
                    fontFamily: FONT_STACK.display,
                    fontSize: activeLine.words.length > 6 ? 40 : 48,
                    fontWeight: 700,
                    lineHeight: 1.15,
                    color: isActive
                      ? accentColor
                      : isDone
                      ? PALETTE.ink
                      : "rgba(45, 38, 35, 0.45)",
                    transform: `translateY(${bounceY}px) scale(${scale})`,
                    textDecoration: isActive ? "underline" : "none",
                    textDecorationColor: accentLight,
                    textDecorationThickness: 5,
                    textUnderlineOffset: 6,
                    display: "inline-block",
                    whiteSpace: "nowrap",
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
