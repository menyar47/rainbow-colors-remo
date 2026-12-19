import React from "react";
import { PALETTE } from "../theme/palette";

interface CharacterBaseProps {
  x: number;
  y: number;
  scale?: number;
  frame: number;
  wave?: boolean;
  jumpY?: number;
  facing?: 1 | -1;
}

const INK = PALETTE.ink;
const SW = 2.6;

/** Soft happy closed eyes cycle matching the cozy chibi illustration references */
const isHappyClosed = (frame: number, offset = 0, forceSmile = false) => {
  if (forceSmile) {
    const waveCycle = (frame + offset) % 72;
    return waveCycle < 30;
  }
  const cycle = (frame + offset) % 108;
  return cycle >= 92 && cycle <= 104;
};

/** Signature coral-peach blush oval with delicate diagonal hatch lines (///) like 1000038790 & 1000038791 */
const HatchedBlush: React.FC<{ cx: number; cy: number; rx?: number; ry?: number }> = ({
  cx,
  cy,
  rx = 12,
  ry = 7,
}) => (
  <g transform={`translate(${cx}, ${cy})`}>
    <ellipse cx={0} cy={0} rx={rx} ry={ry} fill={PALETTE.blush} opacity={0.78} />
    <g stroke={PALETTE.inkSoft} strokeWidth={1.25} strokeLinecap="round" opacity={0.48}>
      <line x1={-6} y1={3} x2={-3} y2={-3} />
      <line x1={-1.5} y1={3.5} x2={1.5} y2={-3.5} />
      <line x1={3} y1={3} x2={6} y2={-3} />
    </g>
  </g>
);

const CozyEyes: React.FC<{ lx: number; rx: number; y: number; closed: boolean }> = ({
  lx,
  rx,
  y,
  closed,
}) =>
  closed ? (
    <g stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round">
      <path d={`M ${lx - 8} ${y + 2} Q ${lx} ${y - 6} ${lx + 8} ${y + 2}`} />
      <path d={`M ${rx - 8} ${y + 2} Q ${rx} ${y - 6} ${rx + 8} ${y + 2}`} />
    </g>
  ) : (
    <g fill={INK}>
      <circle cx={lx} cy={y} r={3.6} />
      <circle cx={rx} cy={y} r={3.6} />
    </g>
  );

const GroundShadow: React.FC<{ bounce: number; jumpY: number; rx?: number }> = ({
  bounce,
  jumpY,
  rx = 58,
}) => (
  <ellipse
    cx={0}
    cy={106 - bounce + jumpY * 0.85}
    rx={Math.max(24, rx - jumpY * 0.24)}
    ry={11}
    fill="rgba(45, 38, 35, 0.14)"
  />
);

