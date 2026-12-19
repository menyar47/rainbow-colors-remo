import React from "react";
import { interpolate, spring } from "remotion";
import { FONT_STACK, PALETTE } from "../theme/palette";
import { stepFrame } from "../utils/stopMotion";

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

/**
 * Floating 3D sculpted clay medallion with thick beveled rim and soft studio drop shadow.
 */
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
  const sf = stepFrame(frame, 3);
  if (sf < appearFrame) return null;

  const enter = spring({
    frame: sf - appearFrame,
    fps,
    config: { damping: 11, stiffness: 155, mass: 0.72 },
  });

  const exit = interpolate(sf, [exitFrame, exitFrame + 15], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bob = Math.sin((sf - appearFrame) * 0.14) * 9;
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
          background: `radial-gradient(circle at 30% 25%, #FFFFFF 0%, #F5ECE0 58%, #CBBBA6 100%)`,
          boxShadow: `inset 0 6px 10px rgba(255,255,255,0.85), inset 0 -10px 14px rgba(110,80,48,0.22), 0 0 0 10px ${accentColor}, 0 14px 26px rgba(26,18,12,0.34)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width={130} height={130} viewBox="0 0 120 120" style={{ overflow: "visible" }}>
          <g filter="url(#clayShadowSoft)">{children}</g>
        </svg>
      </div>
      <div
        style={{
          marginTop: 18,
          padding: "7px 20px",
          borderRadius: 999,
          background: `linear-gradient(180deg, rgba(255,255,255,0.28) 0%, ${accentColor} 42%, rgba(0,0,0,0.22) 100%)`,
          backgroundColor: accentColor,
          color: "#FFFBF4",
          fontFamily: FONT_STACK.display,
          fontSize: 25,
          fontWeight: 900,
          textShadow: "0 2px 4px rgba(0,0,0,0.28)",
          boxShadow: "inset 0 3px 6px rgba(255,255,255,0.35), 0 6px 12px rgba(26,18,12,0.28)",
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
    <path d="M 60 28 C 94 28, 100 60, 76 92 Q 60 112 44 92 C 20 60, 26 28, 60 28 Z" fill="url(#clayRed)" />
    <ellipse cx={42} cy={52} rx={8} ry={15} fill="#FFFFFF" opacity={0.35} transform="rotate(-15 42 52)" />
    {[[48, 48], [72, 48], [60, 62], [44, 70], [76, 70], [54, 82], [68, 82]].map(([cx, cy], i) => (
      <ellipse key={i} cx={cx} cy={cy} rx={3} ry={4.5} fill="url(#clayYellow)" />
    ))}
    <path d="M 60 32 Q 42 12 26 30 Q 46 38 60 32 Z" fill="url(#clayGreen)" />
    <path d="M 60 32 Q 78 12 94 30 Q 74 38 60 32 Z" fill="url(#clayGreenDark)" />
  </g>
);

export const LadybugIcon: React.FC = () => (
  <g>
    <circle cx={60} cy={34} r={18} fill="url(#clayEye)" />
    <circle cx={53} cy={30} r={3.5} fill="#FFFFFF" />
    <circle cx={67} cy={30} r={3.5} fill="#FFFFFF" />
    <ellipse cx={60} cy={68} rx={36} ry={38} fill="url(#clayRed)" />
    <circle cx={42} cy={56} r={7} fill="url(#clayEye)" />
    <circle cx={44} cy={80} r={6.5} fill="url(#clayEye)" />
    <circle cx={78} cy={56} r={7} fill="url(#clayEye)" />
    <circle cx={76} cy={80} r={6.5} fill="url(#clayEye)" />
    <ellipse cx={42} cy={46} rx={7} ry={12} fill="#FFFFFF" opacity={0.32} transform="rotate(20 42 46)" />
  </g>
);

export const AppleIcon: React.FC = () => (
  <g>
    <path d="M 60 34 Q 62 14 70 12" stroke="#6E4424" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M 62 24 Q 84 6 94 26 Q 74 34 62 24 Z" fill="url(#clayGreen)" />
    <path d="M 60 36 C 42 22, 18 38, 22 68 C 26 98, 48 106, 60 98 C 72 106, 94 98, 98 68 C 102 38, 78 22, 60 36 Z" fill="url(#clayRed)" />
    <ellipse cx={38} cy={54} rx={8} ry={16} fill="#FFFFFF" opacity={0.42} transform="rotate(-18 38 54)" />
  </g>
);

/* --- ORANGE --- */
export const CarrotIcon: React.FC = () => (
  <g transform="rotate(26 60 60)">
    <path d="M 60 34 Q 44 6 36 18 Q 50 28 60 34 Z" fill="url(#clayGreen)" />
    <path d="M 60 34 Q 60 2 60 12" stroke="#2A8738" strokeWidth={12} strokeLinecap="round" />
    <path d="M 60 34 Q 76 6 84 18 Q 70 28 60 34 Z" fill="url(#clayGreenDark)" />
    <path d="M 38 34 Q 60 26 82 34 L 64 108 Q 60 116 56 108 Z" fill="url(#clayOrange)" />
  </g>
);

export const ButterflyIcon: React.FC<{ frame?: number }> = ({ frame = 0 }) => {
  const sf = stepFrame(frame, 3);
  const flap = Math.sin(sf * 0.35) * 0.14;
  return (
    <g>
      <g transform={`translate(60, 62) scale(${1 - Math.abs(flap)}, 1) translate(-60, -62)`}>
        <path d="M 58 58 C 22 14, 4 38, 22 66 C 8 82, 24 104, 58 74 Z" fill="url(#clayOrange)" />
        <circle cx={28} cy={48} r={6} fill="url(#clayCream)" />
        <path d="M 62 58 C 98 14, 116 38, 98 66 C 112 82, 96 104, 62 74 Z" fill="url(#clayOrange)" />
        <circle cx={92} cy={48} r={6} fill="url(#clayCream)" />
      </g>
      <ellipse cx={60} cy={64} rx={8} ry={28} fill="url(#clayEye)" />
    </g>
  );
};

export const OrangeFruitIcon: React.FC = () => (
  <g>
    <path d="M 62 24 Q 82 8 92 26 Q 74 34 62 24 Z" fill="url(#clayGreen)" />
    <circle cx={60} cy={66} r={40} fill="url(#clayOrange)" />
    <ellipse cx={42} cy={50} rx={10} ry={16} fill="#FFFFFF" opacity={0.36} transform="rotate(-24 42 50)" />
  </g>
);

/* --- YELLOW --- */
export const BananaIcon: React.FC = () => (
  <g>
    <path d="M 86 22 Q 92 84 22 96 Q 66 96 86 68 Q 98 48 94 24 Z" fill="url(#clayYellow)" />
    <path d="M 80 30 Q 84 72 38 86" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.48} />
    <rect x={84} y={14} width={11} height={12} rx={4} fill="url(#clayBark)" />
  </g>
);

export const SunflowerIcon: React.FC<{ frame?: number }> = ({ frame = 0 }) => {
  const sf = stepFrame(frame, 3);
  return (
    <g transform={`translate(60, 60) rotate(${Math.sin(sf * 0.08) * 6})`}>
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse key={i} cx={0} cy={-34} rx={10} ry={19} fill={i % 2 === 0 ? "url(#clayYellow)" : "url(#clayOrange)"} transform={`rotate(${i * 30})`} />
      ))}
      <circle cx={0} cy={0} r={25} fill="url(#clayBark)" />
      <circle cx={-8} cy={-4} r={4} fill="url(#clayEye)" />
      <circle cx={8} cy={-4} r={4} fill="url(#clayEye)" />
      <path d="M -8 7 Q 0 14 8 7" stroke="#FFFBF4" strokeWidth={3.5} fill="none" strokeLinecap="round" />
    </g>
  );
};

export const BeeIcon: React.FC<{ frame?: number }> = ({ frame = 0 }) => {
  const sf = stepFrame(frame, 3);
  const flutter = Math.sin(sf * 0.7) * 7;
  return (
    <g>
      <ellipse cx={48} cy={38 + flutter * 0.25} rx={16} ry={22} fill="url(#clayCream)" transform="rotate(-18 48 38)" />
      <ellipse cx={72} cy={38 - flutter * 0.25} rx={16} ry={22} fill="url(#clayCream)" transform="rotate(18 72 38)" />
      <ellipse cx={60} cy={68} rx={36} ry={28} fill="url(#clayYellow)" />
      <rect x={44} y={42} width={11} height={52} rx={5} fill="url(#clayEye)" />
      <rect x={64} y={43} width={11} height={50} rx={5} fill="url(#clayEye)" />
      <circle cx={34} cy={64} r={4.5} fill="url(#clayEye)" />
    </g>
  );
};

/* --- GREEN --- */
export const LeafIcon: React.FC = () => (
  <g>
    <path d="M 28 96 C 16 52, 54 16, 98 22 C 92 66, 62 100, 28 96 Z" fill="url(#clayGreen)" />
    <path d="M 26 98 Q 56 64 88 32" stroke="#FFFFFF" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.4} />
  </g>
);

export const BroccoliIcon: React.FC = () => (
  <g>
    <rect x={46} y={62} width={28} height={42} rx={12} fill="url(#clayGreenLight)" />
    <circle cx={40} cy={50} r={22} fill="url(#clayGreen)" />
    <circle cx={80} cy={50} r={22} fill="url(#clayGreenDark)" />
    <circle cx={60} cy={36} r={25} fill="url(#clayGreen)" />
  </g>
);

export const PearIcon: React.FC = () => (
  <g>
    <path d="M 60 26 Q 64 12 72 10" stroke="#6E4424" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M 60 24 C 44 24, 42 46, 32 62 C 20 82, 34 106, 60 106 C 86 106, 100 82, 88 62 C 78 46, 76 24, 60 24 Z" fill="url(#clayGreen)" />
    <ellipse cx={44} cy={72} rx={8} ry={16} fill="#FFFFFF" opacity={0.38} transform="rotate(-14 44 72)" />
  </g>
);

/* --- BLUE --- */
export const BlueberryIcon: React.FC = () => (
  <g>
    <circle cx={44} cy={68} r={28} fill="url(#clayBlue)" />
    <circle cx={74} cy={58} r={30} fill="url(#clayBlueDark)" />
    <ellipse cx={64} cy={46} rx={8} ry={12} fill="#FFFFFF" opacity={0.38} transform="rotate(-20 64 46)" />
  </g>
);

export const RaindropIcon: React.FC = () => (
  <g>
    <path d="M 60 16 C 86 52, 96 68, 92 84 C 88 100, 74 108, 60 108 C 46 108, 32 100, 28 84 C 24 68, 34 52, 60 16 Z" fill="url(#clayBlue)" />
    <ellipse cx={46} cy={72} rx={8} ry={16} fill="#FFFFFF" opacity={0.44} transform="rotate(14 46 72)" />
  </g>
);

export const BalloonIcon: React.FC = () => (
  <g>
    <path d="M 60 88 Q 52 100 66 112" stroke="#64748B" strokeWidth={5} fill="none" strokeLinecap="round" />
    <ellipse cx={60} cy={50} rx={34} ry={40} fill="url(#clayBlue)" />
    <ellipse cx={46} cy={38} rx={9} ry={16} fill="#FFFFFF" opacity={0.44} transform="rotate(-22 46 38)" />
  </g>
);

/* --- INDIGO --- */
export const JeansIcon: React.FC = () => (
  <g>
    <path d="M 32 18 L 88 18 L 94 104 L 68 104 L 60 54 L 52 104 L 26 104 Z" fill="url(#clayIndigo)" />
    <line x1={32} y1={30} x2={88} y2={30} stroke="#FFF4A8" strokeWidth={4} strokeDasharray="6 5" />
  </g>
);

export const IrisFlowerIcon: React.FC = () => (
  <g>
    <path d="M 60 66 L 60 108" stroke="#2A8738" strokeWidth={8} strokeLinecap="round" />
    {[0, 72, 144, 216, 288].map((a) => (
      <ellipse key={a} cx={60} cy={32} rx={14} ry={22} fill="url(#clayIndigo)" transform={`rotate(${a} 60 54)`} />
    ))}
    <circle cx={60} cy={54} r={12} fill="url(#clayYellow)" />
  </g>
);

export const InkDropIcon: React.FC = () => (
  <g>
    <path d="M 60 16 C 86 50, 96 68, 92 84 C 88 100, 74 108, 60 108 C 46 108, 32 100, 28 84 C 24 68, 34 50, 60 16 Z" fill="url(#clayIndigoDark)" />
    <ellipse cx={46} cy={70} rx={8} ry={16} fill="#FFFFFF" opacity={0.38} transform="rotate(14 46 70)" />
  </g>
);

/* --- VIOLET --- */
export const GrapesIcon: React.FC = () => (
  <g>
    <path d="M 62 22 Q 82 8 92 26 Q 74 32 62 22 Z" fill="url(#clayGreen)" />
    {[[42, 42], [60, 42], [78, 42], [48, 62], [70, 62], [58, 82]].map(([cx, cy], i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r={14} fill="url(#clayViolet)" />
        <circle cx={cx - 4} cy={cy - 4} r={3.5} fill="#FFFFFF" opacity={0.55} />
      </g>
    ))}
  </g>
);

export const VioletFlowerIcon: React.FC = () => (
  <g>
    <path d="M 60 66 L 60 108" stroke="#2A8738" strokeWidth={8} strokeLinecap="round" />
    {[0, 72, 144, 216, 288].map((a) => (
      <circle key={a} cx={60} cy={34} r={18} fill="url(#clayVioletLight)" transform={`rotate(${a} 60 54)`} />
    ))}
    <circle cx={60} cy={54} r={12} fill="url(#clayYellow)" />
  </g>
);

export const PlumIcon: React.FC = () => (
  <g>
    <path d="M 60 28 Q 62 12 70 12" stroke="#6E4424" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M 62 22 Q 82 8 90 26 Q 72 34 62 22 Z" fill="url(#clayGreen)" />
    <ellipse cx={60} cy={66} rx={34} ry={38} fill="url(#clayVioletDark)" />
    <ellipse cx={44} cy={54} rx={8} ry={18} fill="#FFFFFF" opacity={0.38} transform="rotate(-18 44 54)" />
  </g>
);
