import React from 'react';

interface GarudaMonogramProps {
  className?: string;
  size?: number;
  animated?: boolean;
  color?: string;
  accentColor?: string;
}

export const GarudaMonogram: React.FC<GarudaMonogramProps> = ({
  className = 'w-8 h-8',
  size = 32,
  animated = false,
  color = '#A68246', // Burnished Antique Brass
  accentColor = '#FFFFFF',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} shrink-0 select-none`}
      aria-label="Vinoth Travels Wing Crest"
    >
      {/* Outer Geometric Diamond Guide (Fine Hairline) */}
      <polygon
        points="50,6 94,50 50,94 6,50"
        stroke={color}
        strokeWidth="1.2"
        strokeOpacity="0.35"
        fill="none"
        className={animated ? 'animate-stroke-draw' : ''}
      />

      {/* Central Wing Keel / Spire */}
      <path
        d="M50 14 L50 82"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        className={animated ? 'animate-stroke-draw' : ''}
      />

      {/* Left Wing Primary Feather Struts */}
      <path
        d="M50 26 L22 42 L30 52 L50 40"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
        fill="none"
        className={animated ? 'animate-stroke-draw' : ''}
      />
      <path
        d="M50 40 L16 54 L24 64 L50 52"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
        fill="none"
        className={animated ? 'animate-stroke-draw' : ''}
      />
      <path
        d="M50 52 L20 68 L28 76 L50 64"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
        fill="none"
        className={animated ? 'animate-stroke-draw' : ''}
      />

      {/* Right Wing Primary Feather Struts */}
      <path
        d="M50 26 L78 42 L70 52 L50 40"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
        fill="none"
        className={animated ? 'animate-stroke-draw' : ''}
      />
      <path
        d="M50 40 L84 54 L76 64 L50 52"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
        fill="none"
        className={animated ? 'animate-stroke-draw' : ''}
      />
      <path
        d="M50 52 L80 68 L72 76 L50 64"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
        fill="none"
        className={animated ? 'animate-stroke-draw' : ''}
      />

      {/* Apex Crown Diamond */}
      <polygon
        points="50,18 54,23 50,28 46,23"
        fill={accentColor}
        stroke={color}
        strokeWidth="1"
      />

      {/* Base Foundation Dot */}
      <circle cx="50" cy="85" r="2.5" fill={color} />
    </svg>
  );
};
