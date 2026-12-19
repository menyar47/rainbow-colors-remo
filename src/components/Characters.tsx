import React from "react";
import { clayBoil, squashFromJump, stepFrame } from "../utils/stopMotion";

interface CharacterBaseProps {
  x: number;
  y: number;
  scale?: number;
  frame: number;
  wave?: boolean;
  jumpY?: number;
  facing?: 1 | -1;
}

const isClayBlink = (sf: number, offset = 0) => {
  const cycle = (sf + offset) % 108;
  return cycle >= 96 && cycle <= 105;
};

/** Pressed-in dark clay button eyes with glossy pinprick reflection */
const ButtonEyes: React.FC<{ lx: number; rx: number; y: number; r?: number; blink: boolean }> = ({
  lx,
  rx,
  y,
  r = 9.5,
  blink,
}) =>
  blink ? (
    <g stroke="#241914" strokeWidth={5} fill="none" strokeLinecap="round">
      <path d={`M ${lx - 9} ${y} Q ${lx} ${y + 6} ${lx + 9} ${y}`} />
      <path d={`M ${rx - 9} ${y} Q ${rx} ${y + 6} ${rx + 9} ${y}`} />
    </g>
  ) : (
    <g>
      <circle cx={lx} cy={y} r={r} fill="url(#clayEye)" />
      <circle cx={lx - r * 0.3} cy={y - r * 0.32} r={r * 0.32} fill="#FFFFFF" opacity={0.92} />
      <circle cx={rx} cy={y} r={r} fill="url(#clayEye)" />
      <circle cx={rx - r * 0.3} cy={y - r * 0.32} r={r * 0.32} fill="#FFFFFF" opacity={0.92} />
    </g>
  );

/** Soft sculpted clay specular highlight sheen */
const Sheen: React.FC<{ cx: number; cy: number; rx: number; ry: number; rot?: number; op?: number }> = ({
  cx,
  cy,
  rx,
  ry,
  rot = -25,
  op = 0.42,
}) => (
  <ellipse
    cx={cx}
    cy={cy}
    rx={rx}
    ry={ry}
    fill="#FFFFFF"
    opacity={op}
    transform={`rotate(${rot} ${cx} ${cy})`}
  />
);

const ContactShadow: React.FC<{ bounce: number; jumpY: number; rx?: number }> = ({
  bounce,
  jumpY,
  rx = 66,
}) => (
  <ellipse
    cx={4}
    cy={108 - bounce + jumpY * 0.85}
    rx={Math.max(28, rx - jumpY * 0.25)}
    ry={15}
    fill="rgba(26, 38, 16, 0.34)"
  />
);

const wrapClayTransform = (
  x: number,
  y: number,
  scale: number,
  facing: 1 | -1,
  frame: number,
  seed: number,
  jumpY: number,
  bounceFreq = 0.2
) => {
  const sf = stepFrame(frame, 3);
  const boil = clayBoil(sf, seed, 3, 1.0);
  const sq = squashFromJump(jumpY, 36);
  const bounce = Math.sin(sf * bounceFreq + seed * 0.5) * 6;
  return {
    sf,
    bounce,
    transform: `translate(${x + boil.dx}, ${y + bounce - jumpY + boil.dy}) rotate(${boil.rot}) scale(${
      scale * facing * boil.sx * sq.sx
    }, ${scale * boil.sy * sq.sy})`,
  };
};

