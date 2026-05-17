import React from 'react';

/**
 * A single small olive-branch SVG — four leaf pairs along a curved stem.
 * The only botanical accent in the design. Use sparingly.
 */
export function OliveSprig({
  size = 56,
  className = '',
  color = 'var(--sage)',
  stemColor = 'var(--olive)',
}: {
  size?: number;
  className?: string;
  color?: string;
  stemColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      width={size}
      height={size}
      className={className}
      aria-hidden
      fill="none"
    >
      {/* curved stem */}
      <path
        d="M14 70 C 28 56, 38 42, 50 28 C 58 18, 64 14, 70 12"
        stroke={stemColor}
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      {/* leaf pairs */}
      {[
        { cx: 22, cy: 60, rot: 30 },
        { cx: 32, cy: 48, rot: 20 },
        { cx: 44, cy: 34, rot: 10 },
        { cx: 58, cy: 20, rot: 0 },
      ].map((p, i) => (
        <g key={i} transform={`translate(${p.cx} ${p.cy}) rotate(${p.rot})`}>
          {/* left leaf */}
          <ellipse
            cx="-6"
            cy="-2"
            rx="6"
            ry="2.2"
            transform="rotate(-35 -6 -2)"
            fill={color}
            fillOpacity="0.55"
            stroke={stemColor}
            strokeOpacity="0.35"
            strokeWidth="0.4"
          />
          {/* right leaf */}
          <ellipse
            cx="6"
            cy="2"
            rx="6"
            ry="2.2"
            transform="rotate(-35 6 2)"
            fill={color}
            fillOpacity="0.55"
            stroke={stemColor}
            strokeOpacity="0.35"
            strokeWidth="0.4"
          />
        </g>
      ))}
    </svg>
  );
}
