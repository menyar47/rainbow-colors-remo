import React from "react";
import { interpolate, spring } from "remotion";
import { FONT_STACK, PALETTE } from "../theme/palette";

interface PropCardProps {
  x: number;
  y: number;
  label: string;
  accentColor: string;
  frame: number;
  fps: number;
  appearFrame: number;
  exitFrame?: number;
  children: React.ReactNode;
}

export const SpotObjectBadge: React.FC<PropCardProps> = ({
  x,
  y,
  label,
  accentColor,
  frame,
  fps,
  appearFrame,
  exitFrame = 355,
  children,
}) => {
  if (frame < appearFrame) return null;

  const enter = spring({
    frame: frame - appearFrame,
    fps,
    config: { damping: 11, stiffness: 150, mass: 0.7 },
  });

  const exit = interpolate(frame, [exitFrame, exitFrame + 16], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bob = Math.sin((frame - appearFrame) * 0.12) * 8;
  const s = enter * exit;
  if (s <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: x - 115,
        top: y - 115 + bob,
        width: 230,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `scale(${s})`,
        transformOrigin: "center center",
      }}
    >
      <div
        style={{
          width: 174,
          height: 174,
          borderRadius: 999,
          backgroundColor: "rgba(255, 255, 255, 0.94)",
          border: `6px solid ${accentColor}`,
          boxShadow: "0 14px 30px rgba(43, 33, 58, 0.18)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width={132} height={132} viewBox="0 0 120 120">
          {children}
        </svg>
      </div>
      <div
        style={{
          marginTop: 10,
          padding: "6px 18px",
          borderRadius: 999,
          backgroundColor: accentColor,
          color: PALETTE.white,
          fontFamily: FONT_STACK.display,
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: 0.3,
          boxShadow: "0 6px 14px rgba(43, 33, 58, 0.16)",
        }}
      >
        {label}
      </div>
    </div>
  );
};

/* --- RED PROPS --- */

export const StrawberryIcon: React.FC = () => (
  <g>
    <path
      d="M 60 28 C 94 28, 102 60, 78 92 Q 60 112 42 92 C 18 60, 26 28, 60 28 Z"
      fill="#EF4444"
    />
    {/* Gloss */}
    <ellipse cx={42} cy={54} rx={8} ry={16} fill="#FCA5A5" opacity={0.55} transform="rotate(-15 42 54)" />
    {/* Seeds */}
    {[
      [48, 48], [72, 48], [60, 62], [44, 70], [76, 70], [54, 82], [68, 82],
    ].map(([cx, cy], i) => (
      <ellipse key={i} cx={cx} cy={cy} rx={3} ry={4.5} fill="#FEF08A" />
    ))}
    {/* Leafy cap */}
    <path d="M 60 32 Q 42 12 26 30 Q 46 38 60 32 Z" fill="#22C55E" />
    <path d="M 60 32 Q 78 12 94 30 Q 74 38 60 32 Z" fill="#16A34A" />
    <path d="M 60 32 Q 52 8 60 14 Q 68 8 60 32 Z" fill="#22C55E" />
  </g>
);

export const LadybugIcon: React.FC = () => (
  <g>
    {/* Antennae */}
    <path d="M 48 30 Q 38 14 28 18" stroke="#2B213A" strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M 72 30 Q 82 14 92 18" stroke="#2B213A" strokeWidth={4} fill="none" strokeLinecap="round" />
    {/* Legs */}
    <g stroke="#2B213A" strokeWidth={5} strokeLinecap="round">
      <line x1={26} y1={52} x2={12} y2={48} />
      <line x1={22} y1={68} x2={10} y2={70} />
      <line x1={28} y1={84} x2={16} y2={92} />
      <line x1={94} y1={52} x2={108} y2={48} />
      <line x1={98} y1={68} x2={110} y2={70} />
      <line x1={92} y1={84} x2={104} y2={92} />
    </g>
    {/* Head */}
    <circle cx={60} cy={34} r={18} fill="#2B213A" />
    <circle cx={53} cy={30} r={3.5} fill="#FFFFFF" />
    <circle cx={67} cy={30} r={3.5} fill="#FFFFFF" />
    {/* Red shell */}
    <ellipse cx={60} cy={68} rx={36} ry={38} fill="#EF4444" />
    <line x1={60} y1={32} x2={60} y2={106} stroke="#2B213A" strokeWidth={4} />
    {/* Spots */}
    <circle cx={42} cy={56} r={7} fill="#2B213A" />
    <circle cx={44} cy={80} r={6.5} fill="#2B213A" />
    <circle cx={78} cy={56} r={7} fill="#2B213A" />
    <circle cx={76} cy={80} r={6.5} fill="#2B213A" />
    <ellipse cx={44} cy={46} rx={5} ry={10} fill="#FCA5A5" opacity={0.45} transform="rotate(20 44 46)" />
  </g>
);

export const AppleIcon: React.FC = () => (
  <g>
    {/* Stem & leaf */}
    <path d="M 60 32 Q 62 14 70 12" stroke="#78350F" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M 62 24 Q 84 6 94 26 Q 74 34 62 24 Z" fill="#22C55E" />
    {/* Apple body */}
    <path
      d="M 60 36 C 42 22, 18 38, 22 68 C 26 98, 48 106, 60 98 C 72 106, 94 98, 98 68 C 102 38, 78 22, 60 36 Z"
      fill="#EF4444"
    />
    <ellipse cx={38} cy={54} rx={8} ry={18} fill="#FFFFFF" opacity={0.42} transform="rotate(-18 38 54)" />
    <circle cx={42} cy={38} r={4} fill="#FFFFFF" opacity={0.65} />
  </g>
);

/* --- ORANGE PROPS --- */

export const CarrotIcon: React.FC = () => (
  <g transform="rotate(28 60 60)">
    {/* Green leafy top */}
    <path d="M 60 34 Q 44 6 36 18 Q 50 28 60 34 Z" fill="#22C55E" />
    <path d="M 60 34 Q 60 2 60 12" stroke="#16A34A" strokeWidth={12} strokeLinecap="round" />
    <path d="M 60 34 Q 76 6 84 18 Q 70 28 60 34 Z" fill="#22C55E" />
    {/* Orange carrot body */}
    <path d="M 38 34 Q 60 26 82 34 L 64 108 Q 60 116 56 108 Z" fill="#F97316" />
    {/* Ridges */}
    <path d="M 46 50 Q 58 54 68 48" stroke="#C2410C" strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M 49 68 Q 58 72 67 66" stroke="#C2410C" strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M 52 84 Q 59 88 65 82" stroke="#C2410C" strokeWidth={3.5} fill="none" strokeLinecap="round" />
  </g>
);

export const ButterflyIcon: React.FC<{ frame?: number }> = ({ frame = 0 }) => {
  const flap = Math.sin(frame * 0.35) * 0.14;
  return (
    <g>
      {/* Left wing */}
      <g transform={`translate(60, 62) scale(${1 - Math.abs(flap)}, 1) translate(-60, -62)`}>
        <path d="M 58 58 C 22 14, 4 38, 22 66 C 8 82, 24 104, 58 74 Z" fill="#F97316" stroke="#2B213A" strokeWidth={5} />
        <circle cx={26} cy={46} r={5} fill="#FFFFFF" opacity={0.85} />
        <circle cx={34} cy={78} r={4.5} fill="#FED7AA" />
      </g>
      {/* Right wing */}
      <g transform={`translate(60, 62) scale(${1 - Math.abs(flap)}, 1) translate(-60, -62)`}>
        <path d="M 62 58 C 98 14, 116 38, 98 66 C 112 82, 96 104, 62 74 Z" fill="#F97316" stroke="#2B213A" strokeWidth={5} />
        <circle cx={94} cy={46} r={5} fill="#FFFFFF" opacity={0.85} />
        <circle cx={86} cy={78} r={4.5} fill="#FED7AA" />
      </g>
      {/* Body & antennae */}
      <ellipse cx={60} cy={64} rx={7} ry={28} fill="#2B213A" />
      <path d="M 56 38 Q 46 20 38 22" stroke="#2B213A" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M 64 38 Q 74 20 82 22" stroke="#2B213A" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
};

export const OrangeFruitIcon: React.FC = () => (
  <g>
    <path d="M 60 28 Q 62 14 68 12" stroke="#78350F" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M 62 24 Q 82 8 92 26 Q 74 34 62 24 Z" fill="#22C55E" />
    <circle cx={60} cy={66} r={40} fill="#F97316" />
    <ellipse cx={42} cy={50} rx={10} ry={16} fill="#FDBA74" opacity={0.5} transform="rotate(-24 42 50)" />
    {/* Texture dots */}
    {[
      [74, 52], [82, 66], [76, 80], [62, 86], [48, 82],
    ].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r={2.8} fill="#EA580C" opacity={0.7} />
    ))}
  </g>
);

