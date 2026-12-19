import React from "react";

interface ClayFiltersProps {
  /** Quantized frame bucket so thumb-pressed clay edge subtly boils on stepped frames */
  boilSeed: number;
}

/**
 * Reusable lightweight SVG studio filters and 3D multi-stop Plasticine gradients
 * for authentic polymer-clay shading without flat 2D outlines.
 */
export const ClayDefs: React.FC<ClayFiltersProps> = ({ boilSeed }) => {
  const seed = (boilSeed % 4) + 1;

  return (
    <defs>
      {/* Subtle organic thumb-pressed clay edge wobble (fast for headless Chromium) */}
      <filter id="clayEdge" x="-8%" y="-8%" width="116%" height="116%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.032"
          numOctaves="2"
          seed={seed}
          result="noise"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale="2.2"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>

      {/* Soft tabletop studio drop shadow */}
      <filter id="clayShadow" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="4" dy="8" stdDeviation="6" floodColor="#2A1D12" floodOpacity="0.28" />
      </filter>

      {/* Tighter shadow for extruded rainbow tubes & medallions */}
      <filter id="clayShadowSoft" x="-15%" y="-15%" width="130%" height="135%">
        <feDropShadow dx="3" dy="6" stdDeviation="4" floodColor="#231914" floodOpacity="0.22" />
      </filter>

      {/* Studio cyclorama backdrop gradients */}
      <radialGradient id="studioSkyGrad" cx="46%" cy="22%" r="85%">
        <stop offset="0%" stopColor="#9ED4F5" />
        <stop offset="48%" stopColor="#5FA2D6" />
        <stop offset="100%" stopColor="#3B6D9C" />
      </radialGradient>

      <radialGradient id="spotlightOverlay" cx="50%" cy="18%" r="72%">
        <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0.34" />
        <stop offset="55%" stopColor="#FFF5D6" stopOpacity="0.04" />
        <stop offset="100%" stopColor="#1B2A3D" stopOpacity="0.32" />
      </radialGradient>

      {/* Sculpted Play-Doh hill mounds */}
      <linearGradient id="hillFarClay" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8FD87E" />
        <stop offset="50%" stopColor="#58AE55" />
        <stop offset="100%" stopColor="#38773A" />
      </linearGradient>

      <linearGradient id="hillMidClay" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#A5E068" />
        <stop offset="45%" stopColor="#65B848" />
        <stop offset="100%" stopColor="#3B7A2C" />
      </linearGradient>

      <linearGradient id="hillNearClay" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#BCE66E" />
        <stop offset="40%" stopColor="#72BE45" />
        <stop offset="100%" stopColor="#3D7D25" />
      </linearGradient>

      <linearGradient id="pathClay" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FBE9C4" />
        <stop offset="55%" stopColor="#E5C089" />
        <stop offset="100%" stopColor="#B88E56" />
      </linearGradient>

      {/* Sculpted clay cloud sphere */}
      <radialGradient id="cloudClay" cx="34%" cy="28%" r="74%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="52%" stopColor="#F2EDE1" />
        <stop offset="100%" stopColor="#CFC6B8" />
      </radialGradient>

      {/* Sculpted clay sun sphere */}
      <radialGradient id="sunClay" cx="32%" cy="28%" r="74%">
        <stop offset="0%" stopColor="#FFF19E" />
        <stop offset="45%" stopColor="#FFC83D" />
        <stop offset="100%" stopColor="#D67C13" />
      </radialGradient>

      {/* Character & prop 3D Plasticine radial gradients (bright top-left specular + rich midtone + deep underside) */}
      <radialGradient id="clayRed" cx="32%" cy="26%" r="74%">
        <stop offset="0%" stopColor="#FF8A7A" />
        <stop offset="42%" stopColor="#E53E32" />
        <stop offset="88%" stopColor="#9B1C16" />
        <stop offset="100%" stopColor="#7D1410" />
      </radialGradient>
      <radialGradient id="clayRedDark" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#F2695A" />
        <stop offset="50%" stopColor="#BE2B22" />
        <stop offset="100%" stopColor="#7A130F" />
      </radialGradient>

      <radialGradient id="clayOrange" cx="32%" cy="26%" r="74%">
        <stop offset="0%" stopColor="#FFC178" />
        <stop offset="44%" stopColor="#F27A24" />
        <stop offset="90%" stopColor="#A6460B" />
        <stop offset="100%" stopColor="#853506" />
      </radialGradient>
      <radialGradient id="clayOrangeDark" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#F7A254" />
        <stop offset="50%" stopColor="#CC5A12" />
        <stop offset="100%" stopColor="#7E3305" />
      </radialGradient>

      <radialGradient id="clayYellow" cx="32%" cy="26%" r="74%">
        <stop offset="0%" stopColor="#FFF4A8" />
        <stop offset="46%" stopColor="#F7C22A" />
        <stop offset="90%" stopColor="#BA7F08" />
        <stop offset="100%" stopColor="#996404" />
      </radialGradient>
      <radialGradient id="clayYellowDark" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#FFE17A" />
        <stop offset="50%" stopColor="#D69912" />
        <stop offset="100%" stopColor="#8C5D05" />
      </radialGradient>

      <radialGradient id="clayGreen" cx="32%" cy="26%" r="74%">
        <stop offset="0%" stopColor="#A4EB8E" />
        <stop offset="44%" stopColor="#3CB04B" />
        <stop offset="90%" stopColor="#1D6E2E" />
        <stop offset="100%" stopColor="#145421" />
      </radialGradient>
      <radialGradient id="clayGreenDark" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#7AD164" />
        <stop offset="50%" stopColor="#2A8738" />
        <stop offset="100%" stopColor="#134C1D" />
      </radialGradient>

      <radialGradient id="clayBlue" cx="32%" cy="26%" r="74%">
        <stop offset="0%" stopColor="#9ED4FF" />
        <stop offset="44%" stopColor="#2F80ED" />
        <stop offset="90%" stopColor="#164A9E" />
        <stop offset="100%" stopColor="#103778" />
      </radialGradient>
      <radialGradient id="clayBlueDark" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#74B5F7" />
        <stop offset="50%" stopColor="#2260BD" />
        <stop offset="100%" stopColor="#113673" />
      </radialGradient>

      <radialGradient id="clayIndigo" cx="32%" cy="26%" r="74%">
        <stop offset="0%" stopColor="#A9ABFF" />
        <stop offset="44%" stopColor="#4F46CE" />
        <stop offset="90%" stopColor="#29237C" />
        <stop offset="100%" stopColor="#1D185C" />
      </radialGradient>
      <radialGradient id="clayIndigoDark" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#8588E6" />
        <stop offset="50%" stopColor="#3A33A3" />
        <stop offset="100%" stopColor="#1D1859" />
      </radialGradient>

      <radialGradient id="clayViolet" cx="32%" cy="26%" r="74%">
        <stop offset="0%" stopColor="#E4B5FF" />
        <stop offset="44%" stopColor="#9B47E0" />
        <stop offset="90%" stopColor="#5C2094" />
        <stop offset="100%" stopColor="#441670" />
      </radialGradient>
      <radialGradient id="clayVioletDark" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#C98EF5" />
        <stop offset="50%" stopColor="#7A2EC0" />
        <stop offset="100%" stopColor="#42146E" />
      </radialGradient>

      <radialGradient id="clayCream" cx="34%" cy="26%" r="75%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="55%" stopColor="#F5ECE0" />
        <stop offset="100%" stopColor="#CBBBA6" />
      </radialGradient>

      <radialGradient id="clayBlush" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFB8AE" />
        <stop offset="70%" stopColor="#EE8278" />
        <stop offset="100%" stopColor="#CE5E57" />
      </radialGradient>

      <radialGradient id="clayEye" cx="32%" cy="28%" r="70%">
        <stop offset="0%" stopColor="#4E4644" />
        <stop offset="50%" stopColor="#1E1816" />
        <stop offset="100%" stopColor="#0D0A09" />
      </radialGradient>

      <radialGradient id="clayBark" cx="32%" cy="28%" r="74%">
        <stop offset="0%" stopColor="#B88256" />
        <stop offset="50%" stopColor="#7D502F" />
        <stop offset="100%" stopColor="#4A2D18" />
      </radialGradient>
    </defs>
  );
};
