import React from "react";

interface CharacterBaseProps {
  x: number;
  y: number;
  scale?: number;
  frame: number;
  wave?: boolean;
  jumpY?: number;
  facing?: 1 | -1;
}

const isBlinking = (frame: number, offset = 0) => {
  const cycle = (frame + offset) % 105;
  return cycle >= 98 && cycle <= 103;
};

/**
 * Ruby — Cheerful Red Robin sprite
 */
export const RubyCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const bounce = Math.sin(frame * 0.21) * 6;
  const wingFlap = wave
    ? -48 + Math.sin(frame * 0.45) * 28
    : Math.sin(frame * 0.16) * 8;
  const tailWag = Math.sin(frame * 0.18) * 10;
  const blink = isBlinking(frame, 10);

  return (
    <g
      transform={`translate(${x}, ${y + bounce - jumpY}) scale(${scale * facing}, ${scale})`}
    >
      {/* Ground shadow */}
      <ellipse
        cx={0}
        cy={106 - bounce + jumpY * 0.85}
        rx={Math.max(26, 62 - jumpY * 0.25)}
        ry={14}
        fill="rgba(22, 85, 45, 0.24)"
      />

      {/* Feet */}
      <g stroke="#D97706" strokeWidth={8} strokeLinecap="round">
        <line x1={-22} y1={70} x2={-22} y2={98} />
        <line x1={-22} y1={98} x2={-38} y2={102} />
        <line x1={-22} y1={98} x2={-8} y2={103} />
        <line x1={22} y1={70} x2={22} y2={98} />
        <line x1={22} y1={98} x2={8} y2={103} />
        <line x1={22} y1={98} x2={38} y2={102} />
      </g>

      {/* Bouncing tail feathers */}
      <g transform={`translate(-64, 18) rotate(${tailWag})`}>
        <ellipse cx={-22} cy={-8} rx={30} ry={13} fill="#B91C1C" transform="rotate(-18)" />
        <ellipse cx={-26} cy={4} rx={26} ry={11} fill="#DC2626" transform="rotate(6)" />
      </g>

      {/* Left wing */}
      <g transform={`translate(-56, 2) rotate(${-10 + Math.sin(frame * 0.16) * 8})`}>
        <ellipse cx={-16} cy={14} rx={22} ry={34} fill="#DC2626" />
      </g>

      {/* Round body */}
      <ellipse cx={0} cy={10} rx={72} ry={76} fill="#EF4444" />
      <ellipse cx={6} cy={28} rx={48} ry={46} fill="#FFF1F2" />

      {/* Head berry crown tuft */}
      <g transform="translate(0, -64)">
        <path d="M -10 8 Q -22 -24 0 -18 Q 2 -32 16 -12 Q 26 -24 22 4 Z" fill="#B91C1C" />
        <circle cx={6} cy={-6} r={9} fill="#22C55E" />
        <circle cx={-8} cy={-2} r={8} fill="#16A34A" />
        <circle cx={-1} cy={-8} r={6} fill="#EF4444" />
      </g>

      {/* Eyes */}
      {blink ? (
        <>
          <path d="M -28 -18 Q -18 -8 -8 -18" stroke="#2B213A" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M 14 -18 Q 24 -8 34 -18" stroke="#2B213A" strokeWidth={5} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={-18} cy={-18} r={10} fill="#2B213A" />
          <circle cx={-14} cy={-22} r={4} fill="#FFFFFF" />
          <circle cx={24} cy={-18} r={10} fill="#2B213A" />
          <circle cx={28} cy={-22} r={4} fill="#FFFFFF" />
        </>
      )}

      {/* Rosy cheeks */}
      <ellipse cx={-34} cy={0} rx={11} ry={7} fill="#FB7185" opacity={0.65} />
      <ellipse cx={40} cy={0} rx={11} ry={7} fill="#FB7185" opacity={0.65} />

      {/* Golden happy beak */}
      <path d="M -4 -4 L 22 4 L -4 14 Z" fill="#FACC15" stroke="#D97706" strokeWidth={2.5} strokeLinejoin="round" />

      {/* Right wing (waves toward next color trail!) */}
      <g transform={`translate(56, 4) rotate(${wingFlap})`}>
        <ellipse cx={18} cy={14} rx={22} ry={36} fill="#DC2626" />
        <ellipse cx={18} cy={6} rx={12} ry={18} fill="#FCA5A5" opacity={0.45} />
      </g>

      {/* Tiny belly highlight */}
      <ellipse cx={-12} cy={-44} rx={20} ry={10} fill="#FFFFFF" opacity={0.22} transform="rotate(-20 -12 -44)" />
    </g>
  );
};

