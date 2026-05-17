import React from 'react';

export type MonogramVariant = 'simple' | 'crest';

/**
 * Aj & Dior monogram.
 * 'simple' — A · D with a tiny anthurium spathe separator.
 * 'crest'  — an oval frame of intertwined anahaw + monstera (two species
 *            mingling) in engraved double-hairline (--earth). Ribbon banner
 *            below carries the dates in --anthurium.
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

  const budSize = size * 0.36;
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
        <AnthuriumSpathe size={budSize} />
      </span>
      <span>D</span>
    </span>
  );
}

function AnthuriumSpathe({ size }: { size: number }) {
  // tiny heart-shaped spathe with a marigold spadix dot
  return (
    <svg viewBox="-10 -12 20 16" width={size} height={size} aria-hidden>
      <path
        d="M0 2
           C -7 -2, -10 -7, -6 -10
           C -3 -12, -1 -10, 0 -7
           C 1 -10, 3 -12, 6 -10
           C 10 -7, 7 -2, 0 2 Z"
        fill="var(--anthurium)"
        fillOpacity="0.92"
        stroke="var(--ink)"
        strokeOpacity="0.7"
        strokeWidth="0.5"
      />
      <path
        d="M0 2 L 0.4 -8"
        stroke="var(--marigold)"
        strokeOpacity="0.95"
        strokeWidth="1"
        strokeLinecap="round"
      />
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
        {/* engraved double-hairline oval — earth */}
        <ellipse
          cx="60"
          cy="50"
          rx="48"
          ry="38"
          stroke="var(--earth)"
          strokeOpacity="0.85"
          strokeWidth="0.8"
        />
        <ellipse
          cx="60"
          cy="50"
          rx="44"
          ry="34"
          stroke="var(--earth)"
          strokeOpacity="0.45"
          strokeWidth="0.6"
        />

        {/* intertwined fronds — anahaw on the left, monstera on the right */}
        <AnahawArc cx={20} cy={50} rotate={-12} />
        <MonsteraArc cx={100} cy={50} rotate={192} />

        {/* banner ribbon below */}
        <g transform="translate(60 102)">
          <path
            d="M-44 0 L-40 -5 L40 -5 L44 0 L40 5 L-40 5 Z"
            stroke="var(--earth)"
            strokeOpacity="0.85"
            strokeWidth="0.8"
            fill="var(--ivory)"
            fillOpacity="0.7"
          />
          <path
            d="M-44 0 L-50 -6 L-46 0 L-50 6 Z"
            stroke="var(--earth)"
            strokeOpacity="0.7"
            strokeWidth="0.6"
            fill="var(--ivory)"
            fillOpacity="0.6"
          />
          <path
            d="M44 0 L50 -6 L46 0 L50 6 Z"
            stroke="var(--earth)"
            strokeOpacity="0.7"
            strokeWidth="0.6"
            fill="var(--ivory)"
            fillOpacity="0.6"
          />
          <text
            x="0"
            y="1.4"
            textAnchor="middle"
            fontFamily="var(--font-inter), sans-serif"
            fontSize="3.2"
            letterSpacing="0.22em"
            fill="var(--anthurium)"
            fillOpacity="0.95"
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
  const leaflets = 9;
  const startA = -70;
  const endA = 70;
  const r = 36;
  return (
    <g
      transform={`translate(${cx} ${cy}) rotate(${rotate})`}
      stroke="var(--moss)"
      strokeOpacity="0.78"
      strokeWidth="0.55"
      strokeLinecap="round"
      fill="var(--fern)"
      fillOpacity="0.32"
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

function MonsteraArc({ cx, cy, rotate }: { cx: number; cy: number; rotate: number }) {
  // a side-arc of three monstera leaves with fenestrations, mirroring the anahaw arc
  return (
    <g
      transform={`translate(${cx} ${cy}) rotate(${rotate})`}
      stroke="var(--moss)"
      strokeOpacity="0.78"
      strokeWidth="0.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="var(--fern)"
      fillOpacity="0.32"
    >
      {[-30, 0, 30].map((angleDeg, i) => {
        const a = (angleDeg * Math.PI) / 180;
        const r = 22;
        const tx = Math.cos(a) * r;
        const ty = Math.sin(a) * r;
        return (
          <g key={i} transform={`translate(${tx} ${ty}) rotate(${angleDeg})`}>
            <path d="M0 0 C 4 -5, 12 -6, 14 0 C 12 6, 4 5, 0 0 Z" />
            {/* a tiny fenestration slit */}
            <path d="M4 0 L 8 0" fill="none" strokeOpacity="0.85" />
          </g>
        );
      })}
    </g>
  );
}
