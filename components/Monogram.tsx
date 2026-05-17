import React from 'react';
import { Sprig } from './Sprig';

export type MonogramVariant = 'simple' | 'crest';

/**
 * The Aj & Dior monogram. Simple by default (letterspaced A · D),
 * or 'crest' for a tiny A·D inside an oval olive-sprig wreath.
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
      <div className={`relative inline-flex items-center justify-center ${className}`} aria-label="A and D crest">
        <span aria-hidden className="text-olive/55" style={{ width: size * 1.6, height: size * 1.6 }}>
          <Wreath size={size * 1.6} />
        </span>
        <span
          className="absolute inset-0 grid place-items-center font-display italic text-ink"
          style={{ fontSize: size * 0.55, letterSpacing: '0.06em' }}
        >
          <span>A · D</span>
        </span>
      </div>
    );
  }

  return (
    <span
      className={`inline-flex items-center font-display italic text-ink ${className}`}
      style={{ fontSize: size, letterSpacing: '0.08em', lineHeight: 1 }}
      aria-label="A and D"
    >
      <span>A</span>
      <span aria-hidden className="mx-2 inline-block text-olive" style={{ width: size * 0.3, height: size * 0.3 }}>
        <Sprig variant="sprig" width="100%" height="100%" />
      </span>
      <span>D</span>
    </span>
  );
}

function Wreath({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <ellipse cx="50" cy="50" rx="42" ry="36" />
      {Array.from({ length: 14 }).map((_, i) => {
        const a = (i / 14) * Math.PI * 2;
        const cx = 50 + Math.cos(a) * 42;
        const cy = 50 + Math.sin(a) * 36;
        const rot = (a * 180) / Math.PI + 90;
        return (
          <g key={i} transform={`translate(${cx} ${cy}) rotate(${rot})`}>
            <ellipse cx="-5" cy="-2" rx="4" ry="1.6" transform="rotate(-25 -5 -2)" fill="currentColor" fillOpacity="0.35" />
            <ellipse cx="5" cy="-2" rx="4" ry="1.6" transform="rotate(25 5 -2)" fill="currentColor" fillOpacity="0.35" />
          </g>
        );
      })}
    </svg>
  );
}