/**
 * Pip — Playful Orange Fox cub
 */
export const PipCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const bounce = Math.sin(frame * 0.21 + 0.9) * 6;
  const tailSwish = Math.sin(frame * 0.22) * 14;
  const armWave = wave
    ? -115 + Math.sin(frame * 0.45) * 26
    : -12 + Math.sin(frame * 0.16) * 8;
  const blink = isBlinking(frame, 42);

  return (
    <g
      transform={`translate(${x}, ${y + bounce - jumpY}) scale(${scale * facing}, ${scale})`}
    >
      {/* Ground shadow */}
      <ellipse
        cx={0}
        cy={106 - bounce + jumpY * 0.85}
        rx={Math.max(28, 68 - jumpY * 0.25)}
        ry={14}
        fill="rgba(22, 85, 45, 0.24)"
      />

      {/* Fluffy cream-tipped tail */}
      <g transform={`translate(-52, 48) rotate(${tailSwish})`}>
        <path
          d="M 0 0 Q -56 -24 -76 -62 Q -34 -68 -10 -34 Q 4 -14 0 0 Z"
          fill="#F97316"
        />
        <path
          d="M -52 -32 Q -68 -48 -76 -62 Q -48 -66 -32 -48 Z"
          fill="#FFF7ED"
        />
      </g>

      {/* Feet */}
      <ellipse cx={-26} cy={90} rx={20} ry={14} fill="#EA580C" />
      <ellipse cx={26} cy={90} rx={20} ry={14} fill="#EA580C" />

      {/* Torso */}
      <ellipse cx={0} cy={44} rx={58} ry={52} fill="#F97316" />
      <ellipse cx={0} cy={50} rx={36} ry={34} fill="#FFF7ED" />

      {/* Left arm */}
      <g transform={`translate(-48, 28) rotate(${12 + Math.sin(frame * 0.18) * 8})`}>
        <ellipse cx={-12} cy={18} rx={15} ry={24} fill="#EA580C" />
      </g>

      {/* Right arm (waves!) */}
      <g transform={`translate(48, 28) rotate(${armWave})`}>
        <ellipse cx={12} cy={16} rx={15} ry={26} fill="#EA580C" />
      </g>

      {/* Ears */}
      <g transform="translate(-44, -56) rotate(-14)">
        <path d="M -22 22 L 0 -36 L 26 18 Z" fill="#F97316" />
        <path d="M -10 16 L 0 -20 L 14 14 Z" fill="#FFEDD5" />
      </g>
      <g transform="translate(44, -56) rotate(14)">
        <path d="M -26 18 L 0 -36 L 22 22 Z" fill="#F97316" />
        <path d="M -14 14 L 0 -20 L 10 16 Z" fill="#FFEDD5" />
      </g>

      {/* Fox Head */}
      <ellipse cx={0} cy={-22} rx={68} ry={56} fill="#F97316" />
      {/* Cream cheeks/muzzle */}
      <path
        d="M -62 -8 Q -32 -12 0 10 Q 32 -12 62 -8 Q 52 34 0 36 Q -52 34 -62 -8 Z"
        fill="#FFF7ED"
      />

      {/* Eyes */}
      {blink ? (
        <>
          <path d="M -32 -22 Q -22 -12 -12 -22" stroke="#2B213A" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M 12 -22 Q 22 -12 32 -22" stroke="#2B213A" strokeWidth={5} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={-22} cy={-22} r={9.5} fill="#2B213A" />
          <circle cx={-18} cy={-26} r={3.8} fill="#FFFFFF" />
          <circle cx={22} cy={-22} r={9.5} fill="#2B213A" />
          <circle cx={26} cy={-26} r={3.8} fill="#FFFFFF" />
        </>
      )}

      {/* Rosy cheeks */}
      <ellipse cx={-40} cy={-2} rx={11} ry={7} fill="#FB923C" opacity={0.55} />
      <ellipse cx={40} cy={-2} rx={11} ry={7} fill="#FB923C" opacity={0.55} />

      {/* Cute dark nose & smile */}
      <ellipse cx={0} cy={-4} rx={9} ry={6.5} fill="#2B213A" />
      <path
        d="M -14 10 Q -7 19 0 12 Q 7 19 14 10"
        fill="none"
        stroke="#2B213A"
        strokeWidth={4}
        strokeLinecap="round"
      />
    </g>
  );
};

