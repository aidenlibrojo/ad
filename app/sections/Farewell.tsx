'use client';

import { motion } from 'framer-motion';
import { Monogram } from '@/components/Monogram';
import { SectionFlourish } from '@/components/Botanicals';
import { WaxSeal } from '@/components/svg/EngravedArt';
import { fadeUp } from '@/lib/motion';

export function Farewell() {
  return (
    <section id="farewell" className="relative px-6 py-28 md:py-36" style={{ background: 'var(--cream)' }}>
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-8 text-center">
        <motion.div {...fadeUp}>
          <Monogram variant="crest" size={320} showDate />
        </motion.div>

        <SectionFlourish />

        <motion.h2
          {...fadeUp}
          className="font-script text-display-lg text-forest"
          style={{ lineHeight: 1.2 }}
        >
          Until April.
        </motion.h2>

        <motion.div {...fadeUp} aria-hidden>
          <WaxSeal size={72} />
        </motion.div>

        <span className="block h-px w-24 bg-gilt" />

        <motion.p {...fadeUp} className="font-display italic text-body-lg text-ink/85">
          With love and quiet anticipation, Aj &amp; Dior.
        </motion.p>

        <SectionFlourish />

        <footer className="micro text-sage">
          ajanddior.com  ·  the seventeenth, eighteenth &amp; nineteenth of april, MMXXVI
        </footer>
      </div>
    </section>
  );
}