/** 1. Ruby — Cozy Terracotta-Red Robin */
export const RubyCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const bounce = Math.sin(frame * 0.18) * 5;
  const wingFlap = wave ? -44 + Math.sin(frame * 0.4) * 24 : Math.sin(frame * 0.14) * 7;
  const tailWag = Math.sin(frame * 0.16) * 8;
  const closed = isHappyClosed(frame, 8, wave);

  return (
    <g transform={`translate(${x}, ${y + bounce - jumpY}) scale(${scale * facing}, ${scale})`}>
      <GroundShadow bounce={bounce} jumpY={jumpY} rx={58} />

      {/* Delicate ink feet */}
      <g stroke={INK} strokeWidth={2.8} strokeLinecap="round" fill="none">
        <path d="M -20 74 L -20 98 M -20 98 L -34 102 M -20 98 L -8 102" />
        <path d="M 20 74 L 20 98 M 20 98 L 8 102 M 20 98 L 34 102" />
      </g>

      {/* Tail feathers */}
      <g transform={`translate(-60, 20) rotate(${tailWag})`}>
        <ellipse cx={-20} cy={-6} rx={26} ry={11} fill={PALETTE.redDark} stroke={INK} strokeWidth={SW} transform="rotate(-16)" />
        <ellipse cx={-24} cy={5} rx={22} ry={9.5} fill={PALETTE.red} stroke={INK} strokeWidth={SW} transform="rotate(6)" />
      </g>

      {/* Left wing */}
      <g transform={`translate(-52, 6) rotate(${-10 + Math.sin(frame * 0.14) * 6})`}>
        <ellipse cx={-14} cy={14} rx={20} ry={30} fill={PALETTE.redDark} stroke={INK} strokeWidth={SW} />
      </g>

      {/* Rounded body */}
      <ellipse cx={0} cy={12} rx={68} ry={70} fill={PALETTE.red} stroke={INK} strokeWidth={SW} />
      {/* Soft warm cream belly */}
      <ellipse cx={4} cy={28} rx={44} ry={42} fill={PALETTE.cream} />

      {/* Delicate berry crown tuft */}
      <g transform="translate(0, -58)">
        <path d="M -12 6 Q -18 -20 -2 -14 Q 2 -26 14 -10 Q 24 -18 20 4" fill={PALETTE.red} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -4 2 Q -14 -8 -18 -2 Q -10 8 -4 2 Z" fill={PALETTE.sage} stroke={INK} strokeWidth={2} />
        <path d="M 4 0 Q 14 -10 20 -2 Q 12 8 4 0 Z" fill={PALETTE.sageLight} stroke={INK} strokeWidth={2} />
      </g>

      <CozyEyes lx={-18} rx={20} y={-14} closed={closed} />
      <HatchedBlush cx={-34} cy={2} />
      <HatchedBlush cx={36} cy={2} />

      {/* Small cute beak */}
      <path d="M -5 -4 L 14 2 L -5 10 Z" fill={PALETTE.yellow} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />

      {/* Waving wing */}
      <g transform={`translate(52, 6) rotate(${wingFlap})`}>
        <ellipse cx={16} cy={14} rx={20} ry={32} fill={PALETTE.red} stroke={INK} strokeWidth={SW} />
        <path d="M 10 8 Q 16 14 22 8" stroke={INK} strokeWidth={1.6} fill="none" strokeLinecap="round" opacity={0.45} />
      </g>
    </g>
  );
};

/** 2. Pip — Cozy Apricot Fox Cub with whiskers like 1000038790 */
export const PipCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const bounce = Math.sin(frame * 0.18 + 0.9) * 5;
  const tailSwish = Math.sin(frame * 0.2) * 12;
  const armWave = wave ? -108 + Math.sin(frame * 0.4) * 22 : -10 + Math.sin(frame * 0.15) * 7;
  const closed = isHappyClosed(frame, 36, wave);

  return (
    <g transform={`translate(${x}, ${y + bounce - jumpY}) scale(${scale * facing}, ${scale})`}>
      <GroundShadow bounce={bounce} jumpY={jumpY} rx={64} />

      {/* Fluffy tail */}
      <g transform={`translate(-48, 48) rotate(${tailSwish})`}>
        <path d="M 0 0 Q -50 -20 -68 -56 Q -30 -60 -8 -28 Q 4 -12 0 0 Z" fill={PALETTE.orange} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -46 -28 Q -60 -42 -68 -56 Q -44 -58 -30 -44 Z" fill={PALETTE.cream} stroke={INK} strokeWidth={2} />
      </g>

      {/* Feet */}
      <ellipse cx={-24} cy={90} rx={18} ry={12} fill={PALETTE.orangeDark} stroke={INK} strokeWidth={SW} />
      <ellipse cx={24} cy={90} rx={18} ry={12} fill={PALETTE.orangeDark} stroke={INK} strokeWidth={SW} />

      {/* Torso */}
      <ellipse cx={0} cy={46} rx={54} ry={48} fill={PALETTE.orange} stroke={INK} strokeWidth={SW} />
      <ellipse cx={0} cy={52} rx={34} ry={30} fill={PALETTE.cream} />

      {/* Arms */}
      <g transform={`translate(-44, 30) rotate(${10 + Math.sin(frame * 0.15) * 6})`}>
        <ellipse cx={-10} cy={16} rx={13} ry={22} fill={PALETTE.orange} stroke={INK} strokeWidth={SW} />
      </g>
      <g transform={`translate(44, 30) rotate(${armWave})`}>
        <ellipse cx={10} cy={15} rx={13} ry={22} fill={PALETTE.orange} stroke={INK} strokeWidth={SW} />
      </g>

      {/* Ears */}
      <g transform="translate(-40, -52) rotate(-14)">
        <path d="M -20 20 L 0 -32 L 22 16 Z" fill={PALETTE.orange} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -9 14 L 0 -16 L 11 12 Z" fill={PALETTE.cream} />
      </g>
      <g transform="translate(40, -52) rotate(14)">
        <path d="M -22 16 L 0 -32 L 20 20 Z" fill={PALETTE.orange} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -11 12 L 0 -16 L 9 14 Z" fill={PALETTE.cream} />
      </g>

      {/* Head */}
      <ellipse cx={0} cy={-20} rx={64} ry={52} fill={PALETTE.orange} stroke={INK} strokeWidth={SW} />
      <path d="M -56 -4 Q -26 -8 0 10 Q 26 -8 56 -4 Q 46 30 0 32 Q -46 30 -56 -4 Z" fill={PALETTE.cream} />

      <CozyEyes lx={-20} rx={20} y={-20} closed={closed} />
      <HatchedBlush cx={-38} cy={-2} />
      <HatchedBlush cx={38} cy={-2} />

      {/* Delicate whiskers */}
      <g stroke={INK} strokeWidth={1.7} strokeLinecap="round" opacity={0.75}>
        <line x1={-48} y1={-10} x2={-68} y2={-14} />
        <line x1={-49} y1={-2} x2={-70} y2={-1} />
        <line x1={48} y1={-10} x2={68} y2={-14} />
        <line x1={49} y1={-2} x2={70} y2={-1} />
      </g>

      {/* Cute tiny nose & smile */}
      <ellipse cx={0} cy={-6} rx={5.5} ry={4} fill={INK} />
      <path d="M -10 8 Q -5 14 0 8 Q 5 14 10 8" fill="none" stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
    </g>
  );
};

