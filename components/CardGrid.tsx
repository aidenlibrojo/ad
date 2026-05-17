'use client';

import { content } from '@/lib/content';
import { Card } from './Card';

export function CardGrid({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-10 sm:pt-16">
      <header className="mb-10 flex flex-col items-center gap-3 text-center sm:mb-14">
        <span className="micro text-sage">AJ &amp; DIOR · APRIL 2026</span>
        <h2 className="font-display italic text-display-md text-ink sm:text-display-lg">
          The Invitation, in pieces
        </h2>
        <p className="max-w-md font-body text-ink-soft/90">
          A small stack of cards. Tap any one to read it in full.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
        {content.cards.map((card, i) => (
          <Card key={card.id} card={card} index={i} onOpen={onOpen} />
        ))}
      </div>
    </div>
  );
}
