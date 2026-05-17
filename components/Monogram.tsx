import React from 'react';

export type MonogramVariant = 'simple' | 'crest';

/**
 * Aj & Dior monogram.
 * 'simple' — A · D with a sampaguita-bud separator.
 * 'crest'  — an oval frame of intertwined anahaw fronds in a brass engraved
 *            double-hairline, A·D inside, banner ribbon with the dates below.
 */
export function Monogram({
  size = 40,
  variant = 'simple',
  className = '',
}: {
  size?: number;
  variant?: MonogramVariant;
  className?: string;
}) {
  if (variant === 'crest') {
    return (
      <div className={`flex flex-col items-center ${className}`} aria-label="A and D crest">
        <Crest size={size} />
      </div>
    );
  }

  const budSize = size * 0.34;
  return (
    <span
      className={`inline-flex items-center font-display italic text-ink ${className}`}
      style={{ fontSize: size, letterSpacing: '0.08em', lineHeight: 1 }}
      aria-label="A and D"
    >
      <span>A</span>
      <span
        aria-hidden
        className="mx-2 inline-grid place-items-center"
        style={{ width: budSize, height: budSize }}
      >
        <SampaguitaBud size={budSize} />
      </span>
      <span>D</span>
    </span>
  );
}

function SampaguitaBud({ size }: { size: number }) {
  return (
    <svg viewBox="-8 -10 16 12" width={size} height={size} aria-hidden>
      <path
        d="M0 0 C -3 -3, -3 -8, 0 -10 C 3 -8, 3 -3, 0 0 Z"
        fill="var(--fern)"
        fillOpacity="0.55"
        stroke="var(--moss)"
        strokeOpacity="0.85"
        strokeWidth="0.6"
      />
      <circle cx="0" cy="-4" r="0.7" fill="var(--moss)" />
    </svg>
  );
}

function Crest({ size }: { size: number }) {
  const w = size * 2.4;
  const h = size * 2.6;
  return (
    <div style={{ position: 'relative', width: w, height: h }}>
      <svg
        viewBox="0 0 120 130"
        width={w}
        height={h}
        fill="none"
        aria-hidden
      >
        {/* engraved double-hairline oval */}
        <ellipse
          cx="60"
          cy="50"
          rx="48"
          ry="38"
          stroke="var(--brass)"
          strokeOpacity="0.85"
          strokeWidth="0.8"
        />
        <ellipse
          cx="60"
          cy="50"
          rx="44"
          ry="34"
          stroke="var(--brass)"
          strokeOpacity="0.45"
          strokeWidth="0.6"
        />

        {/* intertwined anahaw fronds — left and right */}
        <AnahawArc cx={20} cy={50} rotate={-12} />
        <AnahawArc cx={100} cy={50} rotate={192} />

        {/* banner ribbon below */}
        <g transform="translate(60 102)">
          <path
            d="M-44 0 L-40 -5 L40 -5 L44 0 L40 5 L-40 5 Z"
            stroke="var(--brass)"
            strokeOpacity="0.85"
            strokeWidth="0.8"
            fill="var(--capiz)"
            fillOpacity="0.6"
          />
          {/* tail folds */}
          <path
            d="M-44 0 L-50 -6 L-46 0 L-50 6 Z"
            stroke="var(--brass)"
            strokeOpacity="0.7"
            strokeWidth="0.6"
            fill="var(--capiz)"
            fillOpacity="0.5"
          />
          <path
            d="M44 0 L50 -6 L46 0 L50 6 Z"
            stroke="var(--brass)"
            strokeOpacity="0.7"
            strokeWidth="0.6"
            fill="var(--capiz)"
            fillOpacity="0.5"
          />
          <text
            x="0"
            y="1.4"
            textAnchor="middle"
            fontFamily="var(--font-inter), sans-serif"
            fontSize="3.2"
            letterSpacing="0.22em"
            fill="var(--ink)"
            fillOpacity="0.85"
          >
            XVII · XVIII · XIX  APRIL  MMXXVI
          </text>
        </g>
      </svg>
      {/* A · D inside the oval */}
      <span
        className="absolute inset-0 flex items-center justify-center font-display italic text-ink"
        style={{
          fontSize: size * 0.55,
          letterSpacing: '0.08em',
          fontWeight: 500,
          transform: `translateY(${-size * 0.3}px)`,
        }}
      >
        A · D
      </span>
    </div>
  );
}

function AnahawArc({ cx, cy, rotate }: { cx: number; cy: number; rotate: number }) {
  // a partial fan of anahaw leaflets arcing along one side of the oval
  const leaflets = 9;
  const startA = -70;
  const endA = 70;
  const r = 36;
  return (
    <g
      transform={`translate(${cx} ${cy}) rotate(${rotate})`}
      stroke="var(--moss)"
      strokeOpacity="0.75"
      strokeWidth="0.55"
      strokeLinecap="round"
      fill="var(--fern)"
      fillOpacity="0.30"
    >
      {Array.from({ length: leaflets }).map((_, i) => {
        const t = i / (leaflets - 1);
        const a = ((startA + (endA - startA) * t) * Math.PI) / 180;
        const tipX = Math.cos(a) * r;
        const tipY = Math.sin(a) * r;
        const perpX = -Math.sin(a);
        const perpY = Math.cos(a);
        const midX = Math.cos(a) * (r * 0.55) + perpX * 0.8;
        const midY = Math.sin(a) * (r * 0.55) + perpY * 0.8;
        const w = 0.9;
        return (
          <path
            key={i}
            d={`M0 0 Q${midX + perpX * w} ${midY + perpY * w} ${tipX} ${tipY} Q${midX - perpX * w} ${midY - perpY * w} 0 0 Z`}
          />
        );
      })}
    </g>
  );
}