/** 1. Ruby — Chunky Plasticine Red Robin */
export const RubyCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const { sf, bounce, transform } = wrapClayTransform(x, y, scale, facing, frame, 1, jumpY, 0.22);
  const wingFlap = wave ? -46 + Math.sin(sf * 0.45) * 28 : Math.sin(sf * 0.16) * 8;
  const tailWag = Math.sin(sf * 0.18) * 10;
  const blink = isClayBlink(sf, 12);

  return (
    <g transform={transform} filter="url(#clayShadow)">
      <ContactShadow bounce={bounce} jumpY={jumpY} rx={64} />

      {/* Plump clay feet */}
      <ellipse cx={-24} cy={94} rx={20} ry={12} fill="url(#clayYellowDark)" />
      <ellipse cx={24} cy={94} rx={20} ry={12} fill="url(#clayYellowDark)" />

      {/* Tail feathers */}
      <g transform={`translate(-62, 20) rotate(${tailWag})`}>
        <ellipse cx={-22} cy={-8} rx={30} ry={14} fill="url(#clayRedDark)" transform="rotate(-16)" />
        <ellipse cx={-24} cy={6} rx={26} ry={12} fill="url(#clayRed)" transform="rotate(8)" />
      </g>

      {/* Left clay wing */}
      <g transform={`translate(-56, 6) rotate(${-10 + Math.sin(sf * 0.16) * 8})`}>
        <ellipse cx={-16} cy={16} rx={24} ry={34} fill="url(#clayRedDark)" />
      </g>

      {/* Plump round robin body */}
      <ellipse cx={0} cy={12} rx={72} ry={76} fill="url(#clayRed)" />
      <ellipse cx={4} cy={30} rx={48} ry={46} fill="url(#clayCream)" />
      <Sheen cx={-28} cy={-38} rx={22} ry={12} op={0.36} />

      {/* Pinched clay berry tuft */}
      <g transform="translate(0, -62)">
        <circle cx={-10} cy={-2} r={14} fill="url(#clayGreen)" />
        <circle cx={10} cy={-4} r={14} fill="url(#clayGreenDark)" />
        <circle cx={0} cy={-12} r={11} fill="url(#clayRed)" />
        <Sheen cx={-3} cy={-16} rx={4} ry={2.5} op={0.55} />
      </g>

      <ButtonEyes lx={-18} rx={24} y={-16} blink={blink} />
      <ellipse cx={-36} cy={2} rx={13} ry={9} fill="url(#clayBlush)" opacity={0.85} />
      <ellipse cx={42} cy={2} rx={13} ry={9} fill="url(#clayBlush)" opacity={0.85} />

      {/* Pinched clay golden beak */}
      <path d="M -6 -6 Q 26 2 -6 14 Q -10 4 -6 -6 Z" fill="url(#clayYellow)" />

      {/* Waving wing */}
      <g transform={`translate(56, 6) rotate(${wingFlap})`}>
        <ellipse cx={18} cy={16} rx={24} ry={36} fill="url(#clayRed)" />
        <Sheen cx={12} cy={0} rx={8} ry={14} op={0.32} />
      </g>
    </g>
  );
};

