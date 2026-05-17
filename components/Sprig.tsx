import React from 'react';
import type { SprigVariant } from '@/lib/content';

type Props = {
  variant?: SprigVariant;
  className?: string;
  width?: number | string;
  height?: number | string;
};

/**
 * Soft watercolor-ish olive/eucalyptus/leaf sprigs.
 * Hand-shaped paths kept loose; stroked in currentColor for color flexibility.
 */
export function Sprig({ variant = 'olive', className = '', width = 80, height = 80 }: Props) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={width}
      height={height}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {variant === 'olive' && <OliveBranch />}
      {variant === 'eucalyptus' && <EucalyptusSprig />}
      {variant === 'leaf' && <SingleLeaf />}
      {variant === 'sprig' && <TinySprig />}
      {variant === 'branch' && <LongBranch />}
    </svg>
  );
}

function OliveBranch() {
  // Gently curving stem with paired narrow olive leaves
  return (
    <g>
      <path d="M10 100 C 30 84, 52 70, 78 52 C 92 42, 102 32, 112 20" />
      {[
        { cx: 24, cy: 92, rx: 7, ry: 2.2, rot: -28 },
        { cx: 36, cy: 84, rx: 8, ry: 2.4, rot: 200 },
        { cx: 46, cy: 76, rx: 8.5, ry: 2.4, rot: -22 },
        { cx: 58, cy: 68, rx: 9, ry: 2.6, rot: 205 },
        { cx: 70, cy: 60, rx: 9, ry: 2.6, rot: -18 },
        { cx: 82, cy: 50, rx: 8.5, ry: 2.4, rot: 210 },
        { cx: 94, cy: 40, rx: 8, ry: 2.4, rot: -14 },
        { cx: 104, cy: 30, rx: 7, ry: 2.2, rot: 215 },
      ].map((l, i) => (
        <ellipse key={i} cx={l.cx} cy={l.cy} rx={l.rx} ry={l.ry} transform={`rotate(${l.rot} ${l.cx} ${l.cy})`} fill="currentColor" fillOpacity="0.18" />
      ))}
    </g>
  );
}

function EucalyptusSprig() {
  // Rounder, fuller eucalyptus leaves on a softer arc
  return (
    <g>
      <path d="M16 104 C 36 90, 56 76, 76 60 C 90 48, 100 36, 108 24" />
      {[
        { cx: 28, cy: 94, r: 4.5, rot: -20 },
        { cx: 40, cy: 86, r: 5.5, rot: 200 },
        { cx: 52, cy: 76, r: 6, rot: -16 },
        { cx: 64, cy: 66, r: 6.2, rot: 208 },
        { cx: 76, cy: 56, r: 6, rot: -14 },
        { cx: 88, cy: 44, r: 5.5, rot: 212 },
        { cx: 98, cy: 34, r: 4.5, rot: -12 },
      ].map((l, i) => (
        <ellipse key={i} cx={l.cx} cy={l.cy} rx={l.r} ry={l.r * 0.78} transform={`rotate(${l.rot} ${l.cx} ${l.cy})`} fill="currentColor" fillOpacity="0.20" />
      ))}
    </g>
  );
}

function SingleLeaf() {
  return (
    <g>
      <path d="M60 110 C 60 90, 56 70, 56 50 C 56 32, 60 18, 60 10" />
      <path d="M60 92 C 70 88, 80 80, 86 70" />
      <path d="M60 74 C 70 70, 80 62, 86 52" />
      <path d="M60 56 C 70 52, 78 44, 84 36" />
      <path d="M60 38 C 68 34, 74 26, 78 20" />
      <path d="M60 92 C 50 88, 40 80, 34 70" />
      <path d="M60 74 C 50 70, 40 62, 34 52" />
      <path d="M60 56 C 50 52, 42 44, 36 36" />
      <ellipse cx="60" cy="50" rx="22" ry="42" fill="currentColor" fillOpacity="0.08" />
    </g>
  );
}

function TinySprig() {
  return (
    <g>
      <path d="M30 100 C 50 80, 70 60, 90 30" />
      {[
        { cx: 40, cy: 90, rx: 6, ry: 2, rot: -30 },
        { cx: 52, cy: 78, rx: 6, ry: 2, rot: 200 },
        { cx: 64, cy: 64, rx: 6, ry: 2, rot: -28 },
        { cx: 76, cy: 50, rx: 5, ry: 1.8, rot: 205 },
        { cx: 86, cy: 38, rx: 5, ry: 1.8, rot: -26 },
      ].map((l, i) => (
        <ellipse key={i} {...{ cx: l.cx, cy: l.cy, rx: l.rx, ry: l.ry }} transform={`rotate(${l.rot} ${l.cx} ${l.cy})`} fill="currentColor" fillOpacity="0.18" />
      ))}
    </g>
  );
}

function LongBranch() {
  return (
    <g>
      <path d="M4 110 C 30 96, 60 80, 90 56 C 104 44, 112 30, 118 14" />
      {[
        { cx: 18, cy: 102, rx: 7, ry: 2.4, rot: -22 },
        { cx: 32, cy: 94, rx: 8, ry: 2.6, rot: 202 },
        { cx: 46, cy: 86, rx: 9, ry: 2.8, rot: -20 },
        { cx: 60, cy: 76, rx: 9, ry: 2.8, rot: 206 },
        { cx: 74, cy: 66, rx: 9, ry: 2.6, rot: -18 },
        { cx: 86, cy: 54, rx: 8, ry: 2.4, rot: 210 },
        { cx: 98, cy: 42, rx: 7, ry: 2.2, rot: -16 },
        { cx: 108, cy: 30, rx: 6, ry: 2, rot: 214 },
      ].map((l, i) => (
        <ellipse key={i} cx={l.cx} cy={l.cy} rx={l.rx} ry={l.ry} transform={`rotate(${l.rot} ${l.cx} ${l.cy})`} fill="currentColor" fillOpacity="0.18" />
      ))}
    </g>
  );
}
