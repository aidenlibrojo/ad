'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { content } from '@/lib/content';
import { BotanicalDivider, SectionFlourish } from '@/components/Botanicals';
import { EngravedFrame } from '@/components/EngravedFrame';
import { fadeUp } from '@/lib/motion';

export function Highlands() {
  const q = encodeURIComponent(content.venue.mapsQuery);
  return (
    <section id="highlands" className="relative px-6 py-24 md:py-32" style={{ background: 'var(--cream)' }}>
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="flex flex-col items-center gap-6 text-center">
          <SectionFlourish />
          <motion.span {...fadeUp} className="micro text-brass-dark">THE PLACE</motion.span>
          <motion.h2 {...fadeUp} className="font-display italic text-display-lg text-forest">The Highlands Await</motion.h2>
          <BotanicalDivider />
          <SectionFlourish />
        </div>

        <motion.div {...fadeUp} className="relative w-full">
          <EngravedFrame variant="section" tone="gilt" showCap={false}>
            {/* TODO: replace with custom oil-painting illustration of the Highland Bali landscape */}
            <div className="relative w-full overflow-hidden" style={{ aspectRatio: '16/9' }}>
              <Image
                src={content.photos.highlands}
                alt="The lake and the highlands at Highland Bali"
                fill
                sizes="(min-width:1024px) 70vw, 100vw"
                className="object-cover"
                style={{ filter: 'sepia(0.25) saturate(0.8) contrast(0.95)' }}
              />
            </div>
          </EngravedFrame>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-2">
          <motion.div {...fadeUp} className="flex flex-col gap-4">
            <h3 className="font-display italic text-display-md text-forest">About the Venue</h3>
            <p className="font-body text-ink/85">
              Highland Bali sits in the hills of Pantabangan, about three hours from Manila by way of the SCTEX. There is a lake, a floating gazebo, a ballroom with a high ceiling, and a quiet that feels imported from somewhere older. The trees lean in. The lanterns wait to be lit.
              {/* TODO: replace with the couple's own venue description */}
            </p>
          </motion.div>

          <motion.div {...fadeUp} className="flex flex-col gap-4">
            <h3 className="font-display italic text-display-md text-forest">Where to Stay</h3>
            <div className="flex flex-col gap-3 font-body text-ink/85">
              <div>
                <span className="micro text-brass-dark">Highland Bali (recommended)</span>
                <p>
                  We have arranged a kindly discounted room rate for our guests on the property. Please indicate your preference in your reply.
                  {/* TODO: confirm exact rate and room types */}
                </p>
              </div>
              <div>
                <span className="micro text-brass-dark">Nearby stays</span>
                <p>
                  Happy to suggest one or two nearby options if you prefer to stay off-site.
                  {/* TODO: list 2–3 nearby hotels/resorts with rough distances */}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div {...fadeUp} className="overflow-hidden border border-brass/30">
          <iframe
            title="Highland Bali on Google Maps"
            src={`https://www.google.com/maps?q=${q}&output=embed`}
            className="block h-[420px] w-full"
            loading="lazy"
            style={{ filter: 'sepia(0.2) saturate(0.8)', border: 0 }}
          />
        </motion.div>
      </div>
    </section>
  );
}
