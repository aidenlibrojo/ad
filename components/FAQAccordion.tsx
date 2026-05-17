'use client';

import { useState } from 'react';

export function FAQAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className="divide-y divide-sienna/25 border-y border-sienna/30">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <li key={it.q}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-ember"
            >
              <span className="font-display italic text-body-lg text-ink">{it.q}</span>
              <span
                className="grid h-6 w-6 shrink-0 place-items-center text-sienna transition-transform duration-300 ease-out"
                style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                aria-hidden
              >
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                  <line x1="8" y1="2" x2="8" y2="14" />
                  <line x1="2" y1="8" x2="14" y2="8" />
                </svg>
              </span>
            </button>
            <div
              className="grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out"
              style={{ gridTemplateRows: isOpen ? '1fr' : '0fr', opacity: isOpen ? 1 : 0 }}
              aria-hidden={!isOpen}
            >
              <div className="min-h-0">
                <p className="pb-5 font-body text-graphite/95">{it.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
