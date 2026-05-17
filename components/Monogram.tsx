import React from 'react';

/**
 * Aj & Dior monogram — A · D in copperplate (Pinyon Script).
 */
export function Monogram({
  size = 40,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center font-script text-ink ${className}`}
      style={{ fontSize: size, letterSpacing: '0.04em', lineHeight: 1 }}
      aria-label="A and D"
    >
      A &middot; D
    </span>
  );
}
