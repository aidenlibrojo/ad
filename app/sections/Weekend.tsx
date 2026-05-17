'use client';

import { motion } from 'framer-motion';
import { content } from '@/lib/content';
import { EventCard } from '@/components/EventCard';
import { VineTimeline, BotanicalDivider, SectionFlourish } from '@/components/Botanicals';
import { fadeUp } from '@/lib/motion';

export function Weekend() {
  return (
    <section id="weekend" className="relative px-6 py-24 md:py-32" style={{ background: 'var(--cream)' }}>
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 text-center">
        <SectionFlourish />
        <motion.span {...fadeUp} className="micro text-brass-dark">THREE DAYS, FIVE GATHERINGS</motion.span>
        <motion.h2 {...fadeUp} className="font-display italic text-display-lg text-forest">The Weekend</motion.h2>
        <BotanicalDivider />
        <SectionFlourish />

        <div className="relative w-full">
          {/* Vine on desktop */}
          <span aria-hidden className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-10 -translate-x-1/2 text-sage md:block" style={{ opacity: 0.45 }}>
            <VineTimeline className="h-full w-full" />
          </span>

          <ol className="flex flex-col gap-12 md:gap-16">
            {content.events.map((e, i) => (
              <li key={e.id} className="md:grid md:grid-cols-2 md:gap-12">
                {i % 2 === 0 ? (
                  <>
                    <EventCard event={e} side="left" />
                    <div className="hidden md:block" />
                  </>
                ) : (
                  <>
                    <div className="hidden md:block" />
                    <EventCard event={e} side="right" />
                  </>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
