'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';
import { content } from '@/lib/content';
import { AnahawFrond, BotanicalDivider, Fern, SectionFlourish } from '@/components/Botanicals';
import { fadeUp } from '@/lib/motion';

export function Story() {
  const [showSoon, setShowSoon] = useState(false);
  return (
    <section id="story" className="relative px-6 py-24 md:py-32" style={{ background: 'var(--cream)' }}>
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <motion.figure {...fadeUp} className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-brass/40 bg-parchment">
            {/* TODO: replace with Aj & Dior pre-wedding photo #1 */}
            <Image
              src={content.photos.story}
              alt="Aj and Dior, in golden afternoon light"
              fill
              sizes="(min-width:768px) 50vw, 100vw"
              className="object-cover"
              priority={false}
            />
          </div>
          {/* Botanical corners */}
          {(['tl', 'tr', 'bl', 'br'] as const).map((p) => (
            <span
              key={p}
              className={`pointer-events-none absolute block h-10 w-10 text-brass ${
                p === 'tl' ? '-left-3 -top-3' :
                p === 'tr' ? '-right-3 -top-3 scale-x-[-1]' :
                p === 'bl' ? '-left-3 -bottom-3 scale-y-[-1]' :
                '-right-3 -bottom-3 scale-x-[-1] scale-y-[-1]'
              }`}
              aria-hidden
            >
              <AnahawFrond width="100%" height="100%" />
            </span>
          ))}
        </motion.figure>

        <div className="flex flex-col gap-6">
          <SectionFlourish />
          <motion.span {...fadeUp} className="micro text-brass-dark">CHAPTER ONE</motion.span>
          <motion.h2 {...fadeUp} className="font-display italic text-display-lg text-forest">Our Story</motion.h2>
          <motion.p {...fadeUp} className="font-body text-body-lg text-ink/85">
            We met in the most unexpected way — in our darkest, heaviest era. And yet, somehow, with each other, life turned warm, peaceful, and full of color. We never quite left each other&apos;s side.
          </motion.p>

          <BotanicalDivider className="my-4 self-start" />

          <motion.h3 {...fadeUp} className="font-display italic text-display-md text-forest">
            And then, by a lake in Kazakhstan…
          </motion.h3>
          <motion.p {...fadeUp} className="font-body text-body-lg text-ink/85">
            On the fourth of December, two thousand and twenty-five, beneath the still, cold sky of Big Almaty Lake, Dior asked Aj a question. Aj said yes.
          </motion.p>

          {/* Proposal reel placeholder */}
          <motion.div {...fadeUp} className="mt-2 max-w-xs">
            {/* TODO: embed Almaty proposal reel */}
            <button
              onClick={() => { setShowSoon(true); setTimeout(() => setShowSoon(false), 2400); }}
              className="group relative block w-full overflow-hidden border border-brass/40 bg-ivory"
              style={{ aspectRatio: '9/16' }}
              aria-label="Play proposal reel"
            >
              <div className="absolute inset-0 grid place-items-center" style={{ background: 'linear-gradient(160deg, var(--cream), var(--fern))' }}>
                <span className="grid h-16 w-16 place-items-center rounded-full border border-brass bg-ivory/80 text-brass transition group-hover:scale-105">
                  <span className="block h-6 w-6">
                    <Fern width="100%" height="100%" />
                  </span>
                </span>
              </div>
              {showSoon && (
                <div className="absolute inset-0 grid place-items-center bg-ink/70 text-cream">
                  <span className="font-display italic text-lg px-6 text-center">Coming soon — the lake, the question, the yes.</span>
                </div>
              )}
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
