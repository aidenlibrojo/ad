'use client';

import { content } from '@/lib/content';
import { downloadICS } from '@/lib/ics';
import { Sprig } from '../Sprig';
import type { SprigVariant } from '@/lib/content';

const sprigByIndex: SprigVariant[] = ['anahaw', 'calla', 'anthurium', 'ti', 'asparagus'];

export function WeekendSheet() {
  return (
    <div className="flex flex-col gap-6">
      <p className="font-body text-ink-soft text-body-lg">
        Three days in the highlands, five gatherings. The full arc, in order.
      </p>
      <ol className="flex flex-col gap-6">
        {content.events.map((e, i) => {
          const dress = content.dressCodes.find((d) => d.id === e.dressCodeId);
          const onAdd = () =>
            downloadICS({
              title: e.title,
              description: e.description,
              location: `${e.venue}, ${e.address}`,
              startISO: e.startTimeISO,
              endISO: e.endTimeISO,
              dateFallbackISO: e.dateISO,
            });
          return (
            <li key={e.id} className="relative overflow-hidden rounded-md border border-brass/35 bg-capiz/70 p-5">
              <span aria-hidden className="pointer-events-none absolute -right-3 -top-3 block h-24 w-24">
                <Sprig variant={sprigByIndex[i % sprigByIndex.length]} tone="moss" width="100%" height="100%" />
              </span>
              <div className="flex flex-col gap-1">
                <span className="micro text-moss">{e.dateLabel}</span>
                <h4 className="font-display italic text-display-md text-ink leading-tight">{e.title}</h4>
                <div className="font-display text-xl text-forest">{e.time}</div>
                <div className="font-display italic text-ink-soft">{e.venue}</div>
                {dress && (
                  <span className="mt-1 inline-flex w-fit items-center gap-2 rounded-full border border-brass/40 bg-parchment/70 px-3 py-1 micro text-moss">
                    {dress.name}
                  </span>
                )}
                <p className="mt-3 font-body text-ink-soft/95">{e.description}</p>
                <div className="mt-3">
                  <button onClick={onAdd} className="sage-link micro">
                    Add to calendar
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
