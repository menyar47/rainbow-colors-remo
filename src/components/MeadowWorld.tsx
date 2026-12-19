import React from "react";
import { PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH } from "../theme/palette";
import { clayBoil, stepFrame } from "../utils/stopMotion";
import { ClayDefs } from "./ClayFilters";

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

/**
 * Extruded Play-Doh rope rainbow band: thick rounded 3D clay tube with
 * cast drop shadow onto the backdrop wall, deep underside shade, rich Plasticine
 * midtone, and bright glossy top-left specular streak. Zero black outlines!
 */
const ClayRainbowRope: React.FC<{
  radius: number;
  baseColor: string;
  darkColor: string;
  highlightColor: string;
  progress: number;
  strokeWidth: number;
  shimmer: number;
}> = ({ radius, baseColor, darkColor, highlightColor, progress, strokeWidth, shimmer }) => {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped <= 0.001) return null;
  const cx = 960;
  const cy = 720;
  const halfCircumference = Math.PI * radius;
  const dashOffset = halfCircumference * (1 - clamped);
  const d = `M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`;

  return (
    <g>
      {/* Cast shadow on the studio cyclorama backdrop behind the clay arch */}
      <path
        d={d}
        fill="none"
        stroke="#1C2C3B"
        strokeWidth={strokeWidth + 4}
        strokeLinecap="round"
        strokeDasharray={halfCircumference}
        strokeDashoffset={dashOffset}
        opacity={0.2}
        transform="translate(8, 12)"
      />
      {/* Deep underside clay shade */}
      <path
        d={d}
        fill="none"
        stroke={darkColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={halfCircumference}
        strokeDashoffset={dashOffset}
        transform="translate(0, 4)"
      />
      {/* Rich Plasticine midtone */}
      <path
        d={d}
        fill="none"
        stroke={baseColor}
        strokeWidth={strokeWidth - 4}
        strokeLinecap="round"
        strokeDasharray={halfCircumference}
        strokeDashoffset={dashOffset}
      />
      {/* Bright glossy top-left polymer sheen streak */}
      <path
        d={d}
        fill="none"
        stroke={highlightColor}
        strokeWidth={strokeWidth * 0.28}
        strokeLinecap="round"
        strokeDasharray={halfCircumference}
        strokeDashoffset={dashOffset}
        opacity={0.68 + shimmer * 0.25}
        transform={`translate(-2, -${strokeWidth * 0.22})`}
      />
    </g>
  );
};

/** Sculpted clay puffball cloud built from overlapping 3D shaded spheres */
const ClayCloud: React.FC<{ x: number; y: number; scale: number; sf: number; seed: number }> = ({
  x,
  y,
  scale,
  sf,
  seed,
}) => {
  const b = clayBoil(sf, seed, 3, 0.9);
  return (
    <g
      transform={`translate(${x + b.dx}, ${y + b.dy}) rotate(${b.rot}) scale(${scale * b.sx}, ${scale * b.sy})`}
      filter="url(#clayShadowSoft)"
    >
      <circle cx={-56} cy={20} r={42} fill="url(#cloudClay)" />
      <circle cx={62} cy={22} r={40} fill="url(#cloudClay)" />
      <circle cx={-18} cy={-8} r={54} fill="url(#cloudClay)" />
      <circle cx={34} cy={-4} r={48} fill="url(#cloudClay)" />
      <ellipse cx={6} cy={30} rx={86} ry={34} fill="url(#cloudClay)" />
      {/* Tiny glossy specular highlight blobs */}
      <ellipse cx={-34} cy={-30} rx={16} ry={8} fill="#FFFFFF" opacity={0.65} transform="rotate(-18 -34 -30)" />
      <ellipse cx={22} cy={-26} rx={13} ry={7} fill="#FFFFFF" opacity={0.55} transform="rotate(-12 22 -26)" />
    </g>
  );
};