/**
 * Sunny — Smiling Yellow Sunbeam Chick / Star Sprite
 */
export const SunnyCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const bounce = Math.sin(frame * 0.22 + 1.8) * 7;
  const haloRotate = frame * 0.8;
  const wingFlap = wave
    ? -50 + Math.sin(frame * 0.48) * 28
    : Math.sin(frame * 0.24) * 14;
  const blink = isBlinking(frame, 68);

  return (
    <g
      transform={`translate(${x}, ${y + bounce - jumpY}) scale(${scale * facing}, ${scale})`}
    >
      {/* Ground shadow */}
      <ellipse
        cx={0}
        cy={112 - bounce + jumpY * 0.85}
        rx={Math.max(26, 60 - jumpY * 0.25)}
        ry={14}
        fill="rgba(22, 85, 45, 0.22)"
      />

      {/* Rotating golden sunbeam halo behind Sunny */}
      <g transform={`translate(0, 6) rotate(${haloRotate})`} opacity={0.75}>
        {Array.from({ length: 10 }).map((_, i) => (
          <path
            key={i}
            d="M 0 -108 L 14 -78 L -14 -78 Z"
            fill="#FEF08A"
            transform={`rotate(${i * 36})`}
          />
        ))}
      </g>

      {/* Feet */}
      <g stroke="#EA580C" strokeWidth={8} strokeLinecap="round">
        <line x1={-20} y1={72} x2={-20} y2={102} />
        <line x1={-20} y1={102} x2={-34} y2={106} />
        <line x1={-20} y1={102} x2={-8} y2={106} />
        <line x1={20} y1={72} x2={20} y2={102} />
        <line x1={20} y1={102} x2={8} y2={106} />
        <line x1={20} y1={102} x2={34} y2={106} />
      </g>

      {/* Left fluttering wing */}
      <g transform={`translate(-60, 8) rotate(${-wingFlap})`}>
        <ellipse cx={-16} cy={8} rx={22} ry={16} fill="#F59E0B" />
      </g>
      {/* Right fluttering wing */}
      <g transform={`translate(60, 8) rotate(${wingFlap})`}>
        <ellipse cx={16} cy={8} rx={22} ry={16} fill="#F59E0B" />
      </g>

      {/* Plump sunny body */}
      <circle cx={0} cy={8} r={70} fill="#FACC15" />
      <ellipse cx={0} cy={28} rx={46} ry={40} fill="#FEF9C3" />

      {/* Sunny crown feather tuft */}
      <g transform="translate(0, -60)">
        <ellipse cx={-12} cy={-4} rx={8} ry={18} fill="#FACC15" transform="rotate(-24 -12 -4)" />
        <ellipse cx={0} cy={-12} rx={9} ry={22} fill="#FDE047" />
        <ellipse cx={12} cy={-4} rx={8} ry={18} fill="#FACC15" transform="rotate(24 12 -4)" />
      </g>

      {/* Eyes */}
      {blink ? (
        <>
          <path d="M -30 -12 Q -20 -2 -10 -12" stroke="#2B213A" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M 10 -12 Q 20 -2 30 -12" stroke="#2B213A" strokeWidth={5} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={-20} cy={-12} r={9.5} fill="#2B213A" />
          <circle cx={-16} cy={-16} r={3.8} fill="#FFFFFF" />
          <circle cx={20} cy={-12} r={9.5} fill="#2B213A" />
          <circle cx={24} cy={-16} r={3.8} fill="#FFFFFF" />
        </>
      )}

      {/* Rosy cheeks */}
      <ellipse cx={-38} cy={6} rx={11} ry={7} fill="#FB923C" opacity={0.55} />
      <ellipse cx={38} cy={6} rx={11} ry={7} fill="#FB923C" opacity={0.55} />

      {/* Tiny happy orange beak */}
      <path d="M -11 2 L 11 2 L 0 18 Z" fill="#F97316" stroke="#C2410C" strokeWidth={2} strokeLinejoin="round" />
    </g>
  );
};

