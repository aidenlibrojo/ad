// Inline SVG botanical illustrations.
// TODO: replace with higher-fidelity hand-drawn watercolour assets.

import React from 'react';

type SVGProps = React.SVGProps<SVGSVGElement>;

export function AnahawFrond(props: SVGProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      {/* TODO: replace with custom illustration */}
      <path d="M50 95 V52" />
      <path d="M50 52 C 38 40, 22 32, 12 22" />
      <path d="M50 52 C 42 38, 32 26, 22 14" />
      <path d="M50 52 C 50 36, 50 22, 50 8" />
      <path d="M50 52 C 58 38, 68 26, 78 14" />
      <path d="M50 52 C 62 40, 78 32, 88 22" />
      <path d="M50 52 C 46 40, 42 28, 36 18" />
      <path d="M50 52 C 54 40, 58 28, 64 18" />
    </svg>
  );
}

export function Monstera(props: SVGProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      {/* TODO: replace with custom illustration */}
      <path d="M50 95 C 60 80, 70 70, 80 60 C 90 50, 90 32, 78 22 C 64 12, 46 14, 36 26 C 26 38, 24 56, 32 70 C 38 80, 44 88, 50 95 Z" />
      <path d="M50 90 V 30" />
      <path d="M50 78 C 56 72, 62 66, 70 60" />
      <path d="M50 64 C 56 58, 66 52, 76 48" />
      <path d="M50 50 C 56 44, 64 38, 72 36" />
      <path d="M50 38 C 54 32, 60 28, 66 26" />
      <path d="M50 78 C 44 72, 38 66, 30 60" />
      <path d="M50 64 C 44 58, 34 52, 24 48" />
      <path d="M50 50 C 44 44, 36 38, 28 36" />
    </svg>
  );
}

export function Fern(props: SVGProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      {/* TODO: replace with custom illustration */}
      <path d="M50 95 C 48 70, 44 50, 40 32 C 38 22, 36 16, 34 12" />
      {Array.from({ length: 7 }).map((_, i) => {
        const y = 80 - i * 10;
        const len = 8 + i * 2;
        return (
          <g key={i}>
            <path d={`M${50 - i * 0.8} ${y} q -${len} -2 -${len + 2} -6`} />
            <path d={`M${50 + i * 0.8} ${y - 2} q ${len} -2 ${len + 2} -6`} />
          </g>
        );
      })}
    </svg>
  );
}

export function FernKoru(props: SVGProps) {
  // Koru-like unfurling spiral, for the monogram center variant
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" {...props}>
      <path d="M12 21 C 12 14, 6 14, 6 10 C 6 6, 10 5, 12 7 C 14 9, 13 13, 11 13 C 9 13, 9 10, 11 10" />
    </svg>
  );
}

export function Sampaguita(props: SVGProps) {
  // Three tiny petals
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
      <ellipse cx="12" cy="8" rx="2.2" ry="3" />
      <ellipse cx="7.5" cy="14" rx="2.2" ry="3" transform="rotate(-30 7.5 14)" />
      <ellipse cx="16.5" cy="14" rx="2.2" ry="3" transform="rotate(30 16.5 14)" />
      <circle cx="12" cy="12.5" r="0.9" />
    </svg>
  );
}

export function VineCorner(props: SVGProps & { flipX?: boolean; flipY?: boolean }) {
  const { flipX, flipY, ...rest } = props;
  const t = `${flipX ? 'scaleX(-1) ' : ''}${flipY ? 'scaleY(-1)' : ''}`.trim();
  return (
    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" style={t ? { transform: t } : undefined} {...rest}>
      {/* TODO: replace with custom illustration */}
      <path d="M5 5 C 20 30, 40 40, 60 50 C 80 60, 95 80, 110 110" />
      <path d="M22 18 q 6 -8 14 -6" />
      <path d="M40 32 q 8 -6 14 -2" />
      <path d="M60 50 q 10 -4 16 2" />
      <path d="M80 70 q 10 -2 14 6" />
      <ellipse cx="30" cy="14" rx="5" ry="2.4" transform="rotate(-20 30 14)" />
      <ellipse cx="48" cy="28" rx="6" ry="2.8" transform="rotate(-10 48 28)" />
      <ellipse cx="70" cy="46" rx="6" ry="3" transform="rotate(10 70 46)" />
      <ellipse cx="90" cy="68" rx="6" ry="3" transform="rotate(25 90 68)" />
    </svg>
  );
}

