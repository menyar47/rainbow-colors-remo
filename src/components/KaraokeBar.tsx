import React from "react";
import { interpolate } from "remotion";
import { LyricLine } from "../data/episodes";
import { FONT_STACK, PALETTE } from "../theme/palette";
import { stepFrame } from "../utils/stopMotion";

interface KaraokeBarProps {
  lines: LyricLine[];
  frame: number;
  accentColor: string;
  accentLight: string;
}

/**
 * Chunky rolled-out Play-Doh banner slab with embossed text and a bouncing
 * glossy clay marble moving on stepped stop-motion frames ("on 3s").
 */
export const KaraokeBar: React.FC<KaraokeBarProps> = ({
  lines,
  frame,
  accentColor,
  accentLight,
}) => {
  const sf = stepFrame(frame, 3);
  const activeLine = lines.find(
    (line) => frame >= line.startFrame && frame <= line.endFrame
  );
  if (!activeLine) return null;

  const lineFadeIn = interpolate(
    sf,
    [activeLine.startFrame, activeLine.startFrame + 9],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const lineFadeOut = interpolate(
    sf,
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
        bottom: 54,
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
          padding: "20px 46px",
          borderRadius: 42,
          background: "linear-gradient(180deg, #FFFBF4 0%, #EFE2CE 55%, #D9C4A7 100%)",
          boxShadow:
            "inset 0 6px 10px rgba(255,255,255,0.85), inset 0 -8px 12px rgba(120,88,52,0.22), 0 12px 24px rgba(32,20,12,0.34)",
        }}
      >
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: 999,
            background: `radial-gradient(circle at 32% 28%, ${accentLight}, ${accentColor} 58%, #3B2820 120%)`,
            boxShadow: "0 4px 8px rgba(0,0,0,0.28)",
            transform: `translateY(${Math.sin(sf * 0.42) * 5}px)`,
          }}
        />
        <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "nowrap" }}>
          {activeLine.words.map((word, idx) => {
            const isActive = sf >= word.startFrame && sf < word.endFrame;
            const isDone = sf >= word.endFrame;
            const progress = interpolate(
              sf,
              [word.startFrame, word.endFrame],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            const bounceY = isActive ? -Math.sin(progress * Math.PI) * 16 : 0;
            const scale = isActive ? 1 + Math.sin(progress * Math.PI) * 0.14 : 1;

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
                {/* Bouncing glossy clay marble */}
                {isActive && (
                  <div
                    style={{
                      position: "absolute",
                      top: -28 + bounceY * 0.65,
                      width: 20,
                      height: 20,
                      borderRadius: 999,
                      background: `radial-gradient(circle at 30% 28%, #FFFFFF 0%, ${accentLight} 24%, ${accentColor} 68%, #2E1F18 118%)`,
                      boxShadow: "0 5px 8px rgba(32,20,12,0.34)",
                    }}
                  />
                )}
                <span
                  style={{
                    fontFamily: FONT_STACK.display,
                    fontSize: activeLine.words.length > 6 ? 40 : 48,
                    fontWeight: 900,
                    lineHeight: 1.15,
                    color: isActive
                      ? accentColor
                      : isDone
                      ? PALETTE.ink
                      : "rgba(48, 35, 28, 0.42)",
                    transform: `translateY(${bounceY}px) scale(${scale})`,
                    textShadow: isActive
                      ? "0 3px 0 rgba(255,255,255,0.85), 0 6px 10px rgba(38,24,14,0.22)"
                      : "0 2px 0 rgba(255,255,255,0.65)",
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