/**
 * Fern — Friendly Green Frog
 */
export const FernCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const bounce = Math.sin(frame * 0.21 + 2.4) * 6;
  const armWave = wave ? -115 + Math.sin(frame * 0.46) * 28 : -10 + Math.sin(frame * 0.16) * 8;
  const blink = isBlinking(frame, 22);

  return (
    <g transform={`translate(${x}, ${y + bounce - jumpY}) scale(${scale * facing}, ${scale})`}>
      <ellipse cx={0} cy={106 - bounce + jumpY * 0.85} rx={Math.max(26, 66 - jumpY * 0.25)} ry={14} fill="rgba(22, 85, 45, 0.24)" />
      {/* Back legs */}
      <ellipse cx={-52} cy={78} rx={26} ry={18} fill="#16A34A" transform="rotate(-15 -52 78)" />
      <ellipse cx={52} cy={78} rx={26} ry={18} fill="#16A34A" transform="rotate(15 52 78)" />
      {/* Feet */}
      <ellipse cx={-66} cy={94} rx={18} ry={9} fill="#22C55E" />
      <ellipse cx={66} cy={94} rx={18} ry={9} fill="#22C55E" />
      {/* Left arm */}
      <g transform={`translate(-52, 34) rotate(${14 + Math.sin(frame * 0.17) * 8})`}>
        <ellipse cx={-12} cy={16} rx={12} ry={22} fill="#16A34A" />
      </g>
      {/* Right waving arm */}
      <g transform={`translate(52, 34) rotate(${armWave})`}>
        <ellipse cx={12} cy={16} rx={12} ry={24} fill="#16A34A" />
      </g>
      {/* Plump body */}
      <ellipse cx={0} cy={46} rx={62} ry={48} fill="#22C55E" />
      <ellipse cx={0} cy={56} rx={42} ry={32} fill="#DCFCE7" />
      {/* Frog head */}
      <ellipse cx={0} cy={-14} rx={68} ry={46} fill="#22C55E" />
      {/* Eye bumps */}
      <circle cx={-34} cy={-50} r={24} fill="#22C55E" />
      <circle cx={34} cy={-50} r={24} fill="#22C55E" />
      <circle cx={-34} cy={-50} r={16} fill="#FFFFFF" />
      <circle cx={34} cy={-50} r={16} fill="#FFFFFF" />
      {blink ? (
        <>
          <path d="M -43 -50 Q -34 -42 -25 -50" stroke="#2B213A" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M 25 -50 Q 34 -42 43 -50" stroke="#2B213A" strokeWidth={5} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={-34} cy={-50} r={9} fill="#2B213A" />
          <circle cx={-30} cy={-54} r={3.5} fill="#FFFFFF" />
          <circle cx={34} cy={-50} r={9} fill="#2B213A" />
          <circle cx={38} cy={-54} r={3.5} fill="#FFFFFF" />
        </>
      )}
      {/* Rosy cheeks & wide smile */}
      <ellipse cx={-42} cy={-6} rx={11} ry={7} fill="#FB7185" opacity={0.48} />
      <ellipse cx={42} cy={-6} rx={11} ry={7} fill="#FB7185" opacity={0.48} />
      <path d="M -28 -2 Q 0 22 28 -2" stroke="#14532D" strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};