/** 2. Pip — Chunky Plasticine Orange Fox */
export const PipCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const { sf, bounce, transform } = wrapClayTransform(x, y, scale, facing, frame, 2, jumpY, 0.21);
  const tailSwish = Math.sin(sf * 0.22) * 14;
  const armWave = wave ? -112 + Math.sin(sf * 0.45) * 26 : -12 + Math.sin(sf * 0.16) * 8;
  const blink = isClayBlink(sf, 44);

  return (
    <g transform={transform} filter="url(#clayShadow)">
      <ContactShadow bounce={bounce} jumpY={jumpY} rx={70} />

      {/* Thick clay tail */}
      <g transform={`translate(-52, 48) rotate(${tailSwish})`}>
        <path d="M 0 0 Q -54 -22 -74 -62 Q -32 -66 -8 -32 Q 6 -12 0 0 Z" fill="url(#clayOrange)" />
        <path d="M -50 -30 Q -66 -46 -74 -62 Q -46 -64 -32 -46 Z" fill="url(#clayCream)" />
      </g>

      <ellipse cx={-26} cy={90} rx={22} ry={14} fill="url(#clayOrangeDark)" />
      <ellipse cx={26} cy={90} rx={22} ry={14} fill="url(#clayOrangeDark)" />

      <ellipse cx={0} cy={46} rx={58} ry={52} fill="url(#clayOrange)" />
      <ellipse cx={0} cy={52} rx={36} ry={32} fill="url(#clayCream)" />

      <g transform={`translate(-48, 30) rotate(${12 + Math.sin(sf * 0.18) * 8})`}>
        <ellipse cx={-12} cy={18} rx={16} ry={24} fill="url(#clayOrangeDark)" />
      </g>
      <g transform={`translate(48, 30) rotate(${armWave})`}>
        <ellipse cx={12} cy={16} rx={16} ry={26} fill="url(#clayOrangeDark)" />
      </g>

      {/* Rounded pinched ears */}
      <g transform="translate(-44, -56) rotate(-14)">
        <path d="M -22 24 Q 0 -46 26 20 Z" fill="url(#clayOrange)" />
        <path d="M -10 16 Q 0 -22 14 14 Z" fill="url(#clayCream)" />
      </g>
      <g transform="translate(44, -56) rotate(14)">
        <path d="M -26 20 Q 0 -46 22 24 Z" fill="url(#clayOrange)" />
        <path d="M -14 14 Q 0 -22 10 16 Z" fill="url(#clayCream)" />
      </g>

      {/* Plump clay head */}
      <ellipse cx={0} cy={-22} rx={68} ry={56} fill="url(#clayOrange)" />
      <path d="M -62 -6 Q -30 -10 0 10 Q 30 -10 62 -6 Q 52 34 0 36 Q -52 34 -62 -6 Z" fill="url(#clayCream)" />
      <Sheen cx={-26} cy={-54} rx={20} ry={10} op={0.34} />

      <ButtonEyes lx={-22} rx={22} y={-22} blink={blink} />
      <ellipse cx={-42} cy={-2} rx={12} ry={8} fill="url(#clayBlush)" opacity={0.82} />
      <ellipse cx={42} cy={-2} rx={12} ry={8} fill="url(#clayBlush)" opacity={0.82} />

      {/* Glossy clay button nose */}
      <ellipse cx={0} cy={-4} rx={10} ry={7} fill="url(#clayEye)" />
      <ellipse cx={-3} cy={-6} rx={3} ry={1.8} fill="#FFFFFF" opacity={0.85} />
      <path d="M -12 10 Q -6 18 0 11 Q 6 18 12 10" stroke="#30231C" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** 3. Sunny — Chunky Plasticine Yellow Chick */
export const SunnyCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const { sf, bounce, transform } = wrapClayTransform(x, y, scale, facing, frame, 3, jumpY, 0.22);
  const haloRotate = Math.floor(sf / 6) * 6;
  const wingFlap = wave ? -48 + Math.sin(sf * 0.46) * 28 : Math.sin(sf * 0.22) * 12;
  const blink = isClayBlink(sf, 68);

  return (
    <g transform={transform} filter="url(#clayShadow)">
      <ContactShadow bounce={bounce} jumpY={jumpY} rx={62} />

      {/* Ticking clay ray halo */}
      <g transform={`translate(0, 6) rotate(${haloRotate})`} opacity={0.88}>
        {Array.from({ length: 10 }).map((_, i) => (
          <path
            key={i}
            d="M -11 -74 Q 0 -114 11 -74 Z"
            fill="url(#clayYellow)"
            transform={`rotate(${i * 36})`}
          />
        ))}
      </g>

      <ellipse cx={-20} cy={96} rx={18} ry={11} fill="url(#clayOrange)" />
      <ellipse cx={20} cy={96} rx={18} ry={11} fill="url(#clayOrange)" />

      <g transform={`translate(-60, 8) rotate(${-wingFlap})`}>
        <ellipse cx={-16} cy={8} rx={24} ry={16} fill="url(#clayYellowDark)" />
      </g>
      <g transform={`translate(60, 8) rotate(${wingFlap})`}>
        <ellipse cx={16} cy={8} rx={24} ry={16} fill="url(#clayYellowDark)" />
      </g>

      <circle cx={0} cy={8} r={70} fill="url(#clayYellow)" />
      <ellipse cx={0} cy={28} rx={46} ry={40} fill="url(#clayCream)" />
      <Sheen cx={-24} cy={-38} rx={22} ry={11} op={0.44} />

      {/* Pinched clay feather tuft */}
      <g transform="translate(0, -60)">
        <ellipse cx={-14} cy={-2} rx={10} ry={18} fill="url(#clayYellow)" transform="rotate(-24 -14 -2)" />
        <ellipse cx={0} cy={-12} rx={11} ry={22} fill="url(#clayYellow)" />
        <ellipse cx={14} cy={-2} rx={10} ry={18} fill="url(#clayYellowDark)" transform="rotate(24 14 -2)" />
      </g>

      <ButtonEyes lx={-20} rx={20} y={-12} blink={blink} />
      <ellipse cx={-38} cy={6} rx={13} ry={8.5} fill="url(#clayBlush)" opacity={0.85} />
      <ellipse cx={38} cy={6} rx={13} ry={8.5} fill="url(#clayBlush)" opacity={0.85} />
      <path d="M -12 2 Q 0 22 12 2 Q 0 -2 -12 2 Z" fill="url(#clayOrange)" />
    </g>
  );
};

