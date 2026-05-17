'use client';

import { motion } from 'framer-motion';
import { content } from '@/lib/content';
import { RSVPForm } from '@/components/RSVPForm';
import { BotanicalDivider, SectionFlourish } from '@/components/Botanicals';
import { fadeUp } from '@/lib/motion';

export function Reply() {
  return (
    <section id="reply" className="relative px-6 py-24 md:py-32" style={{ background: 'var(--cream)' }}>
      <div className="mx-auto flex max-w-2xl flex-col gap-10">
        <div className="flex flex-col items-center gap-4 text-center">
          <SectionFlourish />
          <motion.h2 {...fadeUp} className="font-script text-display-lg text-forest" style={{ lineHeight: 1.2 }}>Kindly Reply</motion.h2>
          <motion.p {...fadeUp} className="font-display italic text-body-lg text-moss">{content.rsvp.deadlineLabel}</motion.p>
          <BotanicalDivider />
          <SectionFlourish />
        </div>

        <motion.div {...fadeUp}>
          <RSVPForm />
        </motion.div>
      </div>
    </section>
  );
}
