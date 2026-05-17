'use client';

import { motion } from 'framer-motion';
import { Monogram } from '@/components/Monogram';
import { Wreath, SectionFlourish } from '@/components/Botanicals';
import { EngravedFrame } from '@/components/EngravedFrame';
import { BannerRibbon, WaxSeal } from '@/components/svg/EngravedArt';
import { fadeUp } from '@/lib/motion';

export function Invitation() {
  return (
    <section id="invitation" className="relative px-6 py-28 md:py-36" style={{ background: 'var(--ivory)' }}>
      <div className="relative mx-auto max-w-3xl">
        <EngravedFrame variant="invitation" tone="gilt">
          <div className="relative flex flex-col items-center text-center">
            <span aria-hidden className="pointer-events-none absolute inset-0 -z-0 text-sage" style={{ opacity: 0.16 }}>
              <Wreath className="h-full w-full" />
            </span>

            <motion.div {...fadeUp} className="relative z-10 flex flex-col items-center gap-7 py-2">
              <Monogram variant="crest" size={220} />

              <div className="mt-2">
                <BannerRibbon text="XVII · XVIII · XIX  APRIL  MMXXVI" width={340} />
              </div>

              <SectionFlourish />

              <span className="micro text-brass-dark" style={{ letterSpacing: '0.3em' }}>WITH HEARTS FULL AND HANDS HELD,</span>

              <h2 className="font-display italic text-display-lg text-forest">Aj &amp; Dior</h2>

              <p className="font-display italic text-body-lg text-ink/85">
                most warmly request the honour of your presence
              </p>

              <p className="font-display italic text-body-lg text-ink/85 max-w-[40ch]">
                at the celebration of their marriage and the beginning of all that follows — a weekend among the highlands, the lake, and the green things.
              </p>

              <div className="flex flex-col gap-2 text-brass-dark">
                <span className="micro" style={{ letterSpacing: '0.28em' }}>THE SEVENTEENTH THROUGH THE NINETEENTH</span>
                <span className="micro" style={{ letterSpacing: '0.28em' }}>OF APRIL</span>
                <span className="micro" style={{ letterSpacing: '0.28em' }}>TWO THOUSAND AND TWENTY-SIX</span>
              </div>

              <div className="flex flex-col gap-1 text-moss">
                <span className="font-display italic text-display-md">Highland Bali</span>
                <span className="micro" style={{ letterSpacing: '0.28em' }}>PANTABANGAN  ·  NUEVA ECIJA</span>
              </div>

              <div className="mt-6" aria-hidden>
                <WaxSeal size={96} />
              </div>
            </motion.div>
          </div>
        </EngravedFrame>
      </div>
    </section>
  );
}