/**
 * Skye — Cheerful Blue Baby Whale sprite
 */
export const SkyeCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const floatY = Math.sin(frame * 0.16 + 0.8) * 9;
  const tailWag = Math.sin(frame * 0.22) * 14;
  const flipperWave = wave ? -45 + Math.sin(frame * 0.44) * 26 : Math.sin(frame * 0.18) * 10;
  const blink = isBlinking(frame, 55);

  return (
    <g transform={`translate(${x}, ${y + floatY - jumpY}) scale(${scale * facing}, ${scale})`}>
      <ellipse cx={0} cy={104 - floatY + jumpY * 0.85} rx={Math.max(28, 66 - jumpY * 0.25)} ry={13} fill="rgba(22, 85, 45, 0.2)" />
      {/* Cute water-droplet spout puff */}
      <g transform={`translate(-8, -74) scale(${0.92 + Math.sin(frame * 0.25) * 0.1})`}>
        <path d="M 0 0 Q -20 -34 -32 -18 Q -18 -8 0 0 Z" fill="#BAE6FD" />
        <path d="M 0 0 Q 20 -34 32 -18 Q 18 -8 0 0 Z" fill="#BAE6FD" />
        <circle cx={-12} cy={-30} r={5} fill="#E0F2FE" />
        <circle cx={12} cy={-32} r={5} fill="#E0F2FE" />
      </g>
      {/* Tail fluke */}
      <g transform={`translate(-66, 26) rotate(${tailWag})`}>
        <path d="M 0 0 L -42 -26 Q -52 0 -18 10 Q -52 24 -40 44 L 0 18 Z" fill="#2563EB" />
      </g>
      {/* Whale body */}
      <path d="M -72 28 C -72 -44, -22 -74, 24 -68 C 72 -62, 86 -12, 82 28 C 78 68, 42 82, 0 82 C -46 82, -72 64, -72 28 Z" fill="#3B82F6" />
      {/* Soft cream belly */}
      <path d="M -52 38 C -30 78, 56 78, 76 34 C 42 46, -12 48, -52 38 Z" fill="#DBEAFE" />
      {/* Waving side flipper */}
      <g transform={`translate(22, 34) rotate(${flipperWave})`}>
        <ellipse cx={16} cy={14} rx={22} ry={12} fill="#1D4ED8" transform="rotate(24 16 14)" />
      </g>
      {/* Eyes */}
      {blink ? (
        <>
          <path d="M 8 -14 Q 18 -4 28 -14" stroke="#1E3A8A" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M 42 -14 Q 52 -4 62 -14" stroke="#1E3A8A" strokeWidth={5} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={18} cy={-14} r={9} fill="#1E293B" />
          <circle cx={21} cy={-18} r={3.6} fill="#FFFFFF" />
          <circle cx={52} cy={-14} r={9} fill="#1E293B" />
          <circle cx={55} cy={-18} r={3.6} fill="#FFFFFF" />
        </>
      )}
      <ellipse cx={6} cy={4} rx={10} ry={6.5} fill="#93C5FD" opacity={0.8} />
      <ellipse cx={64} cy={4} rx={10} ry={6.5} fill="#93C5FD" opacity={0.8} />
      <path d="M 22 14 Q 40 30 56 14" stroke="#1E293B" strokeWidth={4.5} fill="none" strokeLinecap="round" />
    </g>
  );
};