/** Chubby sculpted clay tree on miniature hill */
const ClayTree: React.FC<{ x: number; y: number; scale?: number; sf: number; seed: number }> = ({
  x,
  y,
  scale = 1,
  sf,
  seed,
}) => {
  const b = clayBoil(sf, seed, 3, 0.6);
  return (
    <g transform={`translate(${x}, ${y}) rotate(${b.rot * 0.7}) scale(${scale})`} filter="url(#clayShadowSoft)">
      <ellipse cx={0} cy={24} rx={26} ry={8} fill="rgba(26, 48, 22, 0.34)" />
      <rect x={-12} y={-28} width={24} height={54} rx={12} fill="url(#clayBark)" />
      <circle cx={-22} cy={-42} r={28} fill="url(#clayGreenDark)" />
      <circle cx={24} cy={-40} r={26} fill="url(#clayGreenDark)" />
      <circle cx={0} cy={-62} r={38} fill="url(#clayGreen)" />
      <ellipse cx={-14} cy={-78} rx={12} ry={6} fill="#FFFFFF" opacity={0.34} transform="rotate(-24 -14 -78)" />
    </g>
  );
};

/** Sculpted Play-Doh toadstool mushroom */
const ClayMushroom: React.FC<{ x: number; y: number; scale?: number; capGrad: string }> = ({
  x,
  y,
  scale = 1,
  capGrad,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter="url(#clayShadowSoft)">
    <ellipse cx={0} cy={12} rx={26} ry={8} fill="rgba(28, 42, 18, 0.32)" />
    <path d="M -12 -22 L 12 -22 Q 16 10 12 12 L -12 12 Q -16 10 -12 -22 Z" fill="url(#clayCream)" />
    <path d="M -34 -18 C -36 -54, 36 -54, 34 -18 C 32 -8, -32 -8, -34 -18 Z" fill={`url(#${capGrad})`} />
    <circle cx={-12} cy={-32} r={6} fill="url(#clayCream)" />
    <circle cx={10} cy={-36} r={7} fill="url(#clayCream)" />
    <circle cx={18} cy={-22} r={4.5} fill="url(#clayCream)" />
    <ellipse cx={-16} cy={-40} rx={10} ry={4.5} fill="#FFFFFF" opacity={0.36} transform="rotate(-22 -16 -40)" />
  </g>
);

/** Chunky flattened clay daisy */
const ClayDaisy: React.FC<{ x: number; y: number; swayDeg: number; scale?: number }> = ({
  x,
  y,
  swayDeg,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${swayDeg}) scale(${scale})`} filter="url(#clayShadowSoft)">
    <path d="M 0 0 Q -2 -18 0 -32" stroke="#2A8738" strokeWidth={7} fill="none" strokeLinecap="round" />
    <g transform="translate(0, -34)">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          key={a}
          cx={0}
          cy={-11}
          rx={7.5}
          ry={9.5}
          fill="url(#clayCream)"
          transform={`rotate(${a})`}
        />
      ))}
      <circle cx={0} cy={0} r={8.5} fill="url(#clayYellow)" />
    </g>
  </g>
);

/** Stepping clay beads along path for continuity handoff */
const ClayBeadTrail: React.FC<{
  opacity: number;
  sf: number;
  gradId: string;
  startX: number;
  phaseOffset: number;
}> = ({ opacity, sf, gradId, startX, phaseOffset }) => {
  if (opacity <= 0.01) return null;
  const count = 6;
  const stepX = (1835 - startX) / (count - 1);

  return (
    <g opacity={opacity} filter="url(#clayShadowSoft)">
      {Array.from({ length: count }).map((_, i) => {
        const px = startX + i * stepX;
        const py = 746 - i * 10 + Math.sin(sf * 0.25 + i * 1.1 + phaseOffset) * 14;
        const r = 13 + (i % 2) * 5;
        return (
          <g key={i} transform={`translate(${px}, ${py})`}>
            <circle cx={0} cy={0} r={r} fill={`url(#${gradId})`} />
            <ellipse cx={-r * 0.3} cy={-r * 0.3} rx={r * 0.32} ry={r * 0.18} fill="#FFFFFF" opacity={0.62} transform="rotate(-25)" />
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
  // Authentic stepped stop-motion frame ("on 3s" ≈ 10 fps!)
  const sf = stepFrame(globalFrame, 3);
  const boilBucket = Math.floor(sf / 3);

  // Stop-motion ticking sun rotation (snaps ~6 deg every few frames)
  const sunRotate = (Math.floor(sf / 6) * 5.5) % 360;
  const sunBoil = clayBoil(sf, 99, 3, 0.7);

  // Stepped drifting clay clouds
  const cloud1X = ((sf * 0.45 + 310) % 2300) - 190;
  const cloud2X = ((sf * 0.3 + 980) % 2300) - 190;
  const cloud3X = ((sf * 0.38 + 1620) % 2300) - 190;

  const swayA = Math.sin(sf * 0.08) * 5.5;
  const swayB = Math.sin(sf * 0.07 + 1.4) * 6;

  return (
    <svg
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
      style={{ position: "absolute", top: 0, left: 0 }}
    >
      <ClayDefs boilSeed={boilBucket} />

      {/* Warm lit studio cyclorama sky backdrop */}
      <rect width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#studioSkyGrad)" />

      {/* Chunky sculpted sun with pinched clay-ray cones ticking in stop-motion */}
      <g
        transform={`translate(${175 + sunBoil.dx}, ${165 + sunBoil.dy}) scale(${sunBoil.sx}, ${sunBoil.sy})`}
        filter="url(#clayShadow)"
      >
        <g transform={`rotate(${sunRotate})`}>
          {Array.from({ length: 10 }).map((_, i) => (
            <path
              key={i}
              d="M -14 -72 Q 0 -122 14 -72 Z"
              fill="url(#clayOrange)"
              transform={`rotate(${i * 36})`}
            />
          ))}
        </g>
        <circle cx={0} cy={0} r={70} fill="url(#sunClay)" />
        {/* Glossy specular highlight */}
        <ellipse cx={-26} cy={-26} rx={18} ry={10} fill="#FFFFFF" opacity={0.48} transform="rotate(-30 -26 -26)" />
        {/* Pressed-in clay button eyes */}
        <circle cx={-18} cy={-6} r={7} fill="url(#clayEye)" />
        <circle cx={-15.5} cy={-8.5} r={2.4} fill="#FFFFFF" />
        <circle cx={18} cy={-6} r={7} fill="url(#clayEye)" />
        <circle cx={20.5} cy={-8.5} r={2.4} fill="#FFFFFF" />
        {/* Plump rosy clay cheeks */}
        <ellipse cx={-30} cy={12} rx={11} ry={7.5} fill="url(#clayBlush)" opacity={0.85} />
        <ellipse cx={30} cy={12} rx={11} ry={7.5} fill="url(#clayBlush)" opacity={0.85} />
        <path d="M -14 14 Q 0 28 14 14" stroke="#6E3910" strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>

      {/* Sculpted clay puffball clouds */}
      <ClayCloud x={cloud1X} y={175} scale={1.08} sf={sf} seed={11} />
      <ClayCloud x={cloud2X} y={120} scale={0.92} sf={sf} seed={22} />
      <ClayCloud x={cloud3X} y={245} scale={0.82} sf={sf} seed={33} />

      {/* Extruded 3D Play-Doh Rope Rainbow Arch (7 tubes) */}
      <g filter="url(#clayEdge)">
        <ClayRainbowRope radius={620} baseColor={PALETTE.red} darkColor={PALETTE.redDark} highlightColor={PALETTE.redLight} progress={redBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
        <ClayRainbowRope radius={586} baseColor={PALETTE.orange} darkColor={PALETTE.orangeDark} highlightColor={PALETTE.orangeLight} progress={orangeBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
        <ClayRainbowRope radius={552} baseColor={PALETTE.yellow} darkColor={PALETTE.yellowDark} highlightColor={PALETTE.yellowLight} progress={yellowBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
        <ClayRainbowRope radius={518} baseColor={PALETTE.green} darkColor={PALETTE.greenDark} highlightColor={PALETTE.greenLight} progress={greenBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
        <ClayRainbowRope radius={484} baseColor={PALETTE.blue} darkColor={PALETTE.blueDark} highlightColor={PALETTE.blueLight} progress={blueBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
        <ClayRainbowRope radius={450} baseColor={PALETTE.indigo} darkColor={PALETTE.indigoDark} highlightColor={PALETTE.indigoLight} progress={indigoBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
        <ClayRainbowRope radius={416} baseColor={PALETTE.violet} darkColor={PALETTE.violetDark} highlightColor={PALETTE.violetLight} progress={violetBandProgress} strokeWidth={34} shimmer={rainbowShimmer} />
      </g>

      {/* Far Play-Doh hill mound */}
      <g filter="url(#clayShadow)">
        <path
          d="M -40 655 Q 340 495 760 615 Q 1190 475 1620 595 Q 1820 535 1960 580 L 1960 1100 L -40 1100 Z"
          fill="url(#hillFarClay)"
        />
      </g>

      {/* Chubby clay trees perched on midground ridge */}
      <ClayTree x={210} y={620} scale={0.95} sf={sf} seed={41} />
      <ClayTree x={305} y={615} scale={0.72} sf={sf} seed={42} />
      <ClayTree x={1655} y={612} scale={1.0} sf={sf} seed={43} />
      <ClayTree x={1755} y={625} scale={0.74} sf={sf} seed={44} />

      {/* Midground sculpted hill mound */}
      <g filter="url(#clayShadow)">
        <path
          d="M -40 705 Q 460 565 960 675 Q 1440 565 1960 660 L 1960 1100 L -40 1100 Z"
          fill="url(#hillMidClay)"
        />
      </g>

      {/* Foreground tabletop meadow mound */}
      <g filter="url(#clayShadow)">
        <path
          d="M -40 758 Q 480 705 960 735 Q 1440 758 1960 705 L 1960 1100 L -40 1100 Z"
          fill="url(#hillNearClay)"
        />
      </g>

      {/* Rolled-out sandy clay path */}
      <path
        d="M -20 792 Q 460 752 960 766 Q 1440 778 1940 726 L 1940 802 Q 1440 858 960 846 Q 460 830 -20 872 Z"
        fill="url(#pathClay)"
        filter="url(#clayShadowSoft)"
      />

      {/* Pressed-in clay pebbles along path */}
      {[185, 435, 715, 1015, 1300, 1585, 1815].map((px, i) => {
        const py = 812 - Math.sin((px / 1920) * Math.PI * 1.05) * 16 + (i % 2) * 12;
        return <ellipse key={i} cx={px} cy={py} rx={26} ry={10} fill="url(#clayCream)" opacity={0.85} />;
      })}

      {/* Continuity clay bead trails */}
      <ClayBeadTrail opacity={orangeTrailOpacity} sf={sf} gradId="clayOrange" startX={1060} phaseOffset={0.0} />
      <ClayBeadTrail opacity={yellowTrailOpacity} sf={sf} gradId="clayYellow" startX={1200} phaseOffset={1.1} />
      <ClayBeadTrail opacity={greenTrailOpacity} sf={sf} gradId="clayGreen" startX={1320} phaseOffset={2.2} />
      <ClayBeadTrail opacity={blueTrailOpacity} sf={sf} gradId="clayBlue" startX={1390} phaseOffset={3.3} />
      <ClayBeadTrail opacity={indigoTrailOpacity} sf={sf} gradId="clayIndigo" startX={1450} phaseOffset={4.4} />
      <ClayBeadTrail opacity={violetTrailOpacity} sf={sf} gradId="clayViolet" startX={1510} phaseOffset={5.5} />

      {/* Sculpted clay toadstools & chunky daisies */}
      <ClayMushroom x={118} y={785} scale={1.08} capGrad="clayRed" />
      <ClayMushroom x={182} y={806} scale={0.72} capGrad="clayOrange" />
      <ClayMushroom x={1785} y={778} scale={0.98} capGrad="clayRed" />

      <ClayDaisy x={315} y={850} swayDeg={swayA} scale={1.05} />
      <ClayDaisy x={375} y={866} swayDeg={swayB} scale={0.82} />
      <ClayDaisy x={1590} y={848} swayDeg={swayB} scale={1.0} />
      <ClayDaisy x={1650} y={864} swayDeg={swayA} scale={0.8} />

      {/* Studio overhead spotlight & soft corner vignette */}
      <rect width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#spotlightOverlay)" pointerEvents="none" />
    </svg>
  );
};