/** 3. Sunny — Cozy Buttercup Sunbeam Chick */
export const SunnyCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const bounce = Math.sin(frame * 0.19 + 1.8) * 6;
  const haloRotate = frame * 0.45;
  const wingFlap = wave ? -42 + Math.sin(frame * 0.42) * 24 : Math.sin(frame * 0.2) * 10;
  const closed = isHappyClosed(frame, 62, wave);

  return (
    <g transform={`translate(${x}, ${y + bounce - jumpY}) scale(${scale * facing}, ${scale})`}>
      <GroundShadow bounce={bounce} jumpY={jumpY} rx={56} />

      {/* Delicate drawn sun rays halo */}
      <g transform={`translate(0, 8) rotate(${haloRotate})`} opacity={0.62}>
        {Array.from({ length: 10 }).map((_, i) => (
          <line
            key={i}
            x1={0}
            y1={-80}
            x2={0}
            y2={-98}
            stroke={INK}
            strokeWidth={2.4}
            strokeLinecap="round"
            transform={`rotate(${i * 36})`}
          />
        ))}
      </g>

      {/* Feet */}
      <g stroke={INK} strokeWidth={2.6} strokeLinecap="round" fill="none">
        <path d="M -18 74 L -18 100 M -18 100 L -30 104 M -18 100 L -8 104" />
        <path d="M 18 74 L 18 100 M 18 100 L 8 104 M 18 100 L 30 104" />
      </g>

      {/* Wings */}
      <g transform={`translate(-56, 10) rotate(${-wingFlap})`}>
        <ellipse cx={-14} cy={6} rx={20} ry={14} fill={PALETTE.yellowDark} stroke={INK} strokeWidth={SW} />
      </g>
      <g transform={`translate(56, 10) rotate(${wingFlap})`}>
        <ellipse cx={14} cy={6} rx={20} ry={14} fill={PALETTE.yellowDark} stroke={INK} strokeWidth={SW} />
      </g>

      {/* Plump body */}
      <circle cx={0} cy={10} r={66} fill={PALETTE.yellow} stroke={INK} strokeWidth={SW} />
      <ellipse cx={0} cy={30} rx={42} ry={36} fill={PALETTE.cream} />

      {/* Crown tuft */}
      <g transform="translate(0, -54)">
        <path d="M -12 4 Q -16 -16 -2 -10 Q 0 -24 10 -10 Q 18 -16 14 4" fill={PALETTE.yellow} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      </g>

      <CozyEyes lx={-19} rx={19} y={-10} closed={closed} />
      <HatchedBlush cx={-36} cy={6} />
      <HatchedBlush cx={36} cy={6} />
      <path d="M -9 2 L 9 2 L 0 14 Z" fill={PALETTE.orange} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
    </g>
  );
};

