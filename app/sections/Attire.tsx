'use client';

import { motion } from 'framer-motion';
import { content } from '@/lib/content';
import { DressCodeCard } from '@/components/DressCodeCard';
import { BotanicalDivider, SectionFlourish } from '@/components/Botanicals';
import { fadeUp } from '@/lib/motion';

export function Attire() {
  return (
    <section id="attire" className="relative px-6 py-24 md:py-32" style={{ background: 'var(--ivory)' }}>
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        <div className="flex flex-col items-center gap-6 text-center">
          <SectionFlourish />
          <motion.span {...fadeUp} className="micro text-brass-dark">A NOTE ON CLOTHES</motion.span>
          <motion.h2 {...fadeUp} className="font-display italic text-display-lg text-forest">The Attire</motion.h2>
          <BotanicalDivider />
          <SectionFlourish />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {content.dressCodes.map((c, i) => (
            <DressCodeCard key={c.id} code={c} index={i} />
          ))}
        </div>

        <motion.p {...fadeUp} className="mx-auto max-w-2xl text-center font-display italic text-ink/80">
          Our only wish is that you feel beautiful and a little overdressed. The highlands deserve it. So do you.
        </motion.p>
      </div>
    </section>
  );
}
