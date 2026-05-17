import React from 'react';
import type { SprigVariant } from '@/lib/content';

type Tone = 'fern' | 'moss' | 'forest';

type Props = {
  variant?: SprigVariant;
  className?: string;
  width?: number | string;
  height?: number | string;
  tone?: Tone;
};

/**
 * 19th-century botanical-plate Filipino sprigs.
 * Each is rendered as an ink line drawing (thin --ink stroke at 0.75 opacity)
 * over a soft watercolor wash (--fern / --moss / --forest gradient at ~0.40 opacity).
 * Viewbox is 64×80 — generous corner ornament size.
 */
export function Sprig({
  variant = 'anahaw',
  className = '',
  width = 80,
  height = 100,
  tone = 'fern',
}: Props) {
  const washVar =
    tone === 'forest' ? 'var(--forest)' : tone === 'moss' ? 'var(--moss)' : 'var(--fern)';
  const gradId = `wash-${variant}-${tone}`;
  return (
    <svg
      viewBox="0 0 64 80"
      width={width}
      height={height}
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={washVar} stopOpacity="0.30" />
          <stop offset="60%" stopColor={washVar} stopOpacity="0.45" />
          <stop offset="100%" stopColor={washVar} stopOpacity="0.20" />
        </linearGradient>
      </defs>
      <g
        stroke="var(--ink)"
        strokeOpacity="0.75"
        strokeWidth="0.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={`url(#${gradId})`}
      >
        {variant === 'anahaw' && <Anahaw />}
        {variant === 'sampaguita' && <Sampaguita />}
        {variant === 'banaba' && <Banaba />}
        {variant === 'fern' && <Fern />}
        {variant === 'pandan' && <Pandan />}
        {variant === 'vine' && <Vine />}
      </g>
    </svg>
  );
}

/* ----- Anahaw: fan palm. A radial spray of long thin leaflets from one point ----- */
function Anahaw() {
  const cx = 32;
  const cy = 70;
  const leaflets = 11;
  const startAngle = -150; // degrees, measured from horizontal
  const endAngle = -30;
  const radius = 56;
  return (
    <g>
      {/* short stem */}
      <path d={`M${cx} 78 L${cx} ${cy}`} />
      {/* the fan — each leaflet is a slim curved blade */}
      {Array.from({ length: leaflets }).map((_, i) => {
        const t = i / (leaflets - 1);
        const a = ((startAngle + (endAngle - startAngle) * t) * Math.PI) / 180;
        const tipX = cx + Math.cos(a) * radius;
        const tipY = cy + Math.sin(a) * radius;
        // slight outward curve — control points perpendicular to the radial
        const perpX = -Math.sin(a);
        const perpY = Math.cos(a);
        const midX = cx + Math.cos(a) * (radius * 0.55) + perpX * 1.2;
        const midY = cy + Math.sin(a) * (radius * 0.55) + perpY * 1.2;
        // a thin leaflet: out one side, back the other
        const wHalf = 1.2;
        return (
          <path
            key={i}
            d={`M${cx} ${cy} Q${midX + perpX * wHalf} ${midY + perpY * wHalf} ${tipX} ${tipY} Q${midX - perpX * wHalf} ${midY - perpY * wHalf} ${cx} ${cy} Z`}
          />
        );
      })}
      {/* central rib emphasis */}
      <circle cx={cx} cy={cy} r="1.4" fill="var(--ink)" fillOpacity="0.4" stroke="none" />
    </g>
  );
}

/* ----- Sampaguita: thin stem, paired tiny leaves, 1–2 closed white buds ----- */
function Sampaguita() {
  return (
    <g>
      {/* curving stem */}
      <path d="M10 76 C 18 62, 26 50, 34 36 C 40 26, 46 18, 52 10" fill="none" />
      {/* paired pointed leaves */}
      <path d="M22 58 Q26 56 30 58 Q26 60 22 58 Z" />
      <path d="M22 58 Q20 54 18 50 Q22 54 22 58 Z" />
      <path d="M30 46 Q34 44 38 46 Q34 48 30 46 Z" />
      <path d="M30 46 Q28 42 26 38 Q30 42 30 46 Z" />
      <path d="M38 32 Q42 30 46 32 Q42 34 38 32 Z" />
      <path d="M38 32 Q36 28 34 24 Q38 28 38 32 Z" />
      {/* sampaguita bud — a closed white teardrop with a hint of yellow center */}
      <g transform="translate(50 12)">
        <path
          d="M0 0 C -3 -3, -3 -8, 0 -10 C 3 -8, 3 -3, 0 0 Z"
          fill="var(--capiz)"
          fillOpacity="0.85"
        />
        <path d="M0 0 C -3 -3, -3 -8, 0 -10 C 3 -8, 3 -3, 0 0 Z" fill="none" />
        <circle cx="0" cy="-3" r="0.7" fill="#C9A85A" fillOpacity="0.7" stroke="none" />
      </g>
      {/* second smaller bud */}
      <g transform="translate(42 22) rotate(-25)">
        <path
          d="M0 0 C -2 -2, -2 -6, 0 -7 C 2 -6, 2 -2, 0 0 Z"
          fill="var(--capiz)"
          fillOpacity="0.80"
        />
        <path d="M0 0 C -2 -2, -2 -6, 0 -7 C 2 -6, 2 -2, 0 0 Z" fill="none" />
      </g>
    </g>
  );
}