/** 4. Fern — Cozy Botanical Sage-Green Frog */
export const FernCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const bounce = Math.sin(frame * 0.18 + 2.4) * 5;
  const armWave = wave ? -108 + Math.sin(frame * 0.42) * 24 : -8 + Math.sin(frame * 0.15) * 7;
  const closed = isHappyClosed(frame, 20, wave);

  return (
    <g transform={`translate(${x}, ${y + bounce - jumpY}) scale(${scale * facing}, ${scale})`}>
      <GroundShadow bounce={bounce} jumpY={jumpY} rx={62} />

      <ellipse cx={-48} cy={78} rx={24} ry={16} fill={PALETTE.sageDark} stroke={INK} strokeWidth={SW} transform="rotate(-14 -48 78)" />
      <ellipse cx={48} cy={78} rx={24} ry={16} fill={PALETTE.sageDark} stroke={INK} strokeWidth={SW} transform="rotate(14 48 78)" />
      <ellipse cx={-62} cy={92} rx={16} ry={8} fill={PALETTE.sage} stroke={INK} strokeWidth={SW} />
      <ellipse cx={62} cy={92} rx={16} ry={8} fill={PALETTE.sage} stroke={INK} strokeWidth={SW} />

      <g transform={`translate(-48, 36) rotate(${12 + Math.sin(frame * 0.15) * 7})`}>
        <ellipse cx={-10} cy={14} rx={11} ry={20} fill={PALETTE.sageDark} stroke={INK} strokeWidth={SW} />
      </g>
      <g transform={`translate(48, 36) rotate(${armWave})`}>
        <ellipse cx={10} cy={14} rx={11} ry={22} fill={PALETTE.sageDark} stroke={INK} strokeWidth={SW} />
      </g>

      <ellipse cx={0} cy={46} rx={58} ry={44} fill={PALETTE.green} stroke={INK} strokeWidth={SW} />
      <ellipse cx={0} cy={56} rx={38} ry={28} fill={PALETTE.cream} />

      <ellipse cx={0} cy={-12} rx={64} ry={44} fill={PALETTE.green} stroke={INK} strokeWidth={SW} />
      <circle cx={-32} cy={-46} r={20} fill={PALETTE.green} stroke={INK} strokeWidth={SW} />
      <circle cx={32} cy={-46} r={20} fill={PALETTE.green} stroke={INK} strokeWidth={SW} />
      <circle cx={-32} cy={-46} r={12} fill={PALETTE.cream} stroke={INK} strokeWidth={2} />
      <circle cx={32} cy={-46} r={12} fill={PALETTE.cream} stroke={INK} strokeWidth={2} />

      <CozyEyes lx={-32} rx={32} y={-46} closed={closed} />
      <HatchedBlush cx={-40} cy={-2} />
      <HatchedBlush cx={40} cy={-2} />
      <path d="M -22 0 Q 0 18 22 0" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** 5. Skye — Cozy Soft-Denim Blue Whale */
export const SkyeCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const floatY = Math.sin(frame * 0.15 + 0.8) * 8;
  const tailWag = Math.sin(frame * 0.2) * 12;
  const flipperWave = wave ? -42 + Math.sin(frame * 0.4) * 22 : Math.sin(frame * 0.16) * 8;
  const closed = isHappyClosed(frame, 48, wave);

  return (
    <g transform={`translate(${x}, ${y + floatY - jumpY}) scale(${scale * facing}, ${scale})`}>
      <GroundShadow bounce={floatY} jumpY={jumpY} rx={62} />

      {/* Delicate cream spout puff */}
      <g transform={`translate(-8, -70) scale(${0.92 + Math.sin(frame * 0.2) * 0.08})`}>
        <path d="M 0 0 Q -18 -30 -28 -16 Q -14 -6 0 0 Z" fill={PALETTE.cream} stroke={INK} strokeWidth={2} />
        <path d="M 0 0 Q 18 -30 28 -16 Q 14 -6 0 0 Z" fill={PALETTE.cream} stroke={INK} strokeWidth={2} />
      </g>

      <g transform={`translate(-62, 26) rotate(${tailWag})`}>
        <path d="M 0 0 L -38 -22 Q -46 0 -16 8 Q -46 22 -36 40 L 0 16 Z" fill={PALETTE.blueDark} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      </g>

      <path d="M -68 28 C -68 -42, -20 -70, 24 -64 C 68 -58, 82 -10, 78 28 C 74 64, 40 78, 0 78 C -42 78, -68 60, -68 28 Z" fill={PALETTE.blue} stroke={INK} strokeWidth={SW} />
      <path d="M -48 36 C -26 74, 52 74, 72 34 C 38 44, -10 46, -48 36 Z" fill={PALETTE.cream} />

      <g transform={`translate(20, 32) rotate(${flipperWave})`}>
        <ellipse cx={16} cy={12} rx={20} ry={11} fill={PALETTE.blueDark} stroke={INK} strokeWidth={SW} transform="rotate(22 16 12)" />
      </g>

      <CozyEyes lx={18} rx={50} y={-12} closed={closed} />
      <HatchedBlush cx={4} cy={4} />
      <HatchedBlush cx={62} cy={4} />
      <path d="M 22 14 Q 36 26 50 14" stroke={INK} strokeWidth={2.2} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** 6. Indy — Cozy Slate-Indigo Owl */
export const IndyCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const bounce = Math.sin(frame * 0.17 + 3.2) * 5;
  const wingWave = wave ? -48 + Math.sin(frame * 0.38) * 22 : Math.sin(frame * 0.14) * 7;
  const closed = isHappyClosed(frame, 74, wave);

  return (
    <g transform={`translate(${x}, ${y + bounce - jumpY}) scale(${scale * facing}, ${scale})`}>
      <GroundShadow bounce={bounce} jumpY={jumpY} rx={58} />

      <g stroke={INK} strokeWidth={2.8} strokeLinecap="round">
        <line x1={-18} y1={74} x2={-18} y2={98} />
        <line x1={18} y1={74} x2={18} y2={98} />
      </g>

      <g transform={`translate(-52, 8) rotate(${-8 + Math.sin(frame * 0.14) * 6})`}>
        <ellipse cx={-14} cy={20} rx={18} ry={34} fill={PALETTE.indigoDark} stroke={INK} strokeWidth={SW} />
      </g>

      {/* Ear tufts */}
      <path d="M -46 -38 L -56 -74 L -18 -54 Z" fill={PALETTE.indigo} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M 46 -38 L 56 -74 L 18 -54 Z" fill={PALETTE.indigo} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {/* Mini golden star */}
      <path d="M 0 -80 L 4 -69 L 15 -68 L 6 -60 L 9 -49 L 0 -55 L -9 -49 L -6 -60 L -15 -68 L -4 -69 Z" fill={PALETTE.yellow} stroke={INK} strokeWidth={2} />

      <ellipse cx={0} cy={12} rx={64} ry={70} fill={PALETTE.indigo} stroke={INK} strokeWidth={SW} />
      <ellipse cx={0} cy={32} rx={42} ry={40} fill={PALETTE.cream} />

      {/* Delicate scallop feather lines */}
      <path d="M -20 30 Q -10 38 0 30 Q 10 38 20 30" stroke={PALETTE.indigoLight} strokeWidth={2} fill="none" strokeLinecap="round" />
      <path d="M -14 48 Q -4 56 6 48 Q 16 56 26 48" stroke={PALETTE.indigoLight} strokeWidth={2} fill="none" strokeLinecap="round" />

      <circle cx={-22} cy={-18} r={19} fill={PALETTE.creamSoft} stroke={INK} strokeWidth={2.2} />
      <circle cx={22} cy={-18} r={19} fill={PALETTE.creamSoft} stroke={INK} strokeWidth={2.2} />
      <CozyEyes lx={-22} rx={22} y={-18} closed={closed} />

      <HatchedBlush cx={-38} cy={2} />
      <HatchedBlush cx={38} cy={2} />
      <path d="M -8 -6 L 8 -6 L 0 10 Z" fill={PALETTE.orange} stroke={INK} strokeWidth={2} strokeLinejoin="round" />

      <g transform={`translate(52, 8) rotate(${wingWave})`}>
        <ellipse cx={14} cy={18} rx={18} ry={34} fill={PALETTE.indigoDark} stroke={INK} strokeWidth={SW} />
      </g>
    </g>
  );
};

/** 7. Vivi — Cozy Muted Plum-Lavender Butterfly Sprite */
export const ViviCharacter: React.FC<CharacterBaseProps> = ({
  x,
  y,
  scale = 1,
  frame,
  wave = false,
  jumpY = 0,
  facing = 1,
}) => {
  const hover = Math.sin(frame * 0.18 + 1.1) * 9;
  const wingBeat = 0.88 + Math.sin(frame * 0.36) * 0.13;
  const armWave = wave ? -42 + Math.sin(frame * 0.42) * 24 : Math.sin(frame * 0.18) * 8;
  const closed = isHappyClosed(frame, 30, wave);

  return (
    <g transform={`translate(${x}, ${y + hover - jumpY}) scale(${scale * facing}, ${scale})`}>
      <GroundShadow bounce={hover} jumpY={jumpY} rx={52} />

      <g transform={`translate(0, 12) scale(${wingBeat}, 1)`}>
        <path d="M -8 -6 C -82 -76, -118 -6, -64 28 C -104 54, -74 96, -10 44 Z" fill={PALETTE.violetLight} stroke={INK} strokeWidth={SW} />
        <circle cx={-56} cy={-14} r={12} fill={PALETTE.cream} stroke={INK} strokeWidth={1.8} />
        <path d="M 8 -6 C 82 -76, 118 -6, 64 28 C 104 54, 74 96, 10 44 Z" fill={PALETTE.violetLight} stroke={INK} strokeWidth={SW} />
        <circle cx={56} cy={-14} r={12} fill={PALETTE.cream} stroke={INK} strokeWidth={1.8} />
      </g>

      <path d="M -14 -50 Q -32 -88 -46 -72" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <circle cx={-46} cy={-72} r={5.5} fill={PALETTE.yellow} stroke={INK} strokeWidth={2} />
      <path d="M 14 -50 Q 32 -88 46 -72" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <circle cx={46} cy={-72} r={5.5} fill={PALETTE.yellow} stroke={INK} strokeWidth={2} />

      <ellipse cx={0} cy={38} rx={34} ry={42} fill={PALETTE.violet} stroke={INK} strokeWidth={SW} />
      <ellipse cx={0} cy={44} rx={20} ry={28} fill={PALETTE.cream} />

      <g transform={`translate(32, 24) rotate(${armWave})`}>
        <ellipse cx={10} cy={12} rx={10} ry={16} fill={PALETTE.violetDark} stroke={INK} strokeWidth={SW} />
      </g>

      <circle cx={0} cy={-14} r={42} fill={PALETTE.violet} stroke={INK} strokeWidth={SW} />
      <ellipse cx={0} cy={-4} rx={32} ry={24} fill={PALETTE.cream} opacity={0.9} />

      <CozyEyes lx={-14} rx={14} y={-14} closed={closed} />
      <HatchedBlush cx={-26} cy={0} rx={9} ry={5.5} />
      <HatchedBlush cx={26} cy={0} rx={9} ry={5.5} />
      <path d="M -10 2 Q 0 11 10 2" stroke={INK} strokeWidth={2.1} fill="none" strokeLinecap="round" />
    </g>
  );
};
