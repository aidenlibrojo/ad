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
 * Lush tropical Filipino sprigs.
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
          <stop offset="0%" stopColor={washVar} stopOpacity="0.32" />
          <stop offset="60%" stopColor={washVar} stopOpacity="0.50" />
          <stop offset="100%" stopColor={washVar} stopOpacity="0.22" />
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
        {variant === 'fern' && <Fern />}
        {variant === 'anthurium' && <Anthurium />}
        {variant === 'monstera' && <Monstera />}
        {variant === 'calla' && <Calla />}
        {variant === 'bird' && <BirdOfParadise />}
        {variant === 'ti' && <TiLeaf />}
        {variant === 'asparagus' && <AsparagusFern />}
      </g>
    </svg>
  );
}

/* ----- Anahaw: fan palm. A radial spray of long thin leaflets from one point ----- */
function Anahaw() {
  const cx = 32;
  const cy = 70;
  const leaflets = 11;
  const startAngle = -150;
  const endAngle = -30;
  const radius = 56;
  return (
    <g>
      <path d={`M${cx} 78 L${cx} ${cy}`} />
      {Array.from({ length: leaflets }).map((_, i) => {
        const t = i / (leaflets - 1);
        const a = ((startAngle + (endAngle - startAngle) * t) * Math.PI) / 180;
        const tipX = cx + Math.cos(a) * radius;
        const tipY = cy + Math.sin(a) * radius;
        const perpX = -Math.sin(a);
        const perpY = Math.cos(a);
        const midX = cx + Math.cos(a) * (radius * 0.55) + perpX * 1.2;
        const midY = cy + Math.sin(a) * (radius * 0.55) + perpY * 1.2;
        const wHalf = 1.2;
        return (
          <path
            key={i}
            d={`M${cx} ${cy} Q${midX + perpX * wHalf} ${midY + perpY * wHalf} ${tipX} ${tipY} Q${midX - perpX * wHalf} ${midY - perpY * wHalf} ${cx} ${cy} Z`}
          />
        );
      })}
      <circle cx={cx} cy={cy} r="1.4" fill="var(--ink)" fillOpacity="0.4" stroke="none" />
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
      <path d={`M${cx} ${startY} Q ${cx + 6} ${(startY + endY) / 2} ${cx} ${endY}`} fill="none" />
      {Array.from({ length: pairs }).map((_, i) => {
        const t = (i + 0.5) / pairs;
        const y = startY + (endY - startY) * t;
        const bx = cx + 6 * Math.sin(Math.PI * t);
        const len = 14 * (1 - t * 0.7) + 4;
        return (
          <g key={i}>
            <path d={`M${bx} ${y} Q ${bx - len * 0.55} ${y + 1.2} ${bx - len} ${y - 1}`} fill="none" />
            <path d={`M${bx} ${y} Q ${bx + len * 0.55} ${y + 1.2} ${bx + len} ${y - 1}`} fill="none" />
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

/* ----- Anthurium: heart-shaped spathe with a marigold spadix, glossy ----- */
function Anthurium() {
  return (
    <g>
      {/* stem */}
      <path d="M30 78 C 30 64, 28 52, 30 40 C 32 32, 34 26, 36 22" fill="none" />
      {/* a smaller backing leaf — anthurium foliage */}
      <g transform="translate(14 56) rotate(-30)">
        <path
          d="M0 0 C -5 -8, -3 -18, 4 -22 C 12 -26, 16 -16, 14 -8 C 12 -2, 6 2, 0 0 Z"
          fillOpacity="0.55"
        />
        <path d="M2 -2 L 10 -18" fill="none" strokeOpacity="0.5" />
      </g>
      {/* heart-shaped spathe — the iconic anthurium */}
      <g transform="translate(36 22)">
        {/* anthurium-red painted wash on the spathe */}
        <path
          d="M0 0
             C -14 -6, -22 -16, -14 -26
             C -8 -32, -2 -28, 0 -22
             C 2 -28, 8 -32, 14 -26
             C 22 -16, 14 -6, 0 0 Z"
          fill="var(--anthurium)"
          fillOpacity="0.78"
          stroke="var(--ink)"
          strokeOpacity="0.75"
        />
        {/* central rib */}
        <path d="M0 0 L 0 -22" fill="none" strokeOpacity="0.55" />
        {/* yellow spadix */}
        <path
          d="M0 -22 C 1.4 -22, 1.8 -18, 1.2 -10 C 0.8 -4, 0.4 -1, 0 0"
          fill="var(--marigold)"
          fillOpacity="0.95"
          stroke="var(--ink)"
          strokeOpacity="0.6"
          strokeWidth="0.4"
        />
      </g>
    </g>
  );
}

/* ----- Monstera deliciosa: large split-leaf with iconic fenestrations ----- */
function Monstera() {
  return (
    <g>
      {/* petiole */}
      <path d="M44 78 C 38 64, 32 52, 26 40" fill="none" />
      {/* the big split leaf — silhouette */}
      <g transform="translate(26 40)">
        <path
          d="M0 0
             C -18 -2, -26 -10, -24 -22
             C -22 -32, -12 -36, -4 -32
             C 2 -28, 4 -20, 8 -22
             C 14 -26, 22 -22, 22 -12
             C 22 -2, 12 4, 0 0 Z"
        />
        {/* fenestrations (the slits) — drawn as ink-only cuts */}
        <path d="M-18 -8 L -10 -12" fill="none" strokeOpacity="0.85" />
        <path d="M-14 -18 L -6 -22" fill="none" strokeOpacity="0.85" />
        <path d="M-4 -10 L 4 -12" fill="none" strokeOpacity="0.85" />
        <path d="M6 -16 L 14 -16" fill="none" strokeOpacity="0.85" />
        {/* central midrib */}
        <path d="M0 0 C -6 -10, -10 -20, -10 -28" fill="none" strokeOpacity="0.55" />
      </g>
    </g>
  );
}

/* ----- Calla lily: curled trumpet bloom with marigold spadix ----- */
function Calla() {
  return (
    <g>
      {/* tall slim stem */}
      <path d="M32 78 L 32 32" fill="none" />
      {/* a strap leaf at the base */}
      <path
        d="M32 70 C 22 60, 18 48, 20 36 C 24 44, 28 56, 32 70 Z"
        fillOpacity="0.55"
      />
      {/* the trumpet — outer curve */}
      <g transform="translate(32 32)">
        <path
          d="M0 0
             C -10 -4, -14 -14, -10 -22
             C -6 -28, 2 -28, 6 -22
             C 10 -14, 8 -10, 4 -8
             C 8 -6, 8 -2, 4 0 Z"
          fill="var(--ivory)"
          fillOpacity="0.92"
          stroke="var(--ink)"
          strokeOpacity="0.75"
        />
        {/* inner curl — suggests the trumpet's interior */}
        <path
          d="M-4 -4 C -4 -10, -2 -16, 2 -20"
          fill="none"
          strokeOpacity="0.55"
        />
        {/* marigold spadix */}
        <path
          d="M-1 -4 C -1 -10, 0 -16, 1 -20"
          fill="var(--marigold)"
          fillOpacity="0.95"
          stroke="var(--marigold)"
          strokeOpacity="0.95"
          strokeWidth="1.4"
        />
      </g>
    </g>
  );
}

/* ----- Bird-of-paradise foliage: broad paddle-like blade leaves (not the flower) ----- */
function BirdOfParadise() {
  return (
    <g>
      {/* base */}
      <path d="M32 78 L 32 60" fill="none" />
      {/* three broad blade-like leaves fanning up */}
      {[
        { rot: -28, len: 56, w: 11 },
        { rot: -2, len: 64, w: 12 },
        { rot: 26, len: 54, w: 10 },
      ].map((b, i) => (
        <g key={i} transform={`translate(32 60) rotate(${b.rot})`}>
          <path
            d={`M0 0
                C ${-b.w} ${-b.len * 0.35}, ${-b.w * 0.9} ${-b.len * 0.75}, 0 ${-b.len}
                C ${b.w * 0.9} ${-b.len * 0.75}, ${b.w} ${-b.len * 0.35}, 0 0 Z`}
          />
          {/* midrib */}
          <path d={`M0 0 L 0 ${-b.len}`} fill="none" strokeOpacity="0.55" />
          {/* a couple of horizontal vein hints */}
          <path d={`M${-b.w * 0.7} ${-b.len * 0.4} L 0 ${-b.len * 0.42}`} fill="none" strokeOpacity="0.3" />
          <path d={`M${b.w * 0.6} ${-b.len * 0.6} L 0 ${-b.len * 0.62}`} fill="none" strokeOpacity="0.3" />
        </g>
      ))}
    </g>
  );
}

/* ----- Ti leaf: long lance-shape with a faint red blush along the edge ----- */
function TiLeaf() {
  return (
    <g>
      {/* paired ti leaves rising from one base */}
      <g transform="translate(28 78)">
        <path
          d="M0 0 C -8 -16, -10 -38, -4 -62 C -2 -68, 0 -72, 2 -74
             C 2 -56, 4 -34, 4 -12 C 4 -6, 2 -2, 0 0 Z"
        />
        <path d="M-2 -8 C -2 -28, 0 -50, 2 -70" fill="none" strokeOpacity="0.55" />
        {/* edge blush in anthurium */}
        <path
          d="M-4 -62 C -2 -68, 0 -72, 2 -74"
          fill="none"
          stroke="var(--anthurium)"
          strokeOpacity="0.55"
          strokeWidth="0.8"
        />
      </g>
      <g transform="translate(38 78) rotate(14)">
        <path
          d="M0 0 C -6 -14, -8 -34, -3 -56 C -1 -62, 1 -66, 3 -68
             C 3 -52, 5 -32, 5 -12 C 5 -6, 2 -2, 0 0 Z"
          fillOpacity="0.8"
        />
        <path d="M-1 -8 C -1 -26, 1 -46, 3 -64" fill="none" strokeOpacity="0.55" />
        <path
          d="M-3 -56 C -1 -62, 1 -66, 3 -68"
          fill="none"
          stroke="var(--anthurium)"
          strokeOpacity="0.45"
          strokeWidth="0.7"
        />
      </g>
    </g>
  );
}

/* ----- Asparagus fern: airy, feathery, delicate spray ----- */
function AsparagusFern() {
  const branches = 5;
  return (
    <g>
      <path d="M32 78 C 30 60, 28 42, 32 22" fill="none" />
      {Array.from({ length: branches }).map((_, i) => {
        const t = (i + 0.5) / branches;
        const y = 78 - (78 - 22) * t;
        const dirX = i % 2 === 0 ? -1 : 1;
        const length = 18 - i * 2;
        return (
          <g key={i} transform={`translate(32 ${y})`}>
            {/* branch line */}
            <path
              d={`M0 0 Q ${dirX * length * 0.5} ${-length * 0.3} ${dirX * length} ${-length * 0.6}`}
              fill="none"
              strokeOpacity="0.55"
            />
            {/* feathery needles along the branch */}
            {Array.from({ length: 7 }).map((__, j) => {
              const tj = (j + 1) / 8;
              const bx = dirX * length * tj * 0.95;
              const by = -length * 0.6 * tj;
              return (
                <g key={j}>
                  <path
                    d={`M${bx} ${by} L ${bx + dirX * 2.4} ${by - 3.6}`}
                    fill="none"
                    strokeOpacity="0.7"
                  />
                  <path
                    d={`M${bx} ${by} L ${bx - dirX * 1.6} ${by - 3.2}`}
                    fill="none"
                    strokeOpacity="0.55"
                  />
                  <path
                    d={`M${bx} ${by} L ${bx + dirX * 1.2} ${by - 4.4}`}
                    fill="none"
                    strokeOpacity="0.55"
                  />
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
}
