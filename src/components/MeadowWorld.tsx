import React from "react";
import { interpolate } from "remotion";
import { PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH } from "../theme/palette";

interface MeadowWorldProps {
  globalFrame: number;
  redBandProgress: number;
  orangeBandProgress: number;
  yellowBandProgress: number;
  greenBandProgress?: number;
  blueBandProgress?: number;
  indigoBandProgress?: number;
  violetBandProgress?: number;
  orangeTrailOpacity?: number;
  yellowTrailOpacity?: number;
  greenTrailOpacity?: number;
  blueTrailOpacity?: number;
  indigoTrailOpacity?: number;
  violetTrailOpacity?: number;
  rainbowShimmer?: number;
}

const INK = PALETTE.ink;
const CLOUD_INK = PALETTE.cloudInk;

const RainbowBand: React.FC<{
  radius: number;
  color: string;
  progress: number;
  strokeWidth: number;
  shimmer: number;
}> = ({ radius, color, progress, strokeWidth, shimmer }) => {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped <= 0.001) return null;
  const cx = 960;
  const cy = 720;
  const halfCircumference = Math.PI * radius;
  const dashOffset = halfCircumference * (1 - clamped);
  const d = `M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`;

  return (
    <g>
      {shimmer > 0.15 && (
        <path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth + 10 * shimmer}
          strokeLinecap="round"
          strokeDasharray={halfCircumference}
          strokeDashoffset={dashOffset}
          opacity={0.14 * shimmer}
        />
      )}
      <path
        d={d}
        fill="none"
        stroke={INK}
        strokeWidth={strokeWidth + 3.5}
        strokeLinecap="round"
        strokeDasharray={halfCircumference}
        strokeDashoffset={dashOffset}
        opacity={0.55}
      />
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={halfCircumference}
        strokeDashoffset={dashOffset}
        opacity={0.94}
      />
      <path
        d={d}
        fill="none"
        stroke={PALETTE.cream}
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray={halfCircumference}
        strokeDashoffset={dashOffset}
        opacity={0.32}
        transform={`translate(0, -${strokeWidth * 0.24})`}
      />
    </g>
  );
};

/** Towering pillowy warm cream cloud inspired directly by 1000038789.jpg */
const PillowyCloudCluster: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path
      d="M -260 220 C -265 160, -210 120, -155 130 C -175 65, -110 15, -45 35 C -35 -45, 55 -75, 115 -20 C 165 -55, 240 -15, 235 55 C 295 55, 335 105, 315 160 C 355 170, 385 205, 380 230 Z"
      fill={PALETTE.cream}
      stroke={CLOUD_INK}
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Soft interior hand-drawn puff contour lines */}
    <path d="M -145 128 C -115 95, -62 95, -35 125" fill="none" stroke={CLOUD_INK} strokeWidth={2.2} strokeLinecap="round" opacity={0.7} />
    <path d="M -10 42 C 25 22, 68 32, 82 64" fill="none" stroke={CLOUD_INK} strokeWidth={2.1} strokeLinecap="round" opacity={0.65} />
    <path d="M 118 85 C 155 62, 200 72, 218 106" fill="none" stroke={CLOUD_INK} strokeWidth={2} strokeLinecap="round" opacity={0.65} />
    <path d="M -215 172 C -190 155, -155 160, -140 180" fill="none" stroke={CLOUD_INK} strokeWidth={2} strokeLinecap="round" opacity={0.55} />
  </g>
);

/** Tiny drifting cloud-puff bubble outlines like 1000038789.jpg */
const DriftingPuff: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx={0} cy={0} rx={r} ry={r * 0.85} fill={PALETTE.cream} stroke={INK} strokeWidth={2} />
    <circle cx={r * 0.45} cy={-r * 0.35} r={r * 0.42} fill={PALETTE.cream} stroke={INK} strokeWidth={1.6} />
    <ellipse cx={0} cy={0} rx={r * 0.85} ry={r * 0.72} fill={PALETTE.cream} />
  </g>
);