/* --- YELLOW PROPS --- */

export const BananaIcon: React.FC = () => (
  <g>
    <path
      d="M 86 22 Q 92 84 22 96 Q 66 96 86 68 Q 98 48 94 24 Z"
      fill="#FACC15"
      stroke="#CA8A04"
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <path d="M 80 28 Q 84 74 34 88" fill="none" stroke="#FEF08A" strokeWidth={8} strokeLinecap="round" />
    <rect x={84} y={14} width={11} height={12} rx={3} fill="#78350F" />
    <circle cx={22} cy={96} r={5} fill="#78350F" />
  </g>
);

export const SunflowerIcon: React.FC<{ frame?: number }> = ({ frame = 0 }) => (
  <g transform={`translate(60, 60) rotate(${Math.sin(frame * 0.08) * 6})`}>
    {Array.from({ length: 12 }).map((_, i) => (
      <ellipse
        key={i}
        cx={0}
        cy={-34}
        rx={10}
        ry={19}
        fill={i % 2 === 0 ? "#FACC15" : "#FDE047"}
        transform={`rotate(${i * 30})`}
      />
    ))}
    <circle cx={0} cy={0} r={25} fill="#92400E" />
    <circle cx={-8} cy={-4} r={3.5} fill="#2B213A" />
    <circle cx={8} cy={-4} r={3.5} fill="#2B213A" />
    <path d="M -8 7 Q 0 14 8 7" stroke="#2B213A" strokeWidth={3.5} fill="none" strokeLinecap="round" />
  </g>
);