/** 4. Fern — Chunky Plasticine Green Frog */
export const FernCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const { sf, bounce, transform } = wrapClayTransform(x, y, scale, facing, frame, 4, jumpY, 0.21);
  const armWave = wave ? -114 + Math.sin(sf * 0.44) * 28 : -10 + Math.sin(sf * 0.16) * 8;
  const blink = isClayBlink(sf, 24);

  return (
    <g transform={transform} filter="url(#clayShadow)">
      <ContactShadow bounce={bounce} jumpY={jumpY} rx={68} />

      <ellipse cx={-52} cy={78} rx={28} ry={19} fill="url(#clayGreenDark)" transform="rotate(-14 -52 78)" />
      <ellipse cx={52} cy={78} rx={28} ry={19} fill="url(#clayGreenDark)" transform="rotate(14 52 78)" />
      <ellipse cx={-66} cy={94} rx={20} ry={10} fill="url(#clayGreen)" />
      <ellipse cx={66} cy={94} rx={20} ry={10} fill="url(#clayGreen)" />

      <g transform={`translate(-52, 34) rotate(${14 + Math.sin(sf * 0.17) * 8})`}>
        <ellipse cx={-12} cy={16} rx={14} ry={24} fill="url(#clayGreenDark)" />
      </g>
      <g transform={`translate(52, 34) rotate(${armWave})`}>
        <ellipse cx={12} cy={16} rx={14} ry={26} fill="url(#clayGreenDark)" />
      </g>

      <ellipse cx={0} cy={46} rx={62} ry={48} fill="url(#clayGreen)" />
      <ellipse cx={0} cy={56} rx={42} ry={32} fill="url(#clayCream)" />

      <ellipse cx={0} cy={-14} rx={68} ry={46} fill="url(#clayGreen)" />
      <circle cx={-34} cy={-50} r={24} fill="url(#clayGreen)" />
      <circle cx={34} cy={-50} r={24} fill="url(#clayGreen)" />
      <circle cx={-34} cy={-50} r={16} fill="url(#clayCream)" />
      <circle cx={34} cy={-50} r={16} fill="url(#clayCream)" />
      <Sheen cx={-12} cy={-40} rx={18} ry={8} op={0.34} />

      <ButtonEyes lx={-34} rx={34} y={-50} r={9} blink={blink} />
      <ellipse cx={-42} cy={-4} rx={13} ry={8.5} fill="url(#clayBlush)" opacity={0.82} />
      <ellipse cx={42} cy={-4} rx={13} ry={8.5} fill="url(#clayBlush)" opacity={0.82} />
      <path d="M -26 0 Q 0 22 26 0" stroke="#18471D" strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** 5. Skye — Chunky Plasticine Blue Whale */
export const SkyeCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const { sf, bounce, transform } = wrapClayTransform(x, y, scale, facing, frame, 5, jumpY, 0.18);
  const tailWag = Math.sin(sf * 0.22) * 14;
  const flipperWave = wave ? -44 + Math.sin(sf * 0.42) * 26 : Math.sin(sf * 0.18) * 10;
  const blink = isClayBlink(sf, 54);

  return (
    <g transform={transform} filter="url(#clayShadow)">
      <ContactShadow bounce={bounce} jumpY={jumpY} rx={68} />

      {/* Sculpted clay water-puff droplets */}
      <g transform={`translate(-8, -76) scale(${0.92 + Math.sin(sf * 0.25) * 0.1})`}>
        <circle cx={-18} cy={-16} r={14} fill="url(#clayCream)" />
        <circle cx={18} cy={-18} r={14} fill="url(#clayCream)" />
        <circle cx={0} cy={-26} r={10} fill="url(#clayBlueLight)" />
      </g>

      <g transform={`translate(-66, 26) rotate(${tailWag})`}>
        <path d="M 0 0 L -42 -26 Q -52 0 -18 10 Q -52 24 -40 44 L 0 18 Z" fill="url(#clayBlueDark)" />
      </g>

      <path d="M -72 28 C -72 -44, -22 -74, 24 -68 C 72 -62, 86 -12, 82 28 C 78 68, 42 82, 0 82 C -46 82, -72 64, -72 28 Z" fill="url(#clayBlue)" />
      <path d="M -52 38 C -30 78, 56 78, 76 34 C 42 46, -12 48, -52 38 Z" fill="url(#clayCream)" />
      <Sheen cx={-14} cy={-44} rx={24} ry={11} op={0.4} />

      <g transform={`translate(22, 34) rotate(${flipperWave})`}>
        <ellipse cx={16} cy={14} rx={24} ry={14} fill="url(#clayBlueDark)" transform="rotate(24 16 14)" />
      </g>

      <ButtonEyes lx={18} rx={52} y={-14} r={9} blink={blink} />
      <ellipse cx={6} cy={6} rx={12} ry={8} fill="url(#clayBlush)" opacity={0.8} />
      <ellipse cx={64} cy={6} rx={12} ry={8} fill="url(#clayBlush)" opacity={0.8} />
      <path d="M 22 14 Q 40 30 56 14" stroke="#132645" strokeWidth={4.5} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** 6. Indy — Chunky Plasticine Indigo Owl */
export const IndyCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const { sf, bounce, transform } = wrapClayTransform(x, y, scale, facing, frame, 6, jumpY, 0.2);
  const wingWave = wave ? -54 + Math.sin(sf * 0.42) * 26 : Math.sin(sf * 0.14) * 8;
  const blink = isClayBlink(sf, 80);

  return (
    <g transform={transform} filter="url(#clayShadow)">
      <ContactShadow bounce={bounce} jumpY={jumpY} rx={64} />

      <ellipse cx={-20} cy={94} rx={18} ry={11} fill="url(#clayOrange)" />
      <ellipse cx={20} cy={94} rx={18} ry={11} fill="url(#clayOrange)" />

      <g transform={`translate(-56, 6) rotate(${-10 + Math.sin(sf * 0.15) * 6})`}>
        <ellipse cx={-16} cy={22} rx={22} ry={38} fill="url(#clayIndigoDark)" />
      </g>

      <path d="M -52 -42 Q -62 -86 -18 -56 Z" fill="url(#clayIndigo)" />
      <path d="M 52 -42 Q 62 -86 18 -56 Z" fill="url(#clayIndigo)" />
      <path d="M 0 -86 L 6 -74 L 18 -72 L 8 -64 L 11 -52 L 0 -58 L -11 -52 L -8 -64 L -18 -72 L -6 -74 Z" fill="url(#clayYellow)" />

      <ellipse cx={0} cy={10} rx={68} ry={76} fill="url(#clayIndigo)" />
      <ellipse cx={0} cy={32} rx={44} ry={44} fill="url(#clayCream)" />
      <Sheen cx={-24} cy={-44} rx={20} ry={10} op={0.34} />

      <circle cx={-24} cy={-20} r={22} fill="url(#clayCream)" />
      <circle cx={24} cy={-20} r={22} fill="url(#clayCream)" />
      <ButtonEyes lx={-24} rx={24} y={-20} r={9.5} blink={blink} />

      <ellipse cx={-42} cy={2} rx={11} ry={7.5} fill="url(#clayBlush)" opacity={0.82} />
      <ellipse cx={42} cy={2} rx={11} ry={7.5} fill="url(#clayBlush)" opacity={0.82} />
      <path d="M -11 -6 Q 0 18 11 -6 Q 0 -10 -11 -6 Z" fill="url(#clayOrange)" />

      <g transform={`translate(56, 8) rotate(${wingWave})`}>
        <ellipse cx={16} cy={18} rx={22} ry={38} fill="url(#clayIndigoDark)" />
      </g>
    </g>
  );
};

/** 7. Vivi — Chunky Plasticine Violet Butterfly Sprite */
export const ViviCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const { sf, bounce, transform } = wrapClayTransform(x, y, scale, facing, frame, 7, jumpY, 0.21);
  const wingBeat = 0.86 + Math.sin(sf * 0.42) * 0.16;
  const armWave = wave ? -45 + Math.sin(sf * 0.48) * 26 : Math.sin(sf * 0.2) * 10;
  const blink = isClayBlink(sf, 36);

  return (
    <g transform={transform} filter="url(#clayShadow)">
      <ContactShadow bounce={bounce} jumpY={jumpY} rx={58} />

      <g transform={`translate(0, 12) scale(${wingBeat}, 1)`}>
        <path d="M -8 -6 C -88 -82, -124 -8, -68 30 C -110 56, -78 104, -10 46 Z" fill="url(#clayVioletLight)" />
        <circle cx={-60} cy={-16} r={14} fill="url(#clayCream)" />
        <circle cx={-56} cy={46} r={10} fill="url(#clayCream)" />
        <path d="M 8 -6 C 88 -82, 124 -8, 68 30 C 110 56, 78 104, 10 46 Z" fill="url(#clayVioletLight)" />
        <circle cx={60} cy={-16} r={14} fill="url(#clayCream)" />
        <circle cx={56} cy={46} r={10} fill="url(#clayCream)" />
      </g>

      <path d="M -16 -52 Q -36 -96 -52 -78" stroke="#6B21A8" strokeWidth={8} fill="none" strokeLinecap="round" />
      <circle cx={-52} cy={-78} r={9} fill="url(#clayYellow)" />
      <path d="M 16 -52 Q 36 -96 52 -78" stroke="#6B21A8" strokeWidth={8} fill="none" strokeLinecap="round" />
      <circle cx={52} cy={-78} r={9} fill="url(#clayYellow)" />

      <ellipse cx={0} cy={38} rx={36} ry={46} fill="url(#clayViolet)" />
      <ellipse cx={0} cy={44} rx={22} ry={30} fill="url(#clayCream)" />

      <g transform={`translate(34, 24) rotate(${armWave})`}>
        <ellipse cx={12} cy={12} rx={13} ry={20} fill="url(#clayVioletDark)" />
      </g>

      <circle cx={0} cy={-16} r={46} fill="url(#clayViolet)" />
      <Sheen cx={-16} cy={-42} rx={16} ry={8} op={0.42} />

      <ButtonEyes lx={-15} rx={15} y={-18} r={8.5} blink={blink} />
      <ellipse cx={-28} cy={0} rx={11} ry={7} fill="url(#clayBlush)" opacity={0.85} />
      <ellipse cx={28} cy={0} rx={11} ry={7} fill="url(#clayBlush)" opacity={0.85} />
      <path d="M -12 4 Q 0 16 12 4" stroke="#2D1640" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
};