/** Delicate botanical sage-green leaf cluster inspired by 1000038791.jpg */
const BotanicalLeafCluster: React.FC<{ x: number; y: number; scale?: number; flip?: number }> = ({
  x,
  y,
  scale = 1,
  flip = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale * flip}, ${scale})`}>
    {/* Stem */}
    <path d="M 0 30 Q 4 -10 18 -46" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    {/* Left large leaf */}
    <path d="M 2 2 C -34 -8, -56 -36, -42 -68 C -10 -64, 10 -34, 2 2 Z" fill={PALETTE.sage} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
    <path d="M 0 -2 Q -22 -34 -36 -58" stroke={INK} strokeWidth={1.6} fill="none" opacity={0.65} />
    {/* Right leaf */}
    <path d="M 10 -12 C 42 -24, 62 -48, 52 -78 C 22 -72, 4 -46, 10 -12 Z" fill={PALETTE.sageLight} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
    <path d="M 12 -14 Q 30 -44 46 -68" stroke={INK} strokeWidth={1.6} fill="none" opacity={0.65} />
    {/* Top sprout leaf */}
    <path d="M 16 -42 C -2 -68, 4 -98, 28 -108 C 44 -86, 36 -58, 16 -42 Z" fill={PALETTE.sage} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
    <path d="M 17 -44 Q 21 -74 26 -98" stroke={INK} strokeWidth={1.6} fill="none" opacity={0.6} />
    {/* Delicate white speckle dots on leaf like 1000038791.jpg */}
    <circle cx={-18} cy={-38} r={2.2} fill={PALETTE.cream} opacity={0.85} />
    <circle cx={34} cy={-48} r={2} fill={PALETTE.cream} opacity={0.8} />
  </g>
);

const Daisy: React.FC<{ x: number; y: number; swayDeg: number; scale?: number; petalColor?: string }> = ({
  x,
  y,
  swayDeg,
  scale = 1,
  petalColor = PALETTE.cream,
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${swayDeg}) scale(${scale})`}>
    <path d="M 0 0 Q -2 -18 0 -32" stroke={INK} strokeWidth={2.2} fill="none" strokeLinecap="round" />
    <path d="M 0 -14 Q -10 -18 -14 -24" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
    <g transform="translate(0, -34)">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          key={a}
          cx={0}
          cy={-9.5}
          rx={5}
          ry={7.5}
          fill={petalColor}
          stroke={INK}
          strokeWidth={1.8}
          transform={`rotate(${a})`}
        />
      ))}
      <circle cx={0} cy={0} r={5.2} fill={PALETTE.sunCore} stroke={INK} strokeWidth={1.6} />
    </g>
  </g>
);

