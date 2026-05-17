import React from 'react';

/**
 * Pure illustration — a paper-textured terracotta envelope.
 * Trapezoidal flap, fold lines, drop shadow, A·D monogram in copperplate.
 * Not interactive.
 */
export function Envelope3D({
  width = 280,
  className = '',
}: {
  width?: number;
  className?: string;
}) {
  const height = width * 0.7;
  return (
    <svg
      viewBox="0 0 200 140"
      width={width}
      height={height}
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="env-paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C26A3E" />
          <stop offset="55%" stopColor="#B5532A" />
          <stop offset="100%" stopColor="#8E3A1C" />
        </linearGradient>
        <linearGradient id="env-flap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D17849" />
          <stop offset="100%" stopColor="#A84A22" />
        </linearGradient>
        <filter id="env-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.2" />
          <feOffset dx="0" dy="2" result="off" />
          <feComponentTransfer><feFuncA type="linear" slope="0.35" /></feComponentTransfer>
          <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <g filter="url(#env-shadow)">
        {/* body */}
        <rect x="10" y="22" width="180" height="106" rx="2" fill="url(#env-paper)" />
        {/* paper grain via subtle stripes */}
        <rect x="10" y="22" width="180" height="106" rx="2" fill="url(#env-paper)" opacity="0.0" />
        {/* fold lines */}
        <path d="M10 22 L100 86 L190 22" stroke="#6B2812" strokeOpacity="0.45" strokeWidth="0.6" fill="none" />
        <path d="M10 128 L70 86" stroke="#6B2812" strokeOpacity="0.30" strokeWidth="0.5" fill="none" />
        <path d="M190 128 L130 86" stroke="#6B2812" strokeOpacity="0.30" strokeWidth="0.5" fill="none" />

        {/* flap (trapezoidal, closed) */}
        <path
          d="M10 22 L100 86 L190 22 Z"
          fill="url(#env-flap)"
          stroke="#6B2812"
          strokeOpacity="0.35"
          strokeWidth="0.6"
        />
        {/* monogram on flap */}
        <text
          x="100"
          y="50"
          textAnchor="middle"
          fontFamily="var(--font-pinyon), cursive"
          fontSize="18"
          fill="#FAF4E6"
          fillOpacity="0.92"
        >
          A · D
        </text>
      </g>
    </svg>
  );
}