/* ----- Banaba: oblong leaves on a slim branch ----- */
function Banaba() {
  return (
    <g>
      <path d="M8 76 C 20 62, 32 46, 42 30 C 48 22, 52 14, 56 8" fill="none" />
      {[
        { x: 16, y: 66, rot: -40 },
        { x: 24, y: 56, rot: 140 },
        { x: 32, y: 46, rot: -38 },
        { x: 40, y: 34, rot: 142 },
        { x: 48, y: 22, rot: -36 },
      ].map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.rot})`}>
          <path d="M0 0 C 3 -2, 8 -2, 11 0 C 8 2, 3 2, 0 0 Z" />
          <path d="M0 0 L 11 0" strokeOpacity="0.5" />
        </g>
      ))}
    </g>
  );
}

/* ----- Fern: a frond with paired pinnae stepping out from a central rachis ----- */
function Fern() {
  const pairs = 9;
  const startY = 76;
  const endY = 6;
  const cx = 32;
  return (
    <g>
      {/* rachis — a gentle curve */}
      <path d={`M${cx} ${startY} Q ${cx + 6} ${(startY + endY) / 2} ${cx} ${endY}`} fill="none" />
      {Array.from({ length: pairs }).map((_, i) => {
        const t = (i + 0.5) / pairs;
        const y = startY + (endY - startY) * t;
        // bias rachis slightly to the right
        const bx = cx + 6 * Math.sin(Math.PI * t);
        // pinna length tapers toward tip
        const len = 14 * (1 - t * 0.7) + 4;
        return (
          <g key={i}>
            <path d={`M${bx} ${y} Q ${bx - len * 0.55} ${y + 1.2} ${bx - len} ${y - 1}`} fill="none" />
            <path d={`M${bx} ${y} Q ${bx + len * 0.55} ${y + 1.2} ${bx + len} ${y - 1}`} fill="none" />
            {/* tiny leaflet fills */}
            <path
              d={`M${bx} ${y} Q ${bx - len * 0.55} ${y + 2.4} ${bx - len} ${y - 1} Q ${bx - len * 0.55} ${y - 0.2} ${bx} ${y} Z`}
            />
            <path
              d={`M${bx} ${y} Q ${bx + len * 0.55} ${y + 2.4} ${bx + len} ${y - 1} Q ${bx + len * 0.55} ${y - 0.2} ${bx} ${y} Z`}
            />
          </g>
        );
      })}
    </g>
  );
}

/* ----- Pandan: long bladed leaves in a small spray from a common base ----- */
function Pandan() {
  const base = { x: 32, y: 76 };
  const blades = [
    { tip: { x: 14, y: 8 }, w: 2.6 },
    { tip: { x: 24, y: 4 }, w: 3.0 },
    { tip: { x: 36, y: 4 }, w: 3.0 },
    { tip: { x: 48, y: 10 }, w: 2.6 },
    { tip: { x: 54, y: 24 }, w: 2.2 },
  ];
  return (
    <g>
      {blades.map((b, i) => {
        const mx = (base.x + b.tip.x) / 2 + (i - 2) * 1.5;
        const my = (base.y + b.tip.y) / 2;
        return (
          <g key={i}>
            <path
              d={`M${base.x} ${base.y} Q ${mx + b.w} ${my} ${b.tip.x} ${b.tip.y} Q ${mx - b.w} ${my} ${base.x} ${base.y} Z`}
            />
            <path
              d={`M${base.x} ${base.y} Q ${mx} ${my} ${b.tip.x} ${b.tip.y}`}
              fill="none"
              strokeOpacity="0.55"
            />
          </g>
        );
      })}
      {/* base node */}
      <circle cx={base.x} cy={base.y} r="1.6" fill="var(--ink)" fillOpacity="0.35" stroke="none" />
    </g>
  );
}

/* ----- Vine: trailing pothos with heart-shaped leaves ----- */
function Vine() {
  return (
    <g>
      <path d="M4 8 C 16 20, 26 30, 22 44 C 18 56, 32 64, 44 70 C 52 74, 58 76, 60 78" fill="none" />
      {[
        { x: 14, y: 18, s: 1.0, rot: -30 },
        { x: 24, y: 32, s: 1.2, rot: 30 },
        { x: 20, y: 46, s: 1.0, rot: -50 },
        { x: 32, y: 58, s: 1.1, rot: 30 },
        { x: 46, y: 68, s: 0.95, rot: 10 },
      ].map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.rot}) scale(${l.s})`}>
          {/* heart-shaped pothos leaf */}
          <path
            d="M0 0 C -4 -2, -7 -6, -5 -9 C -3 -11, 0 -9, 0 -6 C 0 -9, 3 -11, 5 -9 C 7 -6, 4 -2, 0 0 Z"
          />
          <path d="M0 0 L 0 -7" fill="none" strokeOpacity="0.5" />
        </g>
      ))}
    </g>
  );
}
