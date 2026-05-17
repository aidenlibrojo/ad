'use client';

import Image from 'next/image';
import { useState } from 'react';
import { content } from '@/lib/content';
import { Sprig } from '../Sprig';

export function OurStorySheet() {
  const [showSoon, setShowSoon] = useState(false);
  return (
    <div className="flex flex-col gap-8">
      <figure className="relative">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md border border-brass/40 bg-parchment-deep">
          {/* TODO: replace with Aj & Dior pre-wedding photo #1 */}
          <Image
            src={content.photos.story}
            alt="Aj and Dior, in golden afternoon light"
            fill
            sizes="(min-width:1024px) 600px, 100vw"
            className="object-cover"
          />
        </div>
      </figure>

      <div className="flex flex-col gap-4">
        <span className="micro text-moss">CHAPTER ONE</span>
        <h3 className="font-display italic text-display-md text-ink">How we found each other</h3>
        <p className="font-body text-body-lg text-ink-soft">
          We met in the most unexpected way — in our darkest, heaviest era. And yet, somehow, with each other, life turned warm, peaceful, and full of color. We never quite left each other&apos;s side.
        </p>
      </div>

      <span aria-hidden className="self-center">
        <span className="block h-14 w-14"><Sprig variant="sampaguita" tone="moss" width="100%" height="100%" /></span>
      </span>

      <div className="flex flex-col gap-4">
        <h3 className="font-display italic text-display-md text-ink">And then, by a lake in Kazakhstan…</h3>
        <p className="font-body text-body-lg text-ink-soft">
          On the fourth of December, two thousand and twenty-five, beneath the still, cold sky of Big Almaty Lake, Dior asked Aj a question. Aj said yes.
        </p>

        {/* Proposal reel placeholder */}
        <div className="mt-2 max-w-xs">
          {/* TODO: embed Almaty proposal reel */}
          <button
            onClick={() => { setShowSoon(true); setTimeout(() => setShowSoon(false), 2400); }}
            className="group relative block w-full overflow-hidden rounded-md border border-brass/40 bg-capiz"
            style={{ aspectRatio: '9/16' }}
            aria-label="Play proposal reel"
          >
            <span className="absolute inset-0 grid place-items-center" style={{ background: 'linear-gradient(160deg, var(--capiz), var(--fern))' }}>
              <span className="grid h-14 w-14 place-items-center rounded-full bg-capiz/90 text-forest shadow-sm transition group-hover:scale-105">
                <svg width="18" height="18" viewBox="0 0 14 14" fill="currentColor" aria-hidden><path d="M3 2 L12 7 L3 12 Z" /></svg>
              </span>
            </span>
            {showSoon && (
              <span className="absolute inset-0 grid place-items-center bg-ink/70 text-parchment">
                <span className="font-display italic text-base px-6 text-center">Coming soon — the lake, the question, the yes.</span>
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