export const BeeIcon: React.FC<{ frame?: number }> = ({ frame = 0 }) => {
  const flutter = Math.sin(frame * 0.7) * 8;
  return (
    <g>
      {/* Wings */}
      <ellipse cx={48} cy={38 + flutter * 0.25} rx={16} ry={22} fill="#E0F2FE" stroke="#7DD3FC" strokeWidth={3} transform={`rotate(-18 48 38)`} />
      <ellipse cx={72} cy={38 - flutter * 0.25} rx={16} ry={22} fill="#E0F2FE" stroke="#7DD3FC" strokeWidth={3} transform={`rotate(18 72 38)`} />
      {/* Body */}
      <ellipse cx={60} cy={68} rx={36} ry={28} fill="#FACC15" stroke="#2B213A" strokeWidth={4} />
      {/* Stripes */}
      <rect x={44} y={42} width={10} height={52} rx={4} fill="#2B213A" />
      <rect x={64} y={43} width={10} height={50} rx={4} fill="#2B213A" />
      {/* Eye & smile */}
      <circle cx={34} cy={64} r={4.5} fill="#2B213A" />
      <circle cx={35.5} cy={62.5} r={1.8} fill="#FFFFFF" />
      <path d="M 28 74 Q 34 80 40 74" stroke="#2B213A" strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* Stinger */}
      <path d="M 96 68 L 108 68 L 96 60 Z" fill="#2B213A" />
    </g>
  );
};

