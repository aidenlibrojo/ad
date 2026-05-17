import React from 'react';
import { AnahawFrond, FernKoru, Sampaguita } from './Botanicals';
import { HeraldicCrest } from './svg/EngravedArt';

export type MonogramVariant = 'anahaw' | 'sampaguita' | 'fern' | 'minimal' | 'crest';

export function Monogram({
  size = 64,
  variant = 'anahaw',
  showRule = false,
  showDate = false,
  className = '',
}: {
  size?: number;
  variant?: MonogramVariant;
  showRule?: boolean;
  showDate?: boolean;
  className?: string;
}) {
  if (variant === 'crest') {
    return (
      <div className={`inline-flex flex-col items-center ${className}`} aria-label="A and D heraldic crest">
        <HeraldicCrest size={size} showDate={showDate} />
      </div>
    );
  }

  const center =
    variant === 'minimal' ? (
      <span aria-hidden className="inline-block text-brass" style={{ width: size * 0.18, textAlign: 'center' }}>
        ·
      </span>
    ) : (
      <span
        aria-hidden
        className="inline-flex items-center justify-center text-brass"
        style={{ width: size * 0.34, height: size * 0.34 }}
      >
        {variant === 'anahaw' && <AnahawFrond width="100%" height="100%" />}
        {variant === 'sampaguita' && <Sampaguita width="100%" height="100%" />}
        {variant === 'fern' && <FernKoru width="100%" height="100%" />}
      </span>
    );

  return (
    <div className={`inline-flex flex-col items-center ${className}`} aria-label="A and D monogram">
      <div
        className="font-display font-medium text-brass flex items-center"
        style={{ fontSize: size, letterSpacing: '0.04em', lineHeight: 1 }}
      >
        <span>A</span>
        <span className="mx-1 inline-flex items-center" style={{ transform: 'translateY(-6%)' }}>
          {center}
        </span>
        <span>D</span>
      </div>
      {showRule && <span className="mt-3 block h-px w-20 bg-brass" />}
      {showDate && (
        <span className="micro mt-3 text-brass-dark">XVII · XVIII · XIX  ·  APRIL  ·  MMXXVI</span>
      )}
    </div>
  );
}
