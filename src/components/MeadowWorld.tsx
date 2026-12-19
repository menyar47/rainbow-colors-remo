import React from "react";
import { interpolate } from "remotion";
import { PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH } from "../theme/palette";

interface MeadowWorldProps {
  /** Global timeline frame (0-3149 across the full 105s story) so clouds, sun & grass never jump */
  globalFrame: number;
  redBandProgress: number;
  orangeBandProgress: number;
  yellowBandProgress: number;
  greenBandProgress?: number;
  blueBandProgress?: number;
  indigoBandProgress?: number;
  violetBandProgress?: number;
  /** Optional glowing handoff sparkle trails along the right meadow path */
  orangeTrailOpacity?: number;
  yellowTrailOpacity?: number;
  greenTrailOpacity?: number;
  blueTrailOpacity?: number;
  indigoTrailOpacity?: number;
  violetTrailOpacity?: number;
  /** 0..1 shimmer boost during chorus / finale */
  rainbowShimmer?: number;
}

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
  const cy = 710;
  const halfCircumference = Math.PI * radius;
  const dashOffset = halfCircumference * (1 - clamped);
  const d = `M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`;

  return (
    <g>
      {shimmer > 0.05 && (
        <path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth + 16 * shimmer}
          strokeLinecap="round"
          strokeDasharray={halfCircumference}
          strokeDashoffset={dashOffset}
          opacity={0.2 * shimmer}
        />
      )}
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={halfCircumference}
        strokeDashoffset={dashOffset}
        opacity={0.96}
      />
      <path
        d={d}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={6}
        strokeLinecap="round"
        strokeDasharray={halfCircumference}
        strokeDashoffset={dashOffset}
        opacity={0.34}
        transform={`translate(0, -${strokeWidth * 0.22})`}
      />
    </g>
  );
};