/* --- GREEN PROPS --- */

export const LeafIcon: React.FC = () => (
  <g>
    <path d="M 28 96 C 16 52, 54 16, 98 22 C 92 66, 62 100, 28 96 Z" fill="#22C55E" stroke="#15803D" strokeWidth={4} />
    <path d="M 26 98 Q 56 64 88 32" stroke="#DCFCE7" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M 52 70 L 72 68" stroke="#DCFCE7" strokeWidth={3.5} strokeLinecap="round" />
    <path d="M 64 56 L 66 38" stroke="#DCFCE7" strokeWidth={3.5} strokeLinecap="round" />
  </g>
);

export const BroccoliIcon: React.FC = () => (
  <g>
    <rect x={46} y={62} width={28} height={42} rx={10} fill="#86EFAC" stroke="#15803D" strokeWidth={3.5} />
    <circle cx={40} cy={50} r={22} fill="#22C55E" />
    <circle cx={80} cy={50} r={22} fill="#16A34A" />
    <circle cx={60} cy={36} r={25} fill="#22C55E" />
    <circle cx={52} cy={30} r={7} fill="#86EFAC" opacity={0.5} />
    <circle cx={72} cy={42} r={5} fill="#86EFAC" opacity={0.4} />
  </g>
);

export const PearIcon: React.FC = () => (
  <g>
    <path d="M 60 26 Q 64 12 72 10" stroke="#78350F" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M 62 22 Q 82 10 88 26 Q 72 32 62 22 Z" fill="#16A34A" />
    <path
      d="M 60 24 C 44 24, 42 46, 32 62 C 20 82, 34 106, 60 106 C 86 106, 100 82, 88 62 C 78 46, 76 24, 60 24 Z"
      fill="#4ADE80"
      stroke="#15803D"
      strokeWidth={3.5}
    />
    <ellipse cx={44} cy={72} rx={7} ry={16} fill="#DCFCE7" opacity={0.55} transform="rotate(-14 44 72)" />
  </g>
);

/* --- BLUE PROPS --- */

export const BlueberryIcon: React.FC = () => (
  <g>
    <circle cx={44} cy={68} r={28} fill="#3B82F6" stroke="#1D4ED8" strokeWidth={4} />
    <circle cx={76} cy={58} r={30} fill="#2563EB" stroke="#1E40AF" strokeWidth={4} />
    <path d="M 68 30 L 76 38 L 84 30 L 82 40 L 70 40 Z" fill="#1E3A8A" />
    <ellipse cx={66} cy={48} rx={7} ry={12} fill="#93C5FD" opacity={0.55} transform="rotate(-22 66 48)" />
    <ellipse cx={36} cy={58} rx={6} ry={11} fill="#93C5FD" opacity={0.5} transform="rotate(-20 36 58)" />
  </g>
);

export const RaindropIcon: React.FC = () => (
  <g>
    <path
      d="M 60 16 C 86 52, 96 68, 92 84 C 88 100, 74 108, 60 108 C 46 108, 32 100, 28 84 C 24 68, 34 52, 60 16 Z"
      fill="#3B82F6"
      stroke="#1D4ED8"
      strokeWidth={4}
    />
    <ellipse cx={46} cy={72} rx={8} ry={18} fill="#BFDBFE" opacity={0.65} transform="rotate(14 46 72)" />
  </g>
);

export const BalloonIcon: React.FC = () => (
  <g>
    <path d="M 60 88 Q 52 100 66 112" stroke="#64748B" strokeWidth={3.5} fill="none" strokeLinecap="round" />
    <polygon points="54,84 66,84 60,92" fill="#2563EB" />
    <ellipse cx={60} cy={50} rx={34} ry={40} fill="#3B82F6" stroke="#1D4ED8" strokeWidth={3.5} />
    <ellipse cx={46} cy={38} rx={9} ry={16} fill="#DBEAFE" opacity={0.65} transform="rotate(-22 46 38)" />
  </g>
);