const GrassTuft: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`} stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round">
    <path d="M 0 0 Q -4 -14 -9 -20" />
    <path d="M 0 0 Q 2 -16 4 -24" />
    <path d="M 0 0 Q 8 -12 13 -16" />
  </g>
);

const HandDrawnSparkle: React.FC<{
  x: number;
  y: number;
  size: number;
  color: string;
  opacity: number;
}> = ({ x, y, size, color, opacity }) => {
  if (opacity <= 0.02) return null;
  return (
    <g transform={`translate(${x}, ${y})`} opacity={opacity}>
      <circle cx={0} cy={0} r={size * 0.45} fill={color} stroke={INK} strokeWidth={1.6} />
    </g>
  );
};

const SparkleTrail: React.FC<{
  opacity: number;
  globalFrame: number;
  color: string;
  startX: number;
  phaseOffset: number;
}> = ({ opacity, globalFrame, color, startX, phaseOffset }) => {
  if (opacity <= 0.01) return null;
  const count = 6;
  const stepX = (1835 - startX) / (count - 1);

  return (
    <g opacity={opacity}>
      <path
        d={`M ${startX} 752 Q ${(startX + 1920) * 0.5} 724 1920 690`}
        fill="none"
        stroke={color}
        strokeWidth={18}
        strokeLinecap="round"
        strokeDasharray="10 18"
        opacity={0.55}
      />
      {Array.from({ length: count }).map((_, i) => {
        const px = startX + i * stepX;
        const py = 744 - i * 10;
        const floatY = Math.sin(globalFrame * 0.14 + i * 1.15 + phaseOffset) * 10;
        const r = 10 + (i % 2) * 4;
        return (
          <g key={i} transform={`translate(${px}, ${py + floatY})`}>
            <circle cx={0} cy={0} r={r} fill={PALETTE.cream} stroke={INK} strokeWidth={2} />
            <circle cx={0} cy={0} r={r * 0.52} fill={color} />
          </g>
        );
      })}
    </g>
  );
};

export const MeadowWorld: React.FC<MeadowWorldProps> = ({
  globalFrame,
  redBandProgress,
  orangeBandProgress,
  yellowBandProgress,
  greenBandProgress = 0,
  blueBandProgress = 0,
  indigoBandProgress = 0,
  violetBandProgress = 0,
  orangeTrailOpacity = 0,
  yellowTrailOpacity = 0,
  greenTrailOpacity = 0,
  blueTrailOpacity = 0,
  indigoTrailOpacity = 0,
  violetTrailOpacity = 0,
  rainbowShimmer = 0,
}) => {
  const sunRotate = (globalFrame * 0.18) % 360;
  const sunPulse = 1 + Math.sin(globalFrame * 0.06) * 0.025;

  const cloudDriftA = Math.sin(globalFrame * 0.008) * 32;
  const cloudDriftB = Math.cos(globalFrame * 0.007) * 28;
  const swayA = Math.sin(globalFrame * 0.06) * 4;
  const swayB = Math.sin(globalFrame * 0.05 + 1.4) * 5;

  return (
    <svg
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
      style={{ position: "absolute", top: 0, left: 0 }}
    >
      <defs>
        <linearGradient id="cozySkyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={PALETTE.skyTop} />
          <stop offset="58%" stopColor={PALETTE.skyMid} />
          <stop offset="100%" stopColor={PALETTE.skyBottom} />
        </linearGradient>
        <linearGradient id="cozyMeadowGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={PALETTE.hillHighlight} />
          <stop offset="100%" stopColor={PALETTE.hillNear} />
        </linearGradient>
      </defs>

      {/* Dusty powder-blue vintage sky */}
      <rect width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#cozySkyGrad)" />

      {/* Towering pillowy warm cream clouds (1000038789.jpg aesthetic) */}
      <PillowyCloudCluster x={310 + cloudDriftA} y={390} scale={1.15} />
      <PillowyCloudCluster x={960 + cloudDriftB * 0.6} y={295} scale={1.38} />
      <PillowyCloudCluster x={1610 - cloudDriftA * 0.8} y={380} scale={1.12} />

      {/* Tiny drifting hand-drawn puff circles */}
      <DriftingPuff x={240 + Math.sin(globalFrame * 0.03) * 14} y={210} r={10} />
      <DriftingPuff x={640 + Math.cos(globalFrame * 0.025) * 16} y={165} r={8} />
      <DriftingPuff x={1310 + Math.sin(globalFrame * 0.028) * 15} y={180} r={9} />
      <DriftingPuff x={1710 + Math.cos(globalFrame * 0.032) * 12} y={260} r={11} />
      <DriftingPuff x={470 + Math.sin(globalFrame * 0.022) * 10} y={310} r={7} />

      {/* Soft hand-drawn smiling sun */}
      <g transform={`translate(172, 160) scale(${sunPulse})`}>
        <g transform={`rotate(${sunRotate})`}>
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1={0}
              y1={-84}
              x2={0}
              y2={-106}
              stroke={INK}
              strokeWidth={2.6}
              strokeLinecap="round"
              opacity={0.65}
              transform={`rotate(${i * 30})`}
            />
          ))}
        </g>
        <circle cx={0} cy={0} r={66} fill={PALETTE.sunCore} stroke={INK} strokeWidth={2.8} />
        {/* Tiny closed happy eyes */}
        <path d="M -22 -8 Q -15 -15 -8 -8" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        <path d="M 8 -8 Q 15 -15 22 -8" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        {/* Blush ovals with tiny hatch lines */}
        <ellipse cx={-28} cy={8} rx={9} ry={5.5} fill={PALETTE.blush} opacity={0.8} />
        <ellipse cx={28} cy={8} rx={9} ry={5.5} fill={PALETTE.blush} opacity={0.8} />
        <path d="M -10 10 Q 0 18 10 10" stroke={INK} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      </g>

      {/* Progressive 7-Band Muted Storybook Rainbow Arch */}
      <g>
        <RainbowBand radius={620} color={PALETTE.red} progress={redBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
        <RainbowBand radius={586} color={PALETTE.orange} progress={orangeBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
        <RainbowBand radius={552} color={PALETTE.yellow} progress={yellowBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
        <RainbowBand radius={518} color={PALETTE.green} progress={greenBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
        <RainbowBand radius={484} color={PALETTE.blue} progress={blueBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
        <RainbowBand radius={450} color={PALETTE.indigo} progress={indigoBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
        <RainbowBand radius={416} color={PALETTE.violet} progress={violetBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
      </g>

      {/* Soft distant hills */}
      <path
        d="M -10 645 Q 380 545 810 620 Q 1240 530 1650 610 Q 1810 580 1930 605 L 1930 1080 L -10 1080 Z"
        fill={PALETTE.hillFar}
        stroke={INK}
        strokeWidth={2.2}
        strokeOpacity={0.35}
      />

      {/* Midground olive-lime hill */}
      <path
        d="M -10 705 Q 460 610 960 680 Q 1460 600 1930 665 L 1930 1080 L -10 1080 Z"
        fill={PALETTE.hillMid}
        stroke={INK}
        strokeWidth={2.4}
        strokeOpacity={0.45}
      />

      {/* Foreground sunlit chartreuse grass */}
      <path
        d="M -10 755 Q 480 710 960 738 Q 1440 760 1930 715 L 1930 1080 L -10 1080 Z"
        fill="url(#cozyMeadowGrad)"
        stroke={INK}
        strokeWidth={2.6}
      />

      {/* Warm cream-tan storybook path */}
      <path
        d="M -20 792 Q 460 752 960 766 Q 1440 778 1940 726 L 1940 798 Q 1440 854 960 842 Q 460 826 -20 868 Z"
        fill={PALETTE.pathBase}
        stroke={INK}
        strokeWidth={2.2}
        strokeOpacity={0.55}
      />

      {/* Delicate hand-drawn stepping stones */}
      {[190, 440, 720, 1020, 1300, 1580, 1810].map((px, i) => {
        const py = 808 - Math.sin((px / 1920) * Math.PI * 1.05) * 16 + (i % 2) * 12;
        return (
          <ellipse
            key={i}
            cx={px}
            cy={py}
            rx={24}
            ry={8.5}
            fill={PALETTE.cream}
            stroke={INK}
            strokeWidth={1.6}
            opacity={0.78}
          />
        );
      })}

      {/* Continuity sparkle trails */}
      <SparkleTrail opacity={orangeTrailOpacity} globalFrame={globalFrame} color={PALETTE.orange} startX={1060} phaseOffset={0.0} />
      <SparkleTrail opacity={yellowTrailOpacity} globalFrame={globalFrame} color={PALETTE.yellow} startX={1200} phaseOffset={1.1} />
      <SparkleTrail opacity={greenTrailOpacity} globalFrame={globalFrame} color={PALETTE.green} startX={1320} phaseOffset={2.2} />
      <SparkleTrail opacity={blueTrailOpacity} globalFrame={globalFrame} color={PALETTE.blue} startX={1390} phaseOffset={3.3} />
      <SparkleTrail opacity={indigoTrailOpacity} globalFrame={globalFrame} color={PALETTE.indigo} startX={1450} phaseOffset={4.4} />
      <SparkleTrail opacity={violetTrailOpacity} globalFrame={globalFrame} color={PALETTE.violet} startX={1510} phaseOffset={5.5} />

      {/* Botanical sage-green leaf clusters framing meadow corners */}
      <BotanicalLeafCluster x={90} y={845} scale={1.18} flip={1} />
      <BotanicalLeafCluster x={1835} y={838} scale={1.15} flip={-1} />

      {/* Hand-drawn grass tufts & cream/buttercup daisies */}
      <GrassTuft x={260} y={770} s={0.95} />
      <GrassTuft x={610} y={755} s={0.85} />
      <GrassTuft x={1180} y={762} s={0.9} />
      <GrassTuft x={1650} y={752} s={0.95} />
      <GrassTuft x={880} y={865} s={0.85} />

      <Daisy x={315} y={848} swayDeg={swayA} scale={1.0} petalColor={PALETTE.cream} />
      <Daisy x={370} y={862} swayDeg={swayB} scale={0.78} petalColor={PALETTE.yellowLight} />
      <Daisy x={1590} y={846} swayDeg={swayB} scale={0.98} petalColor={PALETTE.cream} />
      <Daisy x={1645} y={860} swayDeg={swayA} scale={0.76} petalColor={PALETTE.yellowLight} />

      {/* Delicate floating cream/white picture-book specks */}
      {[
        { x: 460, y: 245, c: PALETTE.cream },
        { x: 1450, y: 215, c: PALETTE.creamSoft },
        { x: 760, y: 155, c: PALETTE.yellowLight },
        { x: 1210, y: 145, c: PALETTE.cream },
        { x: 1680, y: 315, c: PALETTE.creamSoft },
      ].map((sp, i) => {
        const op = interpolate(
          Math.sin(globalFrame * 0.08 + i * 1.7),
          [-1, 1],
          [0.25, 0.85],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        return (
          <HandDrawnSparkle
            key={i}
            x={sp.x}
            y={sp.y + Math.sin(globalFrame * 0.05 + i) * 7}
            size={9}
            color={sp.c}
            opacity={op}
          />
        );
      })}

      {/* Subtle deterministic warm paper-grain speck overlay across whole frame */}
      <g opacity={0.14} pointerEvents="none">
        {Array.from({ length: 120 }).map((_, i) => {
          const sx = (i * 173 + 41) % VIDEO_WIDTH;
          const sy = (i * 251 + 29) % VIDEO_HEIGHT;
          const sr = 1 + (i % 3) * 0.7;
          return <circle key={i} cx={sx} cy={sy} r={sr} fill={i % 2 === 0 ? PALETTE.inkSoft : PALETTE.cream} />;
        })}
      </g>
    </svg>
  );
};
