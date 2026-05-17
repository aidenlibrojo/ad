import React from 'react';

/**
 * Earth-toned (capiz-tinted) wax seal with A·D embossed and a tiny
 * sampaguita bud between the letters.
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
      <SealMark size={size} />
    </span>
  );
}

function SealMark({ size }: { size: number }) {
  // A · D with a sampaguita bud as the separator
  const budSize = size * 0.13;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.05 }}>
      <span>A</span>
      <span
        aria-hidden
        style={{
          display: 'inline-grid',
          placeItems: 'center',
          width: budSize,
          height: budSize,
        }}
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
        fill="rgba(245,239,224,0.85)"
        stroke="rgba(40,25,15,0.6)"
        strokeWidth="0.6"
      />
      <circle cx="0" cy="-4" r="0.9" fill="rgba(201,168,90,0.85)" />
    </svg>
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
        <SealMark size={size} />
      </span>
    </span>
  );
}
