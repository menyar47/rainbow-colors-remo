import React from "react";
import { interpolate, spring } from "remotion";
import { PALETTE } from "../theme/palette";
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

const BUBBLE_FONT =
  "'Baloo 2', 'Fredoka', 'Arial Rounded MT Bold', 'Nunito', ui-rounded, sans-serif";

/** Darken a hex color by a fraction (0..1) for rich 3D Play-Doh clay extrusion. */
const shadeHex = (hex: string, amount: number): string => {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return "#4A2E1A";
  const r = Math.max(0, Math.round(parseInt(clean.slice(0, 2), 16) * (1 - amount)));
  const g = Math.max(0, Math.round(parseInt(clean.slice(2, 4), 16) * (1 - amount)));
  const b = Math.max(0, Math.round(parseInt(clean.slice(4, 6), 16) * (1 - amount)));
  return `rgb(${r}, ${g}, ${b})`;
};

/** Build stacked 3D clay extrusion + soft top highlight + natural drop shadow. */
const clayTextShadow = (baseHex: string, depth = 7): string => {
  const layers: string[] = [];
  // Subtle crisp top-left inner highlight illusion
  layers.push(`-1px -2px 0 rgba(255, 255, 255, 0.52)`);
  // Layered sculpted Play-Doh thickness
  for (let i = 1; i <= depth; i++) {
    const shade = shadeHex(baseHex, 0.24 + (i / depth) * 0.28);
    layers.push(`0px ${i}px 0 ${shade}`);
  }
  // Soft natural drop shadow for crisp readability over sky/clouds
  layers.push(`0px ${depth + 7}px 14px rgba(28, 18, 10, 0.36)`);
  layers.push(`0px ${depth + 12}px 26px rgba(28, 18, 10, 0.22)`);
  return layers.join(", ");
};

const ClayWord: React.FC<{
  word: string;
  index: number;
  frame: number;
  fps: number;
  appearFrame: number;
  hideFrame: number;
  fill: string;
  fontSize: number;
  strokeWidth: number;
  strokeColor: string;
  extrudeDepth: number;
}> = ({
  word,
  index,
  frame,
  fps,
  appearFrame,
  hideFrame,
  fill,
  fontSize,
  strokeWidth,
  strokeColor,
  extrudeDepth,
}) => {
  const sf = stepFrame(frame, 2);
  const inStart = appearFrame + index * 4;
  const outStart = hideFrame + index * 3;

  if (frame < inStart) return null;

  // Bouncy squash-and-stretch spring entrance
  const enter = spring({
    frame: Math.max(0, sf - inStart),
    fps,
    config: { damping: 9, stiffness: 190, mass: 0.68 },
  });

  // Clean word-by-word pop/drop exit
  const exitProgress = interpolate(frame, [outStart, outStart + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitScale = interpolate(exitProgress, [0, 0.28, 1], [1, 1.08, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitY = interpolate(exitProgress, [0, 1], [0, 34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(exitProgress, [0, 0.65, 1], [1, 0.9, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (opacity <= 0.01) return null;

  // Gentle breathing while held
  const breath = Math.sin(sf * 0.14 + index * 0.9);
  const breathScale = 1 + breath * 0.02;
  const breathY = breath * 2.5;

  // Squash-and-stretch curve during entrance
  const enterStretch =
    frame < inStart + 14
      ? interpolate(enter, [0, 0.65, 1], [0.55, 1.12, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const scaleX = enter * exitScale * breathScale * (2 - Math.min(1.12, Math.max(0.88, enterStretch)));
  const scaleY = enter * exitScale * breathScale * enterStretch;

  // Playful alternating tilt (-3deg / +2deg)
  const baseTilt = index % 2 === 0 ? -2.8 : 2.2;
  const tilt = baseTilt + Math.sin(sf * 0.11 + index * 1.4) * 1.1;

  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: BUBBLE_FONT,
        fontSize,
        fontWeight: 900,
        lineHeight: 1.05,
        letterSpacing: 1.2,
        color: fill,
        WebkitTextStroke: `${strokeWidth}px ${strokeColor}`,
        paintOrder: "stroke fill",
        textShadow: clayTextShadow(fill, extrudeDepth),
        transform: `translateY(${(1 - enter) * -28 + breathY + exitY}px) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)}) rotate(${tilt.toFixed(2)}deg)`,
        transformOrigin: "center bottom",
        opacity,
        whiteSpace: "nowrap",
        userSelect: "none",
      }}
    >
      {word}
    </span>
  );
};

/**
 * Option A: Floating, chunky 3D sculpted Play-Doh bubble letters with NO background
 * box/button. Each word springs in sequentially with squash-and-stretch, breathes
 * gently while held, and drops cleanly out word by word.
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
  if (frame < appearFrame) return null;

  const titleWords = title.split(/\s+/).filter(Boolean);
  const subtitleWords = subtitle ? subtitle.split(/\s+/).filter(Boolean) : [];
  const lastOutEnd =
    hideFrame + Math.max(titleWords.length, subtitleWords.length) * 3 + 12;
  if (frame > lastOutEnd) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 52,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 35,
        padding: "0 48px",
      }}
    >
      {/* Floating Play-Doh Bubble Title (NO box, NO pill background) */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "baseline",
          columnGap: 20,
          rowGap: 6,
        }}
      >
        {titleWords.map((word, i) => {
          // Alternate warm sunny yellow with the active section clay color for playful variety
          const isAccentWord =
            titleWords.length === 1 ||
            word.includes("!") ||
            i % 2 === 1;
          const fill = isAccentWord ? accentColor : "#FACC15";
          return (
            <ClayWord
              key={`${title}-w-${i}`}
              word={word}
              index={i}
              frame={frame}
              fps={fps}
              appearFrame={appearFrame}
              hideFrame={hideFrame}
              fill={fill}
              fontSize={86}
              strokeWidth={7}
              strokeColor="#FFF9ED"
              extrudeDepth={8}
            />
          );
        })}
      </div>

      {/* Floating Subtitle Words (NO box) */}
      {subtitleWords.length > 0 && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "baseline",
            columnGap: 11,
            marginTop: 8,
          }}
        >
          {subtitleWords.map((word, i) => (
            <ClayWord
              key={`${title}-sw-${i}`}
              word={word}
              index={i}
              frame={frame}
              fps={fps}
              appearFrame={appearFrame + 6}
              hideFrame={hideFrame - 2}
              fill="#FFFDF6"
              fontSize={40}
              strokeWidth={4}
              strokeColor={shadeHex(accentColor, 0.35)}
              extrudeDepth={4}
            />
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * Compact rainbow progress dots in the top-right corner.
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
        background: "rgba(255, 249, 238, 0.8)",
        backdropFilter: "blur(6px)",
        border: "2px solid rgba(139, 98, 60, 0.48)",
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
