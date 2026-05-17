import React from 'react';

/**
 * Muted seal-red wax seal with A·D embossed.
 * Used on the envelope, the RSVP submit, and sheet footers.
 */
export function WaxSeal({
  size = 96,
  className = '',
  cracked = false,
}: {
  size?: number;
  className?: string;
  cracked?: boolean;
}) {
  if (cracked) {
    // Two halves split apart slightly — used at envelope-open moment
    return (
      <span
        className={`relative inline-block ${className}`}
        style={{ width: size, height: size }}
        aria-hidden
      >
        <SealHalf size={size} side="left" />
        <SealHalf size={size} side="right" />
      </span>
    );
  }
  return (
    <span
      aria-hidden
      className={`wax-seal ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.32 }}
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.04 }}>
        <span>A</span>
        <span style={{ opacity: 0.7, fontSize: '0.7em' }}>·</span>
        <span>D</span>
      </span>
    </span>
  );
}

function SealHalf({ size, side }: { size: number; side: 'left' | 'right' }) {
  const half = size / 2;
  const shift = side === 'left' ? -4 : 4;
  return (
    <span
      style={{
        position: 'absolute',
        top: 0,
        left: side === 'left' ? 0 : half,
        width: half,
        height: size,
        overflow: 'hidden',
        transform: `translate(${shift}px, 2px) rotate(${side === 'left' ? -8 : 8}deg)`,
        transition: 'transform 0.6s cubic-bezier(0.22,1,0.36,1)',
      }}
    >
      <span
        className="wax-seal"
        style={{
          width: size,
          height: size,
          fontSize: size * 0.32,
          position: 'absolute',
          left: side === 'left' ? 0 : -half,
          top: 0,
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.04 }}>
          <span>A</span>
          <span style={{ opacity: 0.7, fontSize: '0.7em' }}>·</span>
          <span>D</span>
        </span>
      </span>
    </span>
  );
}
