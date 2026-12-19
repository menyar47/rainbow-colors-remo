import React from "react";
import { interpolate } from "remotion";
import { LyricLine } from "../data/episodes";
import { FONT_STACK } from "../theme/palette";
import { stepFrame } from "../utils/stopMotion";

interface KaraokeBarProps {
  lines: LyricLine[];
  frame: number;
  accentColor: string;
  accentLight: string;
}

/**
 * Clean, warm, semi-translucent rounded cream & wood-framed caption pill
 * anchored in the bottom safe zone so the claymation characters stay unobstructed.
 * Word-by-word bounce updates on stepped stop-motion frames ("on 2s").
 */
export const KaraokeBar: React.FC<KaraokeBarProps> = ({
  lines,
  frame,
  accentColor,
  accentLight,
}) => {
  const sf = stepFrame(frame, 2);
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
        bottom: 28,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity,
        zIndex: 40,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          padding: "12px 34px",
          borderRadius: 999,
          background: "rgba(255, 249, 238, 0.84)",
          backdropFilter: "blur(8px)",
          border: "3px solid rgba(139, 98, 60, 0.58)",
          boxShadow:
            "0 8px 24px rgba(24, 15, 8, 0.36), inset 0 2px 4px rgba(255, 255, 255, 0.8)",
        }}
      >
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: 999,
            background: `radial-gradient(circle at 32% 28%, ${accentLight}, ${accentColor} 65%, #3B2820 120%)`,
            boxShadow: "0 2px 6px rgba(0,0,0,0.28)",
            transform: `translateY(${Math.sin(sf * 0.42) * 3}px)`,
            flexShrink: 0,
          }}
        />
        <div style={{ display: "flex", gap: 13, alignItems: "center", flexWrap: "nowrap" }}>
          {activeLine.words.map((word, idx) => {
            const isActive = sf >= word.startFrame && sf < word.endFrame;
            const isDone = sf >= word.endFrame;
            const progress = interpolate(
              sf,
              [word.startFrame, word.endFrame],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            const bounceY = isActive ? -Math.sin(progress * Math.PI) * 10 : 0;
            const scale = isActive ? 1 + Math.sin(progress * Math.PI) * 0.13 : 1;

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
                      top: -18 + bounceY * 0.5,
                      width: 12,
                      height: 12,
                      borderRadius: 999,
                      background: `radial-gradient(circle at 30% 28%, #FFFFFF 0%, ${accentLight} 26%, ${accentColor} 72%, #2E1F18 118%)`,
                      boxShadow: "0 3px 6px rgba(24, 15, 8, 0.35)",
                    }}
                  />
                )}
                <span
                  style={{
                    fontFamily: FONT_STACK.display,
                    fontSize: activeLine.words.length > 6 ? 32 : 38,
                    fontWeight: 900,
                    lineHeight: 1.12,
                    color: isActive
                      ? accentColor
                      : isDone
                      ? "#352418"
                      : "rgba(53, 36, 24, 0.44)",
                    transform: `translateY(${bounceY}px) scale(${scale})`,
                    textShadow: isActive
                      ? "0 2px 0 rgba(255,255,255,0.92), 0 4px 10px rgba(32,20,12,0.18)"
                      : "0 1px 0 rgba(255,255,255,0.7)",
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
