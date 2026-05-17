import React from 'react';
import { CornerFlourish, CartoucheCap } from './svg/EngravedArt';

type Variant = 'invitation' | 'event' | 'section';
type Tone = 'gilt' | 'moss' | 'ink';

const toneClass: Record<Tone, string> = {
  gilt: 'text-gilt',
  moss: 'text-moss',
  ink: 'text-ink/70',
};

const sizeByVariant: Record<Variant, { pad: string; corner: string; capW: string }> = {
  invitation: { pad: 'p-10 md:p-14', corner: 'h-24 w-24 md:h-28 md:w-28', capW: 'w-24' },
  event:      { pad: 'p-4 md:p-5',   corner: 'h-14 w-14 md:h-16 md:w-16', capW: 'w-16' },
  section:    { pad: 'p-5 md:p-6',   corner: 'h-16 w-16 md:h-20 md:w-20', capW: 'w-20' },
};

export function EngravedFrame({
  variant = 'section',
  tone = 'gilt',
  showCap = true,
  className = '',
  children,
}: {
  variant?: Variant;
  tone?: Tone;
  showCap?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const cfg = sizeByVariant[variant];
  const t = toneClass[tone];
  // Stroke color for double-line border uses currentColor through tone class on the wrapper
  return (
    <div className={`relative ${cfg.pad} ${className}`}>
      {/* Double-line border */}
      <span aria-hidden className={`pointer-events-none absolute inset-2 border ${tone === 'gilt' ? 'border-gilt/70' : tone === 'moss' ? 'border-moss/50' : 'border-ink/30'}`} />
      <span aria-hidden className={`pointer-events-none absolute inset-3.5 border ${tone === 'gilt' ? 'border-gilt/30' : tone === 'moss' ? 'border-moss/25' : 'border-ink/15'}`} />

      {/* Corner flourishes */}
      <span aria-hidden className={`pointer-events-none absolute left-0 top-0 ${cfg.corner} ${t}`}>
        <CornerFlourish width="100%" height="100%" />
      </span>
      <span aria-hidden className={`pointer-events-none absolute right-0 top-0 ${cfg.corner} ${t}`} style={{ transform: 'scaleX(-1)' }}>
        <CornerFlourish width="100%" height="100%" />
      </span>
      <span aria-hidden className={`pointer-events-none absolute left-0 bottom-0 ${cfg.corner} ${t}`} style={{ transform: 'scaleY(-1)' }}>
        <CornerFlourish width="100%" height="100%" />
      </span>
      <span aria-hidden className={`pointer-events-none absolute right-0 bottom-0 ${cfg.corner} ${t}`} style={{ transform: 'scale(-1,-1)' }}>
        <CornerFlourish width="100%" height="100%" />
      </span>

      {/* Top-center cartouche cap */}
      {showCap && (
        <span
          aria-hidden
          className={`pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 ${cfg.capW} ${t}`}
          style={{ background: 'var(--ivory)', paddingLeft: 8, paddingRight: 8 }}
        >
          <CartoucheCap className="h-auto w-full" />
        </span>
      )}

      <div className="relative">{children}</div>
    </div>
  );
}