export function SectionFlourish({ className = '' }: { className?: string }) {
  // Centered tendril of two anahaw fronds meeting at a small dot, in gilt.
  return (
    <div className={`flex items-center justify-center text-gilt ${className}`} aria-hidden>
      <svg viewBox="0 0 140 28" width="140" height="28" fill="none" stroke="currentColor" strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M70 14 q -22 -8 -50 -6" />
        <path d="M70 14 q 22 -8 50 -6" />
        <path d="M70 14 q -16 -2 -32 4" />
        <path d="M70 14 q 16 -2 32 4" />
        <path d="M70 14 q -8 4 -14 8" />
        <path d="M70 14 q 8 4 14 8" />
        <circle cx="70" cy="14" r="1.5" fill="currentColor" stroke="none" />
        <line x1="2" y1="14" x2="18" y2="14" opacity="0.6" />
        <line x1="122" y1="14" x2="138" y2="14" opacity="0.6" />
      </svg>
    </div>
  );
}

export function BotanicalDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 text-brass ${className}`}>
      <span className="block h-px w-12 bg-brass/60" />
      <svg viewBox="0 0 80 24" width="80" height="24" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M40 4 V 20" />
        <path d="M40 12 C 32 8, 22 8, 14 12" />
        <path d="M40 12 C 48 8, 58 8, 66 12" />
        <path d="M40 16 C 34 13, 26 13, 20 16" />
        <path d="M40 16 C 46 13, 54 13, 60 16" />
        <circle cx="40" cy="4" r="1.2" fill="currentColor" />
      </svg>
      <span className="block h-px w-12 bg-brass/60" />
    </div>
  );
}

export function Wreath({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} fill="none" stroke="currentColor" strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {/* TODO: replace with custom illustration */}
      <g opacity="0.9">
        {Array.from({ length: 18 }).map((_, i) => {
          const a = (i / 18) * Math.PI * 2;
          const cx = 200 + Math.cos(a) * 160;
          const cy = 200 + Math.sin(a) * 160;
          const rot = (a * 180) / Math.PI + 90;
          return (
            <g key={i} transform={`translate(${cx} ${cy}) rotate(${rot})`}>
              <path d="M0 0 C -10 -8, -22 -10, -30 -6" />
              <path d="M0 0 C 10 -8, 22 -10, 30 -6" />
              <ellipse cx="-18" cy="-8" rx="8" ry="3" transform="rotate(-20 -18 -8)" />
              <ellipse cx="18" cy="-8" rx="8" ry="3" transform="rotate(20 18 -8)" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export function VineTimeline({ className = '' }: { className?: string }) {
  // Continuous vertical vine for desktop timeline
  return (
    <svg viewBox="0 0 40 1000" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 0 C 26 80, 14 160, 20 240 C 26 320, 14 400, 20 480 C 26 560, 14 640, 20 720 C 26 800, 14 880, 20 1000" />
      {Array.from({ length: 12 }).map((_, i) => {
        const y = 60 + i * 80;
        const side = i % 2 === 0 ? 1 : -1;
        return (
          <ellipse key={i} cx={20 + side * 8} cy={y} rx="6" ry="2.4" transform={`rotate(${side * 25} ${20 + side * 8} ${y})`} />
        );
      })}
    </svg>
  );
}