/* --- INDIGO PROPS --- */

export const JeansIcon: React.FC = () => (
  <g>
    <path
      d="M 32 18 L 88 18 L 94 104 L 68 104 L 60 54 L 52 104 L 26 104 Z"
      fill="#4F46E5"
      stroke="#312E81"
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <line x1={32} y1={30} x2={88} y2={30} stroke="#FDE047" strokeWidth={3} strokeDasharray="5 4" />
    <path d="M 36 32 Q 46 46 36 48" stroke="#A5B4FC" strokeWidth={3} fill="none" />
    <path d="M 84 32 Q 74 46 84 48" stroke="#A5B4FC" strokeWidth={3} fill="none" />
  </g>
);

export const IrisFlowerIcon: React.FC = () => (
  <g>
    <path d="M 60 66 L 60 108" stroke="#16A34A" strokeWidth={7} strokeLinecap="round" />
    {[0, 72, 144, 216, 288].map((a) => (
      <ellipse
        key={a}
        cx={60}
        cy={32}
        rx={14}
        ry={22}
        fill="#4F46E5"
        stroke="#312E81"
        strokeWidth={2.5}
        transform={`rotate(${a} 60 54)`}
      />
    ))}
    <circle cx={60} cy={54} r={12} fill="#FDE047" />
  </g>
);

export const InkDropIcon: React.FC = () => (
  <g>
    <path
      d="M 60 16 C 86 50, 96 68, 92 84 C 88 100, 74 108, 60 108 C 46 108, 32 100, 28 84 C 24 68, 34 50, 60 16 Z"
      fill="#4338CA"
      stroke="#1E1B4B"
      strokeWidth={4}
    />
    <ellipse cx={46} cy={70} rx={7} ry={16} fill="#C7D2FE" opacity={0.62} transform="rotate(14 46 70)" />
    <circle cx={68} cy={80} r={5} fill="#A5B4FC" opacity={0.55} />
  </g>
);

/* --- VIOLET PROPS --- */

export const GrapesIcon: React.FC = () => (
  <g>
    <path d="M 60 28 Q 62 12 70 10" stroke="#78350F" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M 62 22 Q 82 8 92 26 Q 74 32 62 22 Z" fill="#22C55E" />
    {[
      [42, 42], [60, 42], [78, 42],
      [48, 62], [70, 62],
      [58, 82],
    ].map(([cx, cy], i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r={14} fill="#9333EA" stroke="#6B21A8" strokeWidth={3} />
        <circle cx={cx - 4} cy={cy - 4} r={3.5} fill="#E9D5FF" opacity={0.75} />
      </g>
    ))}
  </g>
);

export const VioletFlowerIcon: React.FC = () => (
  <g>
    <path d="M 60 66 L 60 108" stroke="#16A34A" strokeWidth={7} strokeLinecap="round" />
    {[0, 72, 144, 216, 288].map((a) => (
      <circle
        key={a}
        cx={60}
        cy={34}
        r={18}
        fill="#A855F7"
        stroke="#6B21A8"
        strokeWidth={2.5}
        transform={`rotate(${a} 60 54)`}
      />
    ))}
    <circle cx={60} cy={54} r={12} fill="#FACC15" />
  </g>
);

export const PlumIcon: React.FC = () => (
  <g>
    <path d="M 60 28 Q 62 12 70 12" stroke="#78350F" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M 62 22 Q 82 8 90 26 Q 72 34 62 22 Z" fill="#22C55E" />
    <ellipse cx={60} cy={66} rx={34} ry={38} fill="#7E22CE" stroke="#581C87" strokeWidth={4} />
    <ellipse cx={44} cy={54} rx={8} ry={18} fill="#D8B4FE" opacity={0.55} transform="rotate(-18 44 54)" />
  </g>
);