const Cloud: React.FC<{ x: number; y: number; scale: number; opacity?: number }> = ({
  x,
  y,
  scale,
  opacity = 0.94,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
    <circle cx={0} cy={12} r={34} fill="#FFFFFF" />
    <circle cx={38} cy={0} r={44} fill="#FFFFFF" />
    <circle cx={82} cy={8} r={38} fill="#FFFFFF" />
    <circle cx={114} cy={18} r={26} fill="#FFFFFF" />
    <rect x={-2} y={14} width={118} height={30} rx={15} fill="#FFFFFF" />
  </g>
);

const Mushroom: React.FC<{ x: number; y: number; scale?: number; capColor?: string }> = ({
  x,
  y,
  scale = 1,
  capColor = "#F87171",
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <rect x={-10} y={-24} width={20} height={30} rx={8} fill="#FFF7ED" stroke="#E7D5C0" strokeWidth={2} />
    <path d="M -30 -18 C -30 -52, 30 -52, 30 -18 Z" fill={capColor} />
    <circle cx={-12} cy={-30} r={5} fill="#FFFFFF" opacity={0.9} />
    <circle cx={8} cy={-36} r={6} fill="#FFFFFF" opacity={0.9} />
    <circle cx={16} cy={-24} r={3.5} fill="#FFFFFF" opacity={0.85} />
  </g>
);

const Daisy: React.FC<{ x: number; y: number; swayDeg: number; scale?: number; petalColor?: string }> = ({
  x,
  y,
  swayDeg,
  scale = 1,
  petalColor = "#FFFFFF",
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${swayDeg}) scale(${scale})`}>
    <path d="M 0 0 Q -2 -18 0 -32" stroke="#16A34A" strokeWidth={4} fill="none" strokeLinecap="round" />
    <g transform="translate(0, -34)">
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse
          key={a}
          cx={0}
          cy={-11}
          rx={5.5}
          ry={9}
          fill={petalColor}
          transform={`rotate(${a})`}
        />
      ))}
      <circle cx={0} cy={0} r={6.5} fill="#FACC15" />
    </g>
  </g>
);

const SparkleStar: React.FC<{
  x: number;
  y: number;
  size: number;
  color: string;
  opacity: number;
  rotation: number;
}> = ({ x, y, size, color, opacity, rotation }) => {
  if (opacity <= 0.01) return null;
  const inner = size * 0.32;
  const d = `M 0 ${-size} L ${inner} ${-inner} L ${size} 0 L ${inner} ${inner} L 0 ${size} L ${-inner} ${inner} L ${-size} 0 L ${-inner} ${-inner} Z`;
  return (
    <path
      d={d}
      fill={color}
      opacity={opacity}
      transform={`translate(${x}, ${y}) rotate(${rotation})`}
    />
  );
};

const SparkleTrail: React.FC<{
  opacity: number;
  globalFrame: number;
  glowId: string;
  strokeColor: string;
  starAltColor: string;
  startX: number;
  phaseOffset: number;
}> = ({ opacity, globalFrame, glowId, strokeColor, starAltColor, startX, phaseOffset }) => {
  if (opacity <= 0.01) return null;
  const trailPulse = 0.72 + Math.sin(globalFrame * 0.22 + phaseOffset) * 0.28;
  const count = 6;
  const stepX = (1840 - startX) / (count - 1);

  return (
    <g opacity={opacity}>
      <path
        d={`M ${startX} 750 Q ${(startX + 1920) * 0.5} 718 1920 682`}
        fill="none"
        stroke={strokeColor}
        strokeWidth={34}
        strokeLinecap="round"
        opacity={0.3 * trailPulse}
      />
      {Array.from({ length: count }).map((_, i) => {
        const px = startX + i * stepX;
        const py = 742 - i * 11;
        const r = 18 + (i % 2) * 6;
        const floatY = Math.sin(globalFrame * 0.15 + i * 1.15 + phaseOffset) * 11;
        const localScale = interpolate(
          Math.sin(globalFrame * 0.19 + i * 0.85 + phaseOffset),
          [-1, 1],
          [0.72, 1.28],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        return (
          <g key={i}>
            <circle cx={px} cy={py + floatY} r={r * 2.25} fill={`url(#${glowId})`} />
            <SparkleStar
              x={px}
              y={py + floatY}
              size={r * localScale}
              color={i % 2 === 0 ? "#FFFFFF" : starAltColor}
              opacity={0.95}
              rotation={globalFrame * 1.45 + i * 28}
            />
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
  const sunRotate = (globalFrame * 0.28) % 360;
  const sunPulse = 1 + Math.sin(globalFrame * 0.08) * 0.035;

  const cloud1X = ((globalFrame * 0.55 + 180) % 2300) - 200;
  const cloud2X = ((globalFrame * 0.38 + 940) % 2300) - 200;
  const cloud3X = ((globalFrame * 0.45 + 1620) % 2300) - 200;

  const swayA = Math.sin(globalFrame * 0.07) * 5;
  const swayB = Math.sin(globalFrame * 0.06 + 1.4) * 6;

  return (
    <svg
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
      style={{ position: "absolute", top: 0, left: 0 }}
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={PALETTE.skyTop} />
          <stop offset="56%" stopColor={PALETTE.skyMid} />
          <stop offset="100%" stopColor={PALETTE.skyBottom} />
        </linearGradient>
        <linearGradient id="hillFarGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B8E9C9" />
          <stop offset="100%" stopColor="#8BD9AE" />
        </linearGradient>
        <linearGradient id="hillMidGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7AD19D" />
          <stop offset="100%" stopColor="#4FBD7D" />
        </linearGradient>
        <linearGradient id="hillNearGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#52C478" />
          <stop offset="100%" stopColor="#2E9E58" />
        </linearGradient>
        <linearGradient id="pathGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F5E1BE" />
          <stop offset="50%" stopColor="#FBEED4" />
          <stop offset="100%" stopColor="#F2D7AA" />
        </linearGradient>
        <radialGradient id="orangeTrailGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF9E44" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="yellowTrailGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF176" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="greenTrailGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#86EFAC" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="blueTrailGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="indigoTrailGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#A5B4FC" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="violetTrailGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D8B4FE" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#9333EA" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#skyGrad)" />

      {/* Smiling Sun */}
      <g transform={`translate(175, 165) scale(${sunPulse})`}>
        <g transform={`rotate(${sunRotate})`}>
          {Array.from({ length: 12 }).map((_, i) => (
            <rect
              key={i}
              x={-8}
              y={-118}
              width={16}
              height={34}
              rx={8}
              fill={PALETTE.sunRay}
              opacity={0.92}
              transform={`rotate(${i * 30})`}
            />
          ))}
        </g>
        <circle cx={0} cy={0} r={72} fill={PALETTE.sunCore} />
        <circle cx={-18} cy={-8} r={6} fill="#5C3D12" />
        <circle cx={18} cy={-8} r={6} fill="#5C3D12" />
        <circle cx={-28} cy={8} r={8} fill={PALETTE.sunCheek} opacity={0.55} />
        <circle cx={28} cy={8} r={8} fill={PALETTE.sunCheek} opacity={0.55} />
        <path
          d="M -18 12 Q 0 28 18 12"
          fill="none"
          stroke="#5C3D12"
          strokeWidth={5}
          strokeLinecap="round"
        />
      </g>

      {/* Soft drifting clouds */}
      <Cloud x={cloud1X} y={135} scale={1.1} />
      <Cloud x={cloud2X} y={95} scale={0.92} opacity={0.9} />
      <Cloud x={cloud3X} y={205} scale={0.78} opacity={0.85} />

      {/* Progressive 7-Band Rainbow Arch */}
      <g>
        <RainbowBand radius={620} color={PALETTE.red} progress={redBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
        <RainbowBand radius={586} color={PALETTE.orange} progress={orangeBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
        <RainbowBand radius={552} color={PALETTE.yellow} progress={yellowBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
        <RainbowBand radius={518} color={PALETTE.green} progress={greenBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
        <RainbowBand radius={484} color={PALETTE.blue} progress={blueBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
        <RainbowBand radius={450} color={PALETTE.indigo} progress={indigoBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
        <RainbowBand radius={416} color={PALETTE.violet} progress={violetBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
      </g>

      {/* Far rolling hills */}
      <path
        d="M 0 610 Q 340 490 720 585 Q 1120 470 1510 565 Q 1760 510 1920 555 L 1920 1080 L 0 1080 Z"
        fill="url(#hillFarGrad)"
      />

      {/* Midground hills */}
      <path
        d="M 0 675 Q 420 555 860 650 Q 1300 545 1920 635 L 1920 1080 L 0 1080 Z"
        fill="url(#hillMidGrad)"
      />

      {/* Distance trees */}
      {[
        { x: 240, y: 600, s: 0.8 },
        { x: 315, y: 590, s: 0.65 },
        { x: 1640, y: 590, s: 0.85 },
        { x: 1730, y: 602, s: 0.65 },
      ].map((t, i) => (
        <g key={i} transform={`translate(${t.x}, ${t.y}) scale(${t.s})`}>
          <rect x={-7} y={-20} width={14} height={42} rx={5} fill="#8D5A36" />
          <circle cx={0} cy={-44} r={34} fill="#34A866" />
          <circle cx={-16} cy={-32} r={22} fill="#4CC27E" />
          <circle cx={18} cy={-32} r={22} fill="#2A9356" />
        </g>
      ))}

      {/* Foreground meadow */}
      <path
        d="M 0 740 Q 480 680 960 715 Q 1440 745 1920 685 L 1920 1080 L 0 1080 Z"
        fill="url(#hillNearGrad)"
      />

      {/* Meadow path */}
      <path
        d="M -20 790 Q 460 745 960 760 Q 1440 772 1940 708 L 1940 786 Q 1440 848 960 834 Q 460 818 -20 865 Z"
        fill="url(#pathGrad)"
        stroke={PALETTE.pathEdge}
        strokeWidth={4}
      />

      {/* Stepping stones */}
      {[180, 420, 690, 990, 1270, 1560, 1800].map((px, i) => {
        const py = 805 - Math.sin((px / 1920) * Math.PI * 1.1) * 18 + (i % 2) * 14;
        return <ellipse key={i} cx={px} cy={py} rx={26} ry={9} fill="#EED2A4" opacity={0.75} />;
      })}

      {/* Continuity sparkle trails */}
      <SparkleTrail opacity={orangeTrailOpacity} globalFrame={globalFrame} glowId="orangeTrailGlow" strokeColor="#FB923C" starAltColor="#FDBA74" startX={1060} phaseOffset={0.0} />
      <SparkleTrail opacity={yellowTrailOpacity} globalFrame={globalFrame} glowId="yellowTrailGlow" strokeColor="#FDE047" starAltColor="#FEF08A" startX={1200} phaseOffset={1.1} />
      <SparkleTrail opacity={greenTrailOpacity} globalFrame={globalFrame} glowId="greenTrailGlow" strokeColor="#4ADE80" starAltColor="#BBF7D0" startX={1320} phaseOffset={2.2} />
      <SparkleTrail opacity={blueTrailOpacity} globalFrame={globalFrame} glowId="blueTrailGlow" strokeColor="#60A5FA" starAltColor="#BFDBFE" startX={1390} phaseOffset={3.3} />
      <SparkleTrail opacity={indigoTrailOpacity} globalFrame={globalFrame} glowId="indigoTrailGlow" strokeColor="#818CF8" starAltColor="#C7D2FE" startX={1450} phaseOffset={4.4} />
      <SparkleTrail opacity={violetTrailOpacity} globalFrame={globalFrame} glowId="violetTrailGlow" strokeColor="#C084FC" starAltColor="#E9D5FF" startX={1510} phaseOffset={5.5} />

      {/* Mushrooms & daisies */}
      <Mushroom x={115} y={765} scale={1.0} capColor="#EF4444" />
      <Mushroom x={175} y={782} scale={0.7} capColor="#F97316" />
      <Mushroom x={1775} y={748} scale={0.92} capColor="#EF4444" />

      <Daisy x={295} y={822} swayDeg={swayA} scale={0.95} />
      <Daisy x={355} y={838} swayDeg={swayB} scale={0.76} petalColor="#FEF08A" />
      <Daisy x={1615} y={818} swayDeg={swayB} scale={0.95} />
      <Daisy x={1675} y={834} swayDeg={swayA} scale={0.75} petalColor="#FDE68A" />
      <Daisy x={840} y={866} swayDeg={swayA * 0.8} scale={0.72} />
      <Daisy x={1120} y={870} swayDeg={swayB * 0.8} scale={0.68} petalColor="#FED7AA" />

      {/* Ambient sky sparkles */}
      {[
        { x: 480, y: 245, c: "#FFFFFF" },
        { x: 1450, y: 215, c: "#FEF08A" },
        { x: 760, y: 175, c: "#FDE68A" },
        { x: 1210, y: 165, c: "#FFFFFF" },
        { x: 1680, y: 315, c: "#FFFFFF" },
      ].map((sp, i) => {
        const op = interpolate(
          Math.sin(globalFrame * 0.09 + i * 1.7),
          [-1, 1],
          [0.15, 0.85],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        return (
          <SparkleStar
            key={i}
            x={sp.x}
            y={sp.y + Math.sin(globalFrame * 0.05 + i) * 8}
            size={12}
            color={sp.c}
            opacity={op}
            rotation={globalFrame * 0.6 + i * 40}
          />
        );
      })}
    </svg>
  );
};
