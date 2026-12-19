import React from "react";
import { interpolate, spring } from "remotion";
import { FONT_STACK, PALETTE } from "../theme/palette";

const INK = PALETTE.ink;
const SW = 2.6;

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
    config: { damping: 14, stiffness: 140, mass: 0.72 },
  });

  const exit = interpolate(frame, [exitFrame, exitFrame + 16], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bob = Math.sin((frame - appearFrame) * 0.1) * 7;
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
          width: 168,
          height: 168,
          borderRadius: 999,
          backgroundColor: PALETTE.cream,
          border: `3px solid ${INK}`,
          boxShadow: `0 7px 0 ${accentColor}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width={126} height={126} viewBox="0 0 120 120">
          {children}
        </svg>
      </div>
      <div
        style={{
          marginTop: 12,
          padding: "5px 18px",
          borderRadius: 999,
          backgroundColor: PALETTE.creamSoft,
          color: INK,
          border: `2.4px solid ${INK}`,
          fontFamily: FONT_STACK.display,
          fontSize: 24,
          fontWeight: 700,
          boxShadow: "0 4px 0 rgba(45, 38, 35, 0.12)",
        }}
      >
        {label}
      </div>
    </div>
  );
};

/* --- RED --- */
export const StrawberryIcon: React.FC = () => (
  <g>
    <path d="M 60 28 C 92 28, 98 60, 76 92 Q 60 110 44 92 C 22 60, 28 28, 60 28 Z" fill={PALETTE.red} stroke={INK} strokeWidth={SW} />
    <ellipse cx={42} cy={52} rx={7} ry={14} fill={PALETTE.cream} opacity={0.35} transform="rotate(-15 42 52)" />
    {[[48, 48], [72, 48], [60, 62], [44, 70], [76, 70], [54, 82], [68, 82]].map(([cx, cy], i) => (
      <ellipse key={i} cx={cx} cy={cy} rx={2.6} ry={4} fill={PALETTE.cream} />
    ))}
    <path d="M 60 32 Q 42 14 28 30 Q 46 38 60 32 Z" fill={PALETTE.sage} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
    <path d="M 60 32 Q 78 14 92 30 Q 74 38 60 32 Z" fill={PALETTE.sageLight} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
  </g>
);

export const LadybugIcon: React.FC = () => (
  <g>
    <g stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round">
      <path d="M 48 30 Q 38 14 28 18" />
      <path d="M 72 30 Q 82 14 92 18" />
      <line x1={26} y1={52} x2={14} y2={48} />
      <line x1={22} y1={68} x2={10} y2={70} />
      <line x1={28} y1={84} x2={16} y2={92} />
      <line x1={94} y1={52} x2={106} y2={48} />
      <line x1={98} y1={68} x2={110} y2={70} />
      <line x1={92} y1={84} x2={104} y2={92} />
    </g>
    <circle cx={60} cy={34} r={16} fill={INK} />
    <circle cx={53} cy={30} r={2.5} fill={PALETTE.cream} />
    <circle cx={67} cy={30} r={2.5} fill={PALETTE.cream} />
    <ellipse cx={60} cy={68} rx={34} ry={36} fill={PALETTE.red} stroke={INK} strokeWidth={SW} />
    <line x1={60} y1={32} x2={60} y2={104} stroke={INK} strokeWidth={2.4} />
    <circle cx={42} cy={56} r={6} fill={INK} />
    <circle cx={44} cy={80} r={5.5} fill={INK} />
    <circle cx={78} cy={56} r={6} fill={INK} />
    <circle cx={76} cy={80} r={5.5} fill={INK} />
  </g>
);

export const AppleIcon: React.FC = () => (
  <g>
    <path d="M 60 34 Q 62 16 70 12" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
    <path d="M 62 24 Q 82 8 92 26 Q 74 34 62 24 Z" fill={PALETTE.sage} stroke={INK} strokeWidth={2.2} />
    <path d="M 60 36 C 42 22, 18 38, 22 68 C 26 98, 48 106, 60 98 C 72 106, 94 98, 98 68 C 102 38, 78 22, 60 36 Z" fill={PALETTE.red} stroke={INK} strokeWidth={SW} />
    <ellipse cx={38} cy={54} rx={7} ry={16} fill={PALETTE.cream} opacity={0.38} transform="rotate(-18 38 54)" />
  </g>
);

/* --- ORANGE --- */
export const CarrotIcon: React.FC = () => (
  <g transform="rotate(26 60 60)">
    <path d="M 60 34 Q 44 8 36 18 Q 50 28 60 34 Z" fill={PALETTE.sage} stroke={INK} strokeWidth={2.2} />
    <path d="M 60 34 Q 60 4 60 12" stroke={PALETTE.sageDark} strokeWidth={9} strokeLinecap="round" />
    <path d="M 60 34 Q 76 8 84 18 Q 70 28 60 34 Z" fill={PALETTE.sageLight} stroke={INK} strokeWidth={2.2} />
    <path d="M 38 34 Q 60 26 82 34 L 64 106 Q 60 114 56 106 Z" fill={PALETTE.orange} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M 48 52 Q 58 55 68 50" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.55} />
    <path d="M 51 70 Q 58 73 66 68" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.55} />
  </g>
);

export const ButterflyIcon: React.FC<{ frame?: number }> = ({ frame = 0 }) => {
  const flap = Math.sin(frame * 0.3) * 0.12;
  return (
    <g>
      <g transform={`translate(60, 62) scale(${1 - Math.abs(flap)}, 1) translate(-60, -62)`}>
        <path d="M 58 58 C 24 16, 6 38, 22 66 C 10 82, 26 102, 58 74 Z" fill={PALETTE.orange} stroke={INK} strokeWidth={SW} />
        <circle cx={28} cy={48} r={5} fill={PALETTE.cream} />
        <path d="M 62 58 C 96 16, 114 38, 98 66 C 110 82, 94 102, 62 74 Z" fill={PALETTE.orange} stroke={INK} strokeWidth={SW} />
        <circle cx={92} cy={48} r={5} fill={PALETTE.cream} />
      </g>
      <ellipse cx={60} cy={64} rx={6} ry={26} fill={INK} />
      <path d="M 56 38 Q 46 20 38 22" stroke={INK} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      <path d="M 64 38 Q 74 20 82 22" stroke={INK} strokeWidth={2.2} fill="none" strokeLinecap="round" />
    </g>
  );
};

export const OrangeFruitIcon: React.FC = () => (
  <g>
    <path d="M 60 28 Q 62 14 68 12" stroke={INK} strokeWidth={2.8} fill="none" strokeLinecap="round" />
    <path d="M 62 24 Q 82 8 92 26 Q 74 34 62 24 Z" fill={PALETTE.sage} stroke={INK} strokeWidth={2.2} />
    <circle cx={60} cy={66} r={38} fill={PALETTE.orange} stroke={INK} strokeWidth={SW} />
    <ellipse cx={42} cy={50} rx={8} ry={14} fill={PALETTE.cream} opacity={0.35} transform="rotate(-24 42 50)" />
    {[[74, 54], [80, 68], [74, 80], [60, 86]].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r={2.2} fill={INK} opacity={0.35} />
    ))}
  </g>
);

/* --- YELLOW --- */
export const BananaIcon: React.FC = () => (
  <g>
    <path d="M 86 22 Q 92 84 22 96 Q 66 96 86 68 Q 98 48 94 24 Z" fill={PALETTE.yellow} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M 80 30 Q 84 72 38 86" fill="none" stroke={PALETTE.cream} strokeWidth={5} strokeLinecap="round" opacity={0.55} />
    <rect x={84} y={14} width={10} height={10} rx={3} fill={INK} />
  </g>
);

export const SunflowerIcon: React.FC<{ frame?: number }> = ({ frame = 0 }) => (
  <g transform={`translate(60, 60) rotate(${Math.sin(frame * 0.08) * 5})`}>
    {Array.from({ length: 12 }).map((_, i) => (
      <ellipse key={i} cx={0} cy={-34} rx={9} ry={17} fill={i % 2 === 0 ? PALETTE.yellow : PALETTE.yellowLight} stroke={INK} strokeWidth={1.8} transform={`rotate(${i * 30})`} />
    ))}
    <circle cx={0} cy={0} r={23} fill="#9C6B3F" stroke={INK} strokeWidth={SW} />
    <circle cx={-7} cy={-3} r={2.4} fill={INK} />
    <circle cx={7} cy={-3} r={2.4} fill={INK} />
    <path d="M -7 6 Q 0 12 7 6" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
  </g>
);

export const BeeIcon: React.FC<{ frame?: number }> = ({ frame = 0 }) => {
  const flutter = Math.sin(frame * 0.65) * 6;
  return (
    <g>
      <ellipse cx={48} cy={38 + flutter * 0.2} rx={15} ry={20} fill={PALETTE.creamSoft} stroke={INK} strokeWidth={2} transform="rotate(-18 48 38)" />
      <ellipse cx={72} cy={38 - flutter * 0.2} rx={15} ry={20} fill={PALETTE.creamSoft} stroke={INK} strokeWidth={2} transform="rotate(18 72 38)" />
      <ellipse cx={60} cy={68} rx={34} ry={26} fill={PALETTE.yellow} stroke={INK} strokeWidth={SW} />
      <rect x={46} y={44} width={9} height={48} rx={3} fill={INK} />
      <rect x={64} y={44} width={9} height={48} rx={3} fill={INK} />
      <circle cx={34} cy={64} r={3} fill={INK} />
      <path d="M 28 73 Q 33 78 38 73" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
      <path d="M 94 68 L 106 68 L 94 62 Z" fill={INK} />
    </g>
  );
};

/* --- GREEN --- */
export const LeafIcon: React.FC = () => (
  <g>
    <path d="M 28 96 C 18 52, 54 16, 96 22 C 90 66, 62 100, 28 96 Z" fill={PALETTE.sage} stroke={INK} strokeWidth={SW} />
    <path d="M 26 98 Q 56 64 88 32" stroke={INK} strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.6} />
    <circle cx={58} cy={46} r={3} fill={PALETTE.cream} opacity={0.8} />
  </g>
);

export const BroccoliIcon: React.FC = () => (
  <g>
    <rect x={46} y={62} width={28} height={40} rx={10} fill={PALETTE.greenLight} stroke={INK} strokeWidth={SW} />
    <circle cx={40} cy={50} r={21} fill={PALETTE.sage} stroke={INK} strokeWidth={SW} />
    <circle cx={80} cy={50} r={21} fill={PALETTE.sageDark} stroke={INK} strokeWidth={SW} />
    <circle cx={60} cy={36} r={23} fill={PALETTE.sage} stroke={INK} strokeWidth={SW} />
  </g>
);

export const PearIcon: React.FC = () => (
  <g>
    <path d="M 60 26 Q 64 12 72 10" stroke={INK} strokeWidth={2.8} fill="none" strokeLinecap="round" />
    <path d="M 62 22 Q 80 10 88 26 Q 72 32 62 22 Z" fill={PALETTE.sageDark} stroke={INK} strokeWidth={2} />
    <path d="M 60 24 C 44 24, 42 46, 32 62 C 22 82, 34 104, 60 104 C 86 104, 98 82, 88 62 C 78 46, 76 24, 60 24 Z" fill={PALETTE.sageLight} stroke={INK} strokeWidth={SW} />
    <ellipse cx={44} cy={72} rx={6} ry={14} fill={PALETTE.cream} opacity={0.38} transform="rotate(-14 44 72)" />
  </g>
);

/* --- BLUE --- */
export const BlueberryIcon: React.FC = () => (
  <g>
    <circle cx={44} cy={68} r={26} fill={PALETTE.blue} stroke={INK} strokeWidth={SW} />
    <circle cx={74} cy={58} r={28} fill={PALETTE.blueDark} stroke={INK} strokeWidth={SW} />
    <ellipse cx={64} cy={48} rx={6} ry={10} fill={PALETTE.cream} opacity={0.35} transform="rotate(-20 64 48)" />
  </g>
);

export const RaindropIcon: React.FC = () => (
  <g>
    <path d="M 60 16 C 84 52, 94 68, 90 84 C 86 100, 74 106, 60 106 C 46 106, 34 100, 30 84 C 26 68, 36 52, 60 16 Z" fill={PALETTE.blue} stroke={INK} strokeWidth={SW} />
    <ellipse cx={46} cy={72} rx={7} ry={14} fill={PALETTE.cream} opacity={0.42} transform="rotate(14 46 72)" />
  </g>
);

export const BalloonIcon: React.FC = () => (
  <g>
    <path d="M 60 88 Q 52 100 66 110" stroke={INK} strokeWidth={2.2} fill="none" strokeLinecap="round" />
    <polygon points="54,84 66,84 60,92" fill={PALETTE.blueDark} stroke={INK} strokeWidth={2} />
    <ellipse cx={60} cy={50} rx={32} ry={38} fill={PALETTE.blue} stroke={INK} strokeWidth={SW} />
    <ellipse cx={46} cy={38} rx={7} ry={14} fill={PALETTE.cream} opacity={0.42} transform="rotate(-22 46 38)" />
  </g>
);

/* --- INDIGO --- */
export const JeansIcon: React.FC = () => (
  <g>
    <path d="M 32 18 L 88 18 L 94 102 L 68 102 L 60 54 L 52 102 L 26 102 Z" fill={PALETTE.indigo} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <line x1={32} y1={30} x2={88} y2={30} stroke={PALETTE.cream} strokeWidth={2} strokeDasharray="5 4" opacity={0.75} />
  </g>
);

export const IrisFlowerIcon: React.FC = () => (
  <g>
    <path d="M 60 66 L 60 106" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    {[0, 72, 144, 216, 288].map((a) => (
      <ellipse key={a} cx={60} cy={32} rx={13} ry={20} fill={PALETTE.indigo} stroke={INK} strokeWidth={2} transform={`rotate(${a} 60 54)`} />
    ))}
    <circle cx={60} cy={54} r={11} fill={PALETTE.yellow} stroke={INK} strokeWidth={2} />
  </g>
);

export const InkDropIcon: React.FC = () => (
  <g>
    <path d="M 60 16 C 84 50, 94 68, 90 84 C 86 100, 74 106, 60 106 C 46 106, 34 100, 30 84 C 26 68, 36 50, 60 16 Z" fill={PALETTE.indigoDark} stroke={INK} strokeWidth={SW} />
    <ellipse cx={46} cy={70} rx={6} ry={14} fill={PALETTE.cream} opacity={0.35} transform="rotate(14 46 70)" />
  </g>
);

/* --- VIOLET --- */
export const GrapesIcon: React.FC = () => (
  <g>
    <path d="M 60 28 Q 62 12 70 10" stroke={INK} strokeWidth={2.8} fill="none" strokeLinecap="round" />
    <path d="M 62 22 Q 82 8 92 26 Q 74 32 62 22 Z" fill={PALETTE.sage} stroke={INK} strokeWidth={2} />
    {[[42, 42], [60, 42], [78, 42], [48, 62], [70, 62], [58, 82]].map(([cx, cy], i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r={13} fill={PALETTE.violet} stroke={INK} strokeWidth={SW} />
        <circle cx={cx - 4} cy={cy - 4} r={3} fill={PALETTE.cream} opacity={0.6} />
      </g>
    ))}
  </g>
);

export const VioletFlowerIcon: React.FC = () => (
  <g>
    <path d="M 60 66 L 60 106" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    {[0, 72, 144, 216, 288].map((a) => (
      <circle key={a} cx={60} cy={34} r={16} fill={PALETTE.violetLight} stroke={INK} strokeWidth={2} transform={`rotate(${a} 60 54)`} />
    ))}
    <circle cx={60} cy={54} r={11} fill={PALETTE.yellow} stroke={INK} strokeWidth={2} />
  </g>
);

export const PlumIcon: React.FC = () => (
  <g>
    <path d="M 60 28 Q 62 12 70 12" stroke={INK} strokeWidth={2.8} fill="none" strokeLinecap="round" />
    <path d="M 62 22 Q 80 8 88 26 Q 72 32 62 22 Z" fill={PALETTE.sage} stroke={INK} strokeWidth={2} />
    <ellipse cx={60} cy={66} rx={32} ry={36} fill={PALETTE.violetDark} stroke={INK} strokeWidth={SW} />
    <ellipse cx={44} cy={54} rx={7} ry={16} fill={PALETTE.cream} opacity={0.35} transform="rotate(-18 44 54)" />
  </g>
);