/**
 * Indy — Twinkly Indigo Owl
 */
export const IndyCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const bounce = Math.sin(frame * 0.2 + 3.2) * 5;
  const wingWave = wave ? -55 + Math.sin(frame * 0.42) * 26 : Math.sin(frame * 0.14) * 8;
  const blink = isBlinking(frame, 80);

  return (
    <g transform={`translate(${x}, ${y + bounce - jumpY}) scale(${scale * facing}, ${scale})`}>
      <ellipse cx={0} cy={106 - bounce + jumpY * 0.85} rx={Math.max(26, 62 - jumpY * 0.25)} ry={14} fill="rgba(22, 85, 45, 0.24)" />
      {/* Feet */}
      <g stroke="#F59E0B" strokeWidth={8} strokeLinecap="round">
        <line x1={-20} y1={74} x2={-20} y2={98} />
        <line x1={20} y1={74} x2={20} y2={98} />
      </g>
      {/* Left wing */}
      <g transform={`translate(-56, 6) rotate(${-10 + Math.sin(frame * 0.15) * 6})`}>
        <ellipse cx={-16} cy={22} rx={20} ry={38} fill="#3730A3" />
      </g>
      {/* Ear tufts */}
      <path d="M -52 -42 L -62 -82 L -20 -58 Z" fill="#4338CA" />
      <path d="M 52 -42 L 62 -82 L 20 -58 Z" fill="#4338CA" />
      {/* Golden mini-star tuft */}
      <path d="M 0 -86 L 5 -74 L 18 -72 L 8 -64 L 11 -52 L 0 -58 L -11 -52 L -8 -64 L -18 -72 L -5 -74 Z" fill="#FDE047" />
      {/* Body */}
      <ellipse cx={0} cy={10} rx={68} ry={76} fill="#4F46E5" />
      {/* Periwinkle belly */}
      <ellipse cx={0} cy={32} rx={44} ry={44} fill="#E0E7FF" />
      {/* Belly feather scallops */}
      <path d="M -22 28 Q -12 38 -2 28 Q 8 38 18 28" stroke="#A5B4FC" strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <path d="M -16 48 Q -6 58 4 48 Q 14 58 24 48" stroke="#A5B4FC" strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {/* Large owl eye discs */}
      <circle cx={-24} cy={-20} r={22} fill="#FFFFFF" />
      <circle cx={24} cy={-20} r={22} fill="#FFFFFF" />
      {blink ? (
        <>
          <path d="M -34 -20 Q -24 -10 -14 -20" stroke="#312E81" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M 14 -20 Q 24 -10 34 -20" stroke="#312E81" strokeWidth={5} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={-24} cy={-20} r={10} fill="#1E1B4B" />
          <circle cx={-20} cy={-24} r={4} fill="#FFFFFF" />
          <circle cx={24} cy={-20} r={10} fill="#1E1B4B" />
          <circle cx={28} cy={-24} r={4} fill="#FFFFFF" />
        </>
      )}
      <path d="M -10 -6 L 10 -6 L 0 12 Z" fill="#F59E0B" stroke="#B45309" strokeWidth={2} strokeLinejoin="round" />
      <ellipse cx={-42} cy={0} rx={9} ry={6} fill="#C4B5FD" opacity={0.65} />
      <ellipse cx={42} cy={0} rx={9} ry={6} fill="#C4B5FD" opacity={0.65} />
      {/* Right waving wing */}
      <g transform={`translate(56, 8) rotate(${wingWave})`}>
        <ellipse cx={16} cy={18} rx={20} ry={38} fill="#3730A3" />
        <ellipse cx={16} cy={10} rx={10} ry={18} fill="#A5B4FC" opacity={0.5} />
      </g>
    </g>
  );
};

