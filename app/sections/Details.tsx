'use client';

import { motion } from 'framer-motion';
import { content } from '@/lib/content';
import { FAQAccordion } from '@/components/FAQAccordion';
import { BotanicalDivider, SectionFlourish } from '@/components/Botanicals';
import { fadeUp } from '@/lib/motion';

export function Details() {
  return (
    <section id="details" className="relative px-6 py-24 md:py-32" style={{ background: 'var(--ivory)' }}>
      <div className="mx-auto flex max-w-3xl flex-col gap-12">
        <div className="flex flex-col items-center gap-6 text-center">
          <SectionFlourish />
          <motion.span {...fadeUp} className="micro text-brass-dark">SMALL PRINT, SOFTLY SET</motion.span>
          <motion.h2 {...fadeUp} className="font-display italic text-display-lg text-forest">The Details</motion.h2>
          <BotanicalDivider />
          <SectionFlourish />
        </div>

        <motion.div {...fadeUp}>
          <FAQAccordion items={content.faqs} />
        </motion.div>

        <motion.div {...fadeUp} className="mt-6 flex flex-col items-center gap-2 text-center">
          <span className="block h-px w-24 bg-brass/60" />
          <span className="micro shimmer text-brass">{content.hashtag}</span>
          <span className="block h-px w-24 bg-brass/60" />
        </motion.div>
      </div>
    </section>
  );
}
