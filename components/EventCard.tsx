'use client';

import { motion } from 'framer-motion';
import type { WeddingEvent } from '@/lib/content';
import { content } from '@/lib/content';
import { WatercolorPlaceholder } from './WatercolorPlaceholder';
import { EngravedFrame } from './EngravedFrame';
import { DressRibbon } from './svg/EngravedArt';
import { downloadICS } from '@/lib/ics';
import { fadeUp } from '@/lib/motion';

export function EventCard({ event, side = 'left' }: { event: WeddingEvent; side?: 'left' | 'right' }) {
  const dress = content.dressCodes.find((d) => d.id === event.dressCodeId);

  const onAdd = () => {
    downloadICS({
      title: event.title,
      description: event.description,
      location: `${event.venue}, ${event.address}`,
      startISO: event.startTimeISO,
      endISO: event.endTimeISO,
      dateFallbackISO: event.dateISO,
    });
  };

  const onJumpAttire = () => {
    const el = document.getElementById(`attire-${event.dressCodeId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('ring-2', 'ring-gilt');
      setTimeout(() => el.classList.remove('ring-2', 'ring-gilt'), 2000);
    }
  };

  return (
    <motion.article
      {...fadeUp}
      className={`relative transition-all duration-300 ease-out-quint hover:-translate-y-1 ${side === 'right' ? 'md:ml-auto' : ''}`}
    >
      <EngravedFrame variant="event" tone="gilt" showCap={false}>
        <div className="bg-ivory/70 backdrop-blur-sm">
          <WatercolorPlaceholder name={event.venue} />
          <div className="mt-5 flex flex-col gap-2 px-1">
            <span className="micro text-brass-dark">{event.dateLabel}</span>
            <h3 className="font-display italic text-display-md text-forest">{event.title}</h3>
            <div className="font-display text-2xl text-moss">{event.time}</div>
            <div className="font-display italic text-body-lg text-ink/80">{event.venue}</div>
            {dress && (
              <div className="mt-2 w-fit">
                <DressRibbon label={dress.name} />
              </div>
            )}
            <p className="mt-2 font-body text-ink/85">{event.description}</p>
            <div className="mt-3 flex flex-wrap gap-5">
              <button onClick={onAdd} className="brass-link micro text-brass-dark">
                Add to calendar
              </button>
              <button onClick={onJumpAttire} className="brass-link micro text-brass-dark">
                View dress code inspiration
              </button>
            </div>
          </div>
        </div>
      </EngravedFrame>
    </motion.article>
  );
}