/**
 * Vivi — Playful Violet Butterfly Sprite
 */
export const ViviCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const hover = Math.sin(frame * 0.2 + 1.1) * 10;
  const wingBeat = 0.85 + Math.sin(frame * 0.42) * 0.16;
  const armWave = wave ? -45 + Math.sin(frame * 0.48) * 26 : Math.sin(frame * 0.2) * 10;
  const blink = isBlinking(frame, 36);

  return (
    <g transform={`translate(${x}, ${y + hover - jumpY}) scale(${scale * facing}, ${scale})`}>
      <ellipse cx={0} cy={106 - hover + jumpY * 0.85} rx={Math.max(24, 54 - jumpY * 0.25)} ry={12} fill="rgba(22, 85, 45, 0.2)" />
      {/* Shimmering butterfly wings */}
      <g transform={`translate(0, 12) scale(${wingBeat}, 1)`}>
        <path d="M -8 -6 C -88 -82, -124 -8, -68 30 C -110 56, -78 104, -10 46 Z" fill="#A855F7" stroke="#6B21A8" strokeWidth={4} />
        <circle cx={-60} cy={-16} r={14} fill="#E9D5FF" opacity={0.85} />
        <circle cx={-56} cy={46} r={10} fill="#F3E8FF" opacity={0.8} />
        <path d="M 8 -6 C 88 -82, 124 -8, 68 30 C 110 56, 78 104, 10 46 Z" fill="#A855F7" stroke="#6B21A8" strokeWidth={4} />
        <circle cx={60} cy={-16} r={14} fill="#E9D5FF" opacity={0.85} />
        <circle cx={56} cy={46} r={10} fill="#F3E8FF" opacity={0.8} />
      </g>
      {/* Curly antennae */}
      <path d="M -16 -52 Q -36 -96 -52 -78" stroke="#6B21A8" strokeWidth={5} fill="none" strokeLinecap="round" />
      <circle cx={-52} cy={-78} r={7} fill="#FDE047" />
      <path d="M 16 -52 Q 36 -96 52 -78" stroke="#6B21A8" strokeWidth={5} fill="none" strokeLinecap="round" />
      <circle cx={52} cy={-78} r={7} fill="#FDE047" />
      {/* Sprite body */}
      <ellipse cx={0} cy={38} rx={36} ry={46} fill="#9333EA" />
      <ellipse cx={0} cy={44} rx={22} ry={30} fill="#F3E8FF" />
      {/* Waving hand */}
      <g transform={`translate(34, 24) rotate(${armWave})`}>
        <ellipse cx={12} cy={12} rx={11} ry={18} fill="#7E22CE" />
      </g>
      {/* Head */}
      <circle cx={0} cy={-16} r={46} fill="#A855F7" />
      {blink ? (
        <>
          <path d="M -24 -18 Q -15 -9 -6 -18" stroke="#2B213A" strokeWidth={4.5} fill="none" strokeLinecap="round" />
          <path d="M 6 -18 Q 15 -9 24 -18" stroke="#2B213A" strokeWidth={4.5} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={-15} cy={-18} r={8.5} fill="#2B213A" />
          <circle cx={-12} cy={-21.5} r={3.2} fill="#FFFFFF" />
          <circle cx={15} cy={-18} r={8.5} fill="#2B213A" />
          <circle cx={18} cy={-21.5} r={3.2} fill="#FFFFFF" />
        </>
      )}
      <ellipse cx={-28} cy={-2} rx={9} ry={5.5} fill="#F9A8D4" opacity={0.7} />
      <ellipse cx={28} cy={-2} rx={9} ry={5.5} fill="#F9A8D4" opacity={0.7} />
      <path d="M -12 2 Q 0 15 12 2" stroke="#2B213A" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
};
