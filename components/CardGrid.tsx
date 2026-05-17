'use client';

import { content } from '@/lib/content';
import { Card } from './Card';

export function CardGrid({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <div
      className="relative mx-auto w-full px-6 pb-24 pt-10 sm:pt-16"
      style={{
        background:
          'radial-gradient(ellipse at center, rgba(110,42,36,0.04) 0%, transparent 45%, rgba(20,12,4,0.32) 100%), var(--earth)',
      }}
    >
      {/* aged-cloth weave on the herbarium surface */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: 0.06,
          mixBlendMode: 'overlay',
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='280' height='280'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.92 0 0 0 0 0.86 0 0 0 0 0.70 0 0 0 0.75 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />
      <div className="relative mx-auto max-w-6xl">
        <header className="mb-10 flex flex-col items-center gap-3 text-center sm:mb-14">
          <span className="micro text-ivory/70">AJ &amp; DIOR · APRIL 2026</span>
          <h2 className="font-display italic text-display-md text-ivory sm:text-display-lg">
            The Invitation, in pieces
          </h2>
          <p className="max-w-md font-body text-ivory/80">
            A small stack of cards. Tap any one to read it in full.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
          {content.cards.map((card, i) => (
            <Card key={card.id} card={card} index={i} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </div>
  );
}
