'use client';

import { content } from '@/lib/content';

// One tropical-jewel accent dot per dress-code card. The four accent
// colours are rotated; one repeats across the fifth card.
const ACCENTS: string[] = [
  'var(--fuchsia)',
  'var(--marigold)',
  'var(--emerald)',
  'var(--coral)',
  'var(--fuchsia)',
];

export function AttireSheet() {
  return (
    <div className="flex flex-col gap-7">
      <p className="font-body text-body-lg text-ink-soft">
        Five gatherings, five dress codes. Our only wish is that you feel beautiful and a little overdressed.
      </p>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {content.dressCodes.map((code, i) => {
          const accent = ACCENTS[i % ACCENTS.length];
          return (
            <article key={code.id} id={`attire-${code.id}`} className="rounded-md border border-earth/30 bg-ivory/70 p-5">
              <span className="micro inline-flex items-center gap-2 text-moss">
                <span
                  aria-hidden
                  className="block h-2.5 w-2.5 rounded-full"
                  style={{ background: accent, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.18)' }}
                />
                {code.name.toUpperCase()}
              </span>
              <h4 className="mt-2 font-display italic text-[1.4rem] leading-tight text-ink">{code.name}</h4>
              <div className="mt-3">
                <span className="micro text-moss">PALETTE</span>
                <div className="mt-2 flex gap-2">
                  {code.palette.map((c) => (
                    <span
                      key={c}
                      className="block h-6 w-6 rounded-full border border-earth/40"
                      style={{ background: c }}
                      title={c}
                    />
                  ))}
                </div>
              </div>
              <ul className="mt-4 flex flex-col gap-1.5 font-display italic text-ink-soft">
                {code.notes.map((n) => (
                  <li key={n} className="flex gap-2">
                    <span aria-hidden className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-forest" />
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
              {code.dontWear && (
                <p className="mt-3 font-display italic text-anthurium text-sm">{code.dontWear}</p>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
