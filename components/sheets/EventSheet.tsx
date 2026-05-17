'use client';

import { content } from '@/lib/content';
import { downloadICS } from '@/lib/ics';
import { Sprig } from '../Sprig';

/**
 * A single-event detail sheet for Ceremony or Reception.
 * Looks up the event by id from content.events.
 */
export function EventSheet({ id }: { id: 'ceremony' | 'reception' }) {
  const e = content.events.find((x) => x.id === id);
  if (!e) return null;
  const dress = content.dressCodes.find((d) => d.id === e.dressCodeId);
  const q = encodeURIComponent(`${e.venue}, ${e.address}`);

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
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="micro text-sage">{e.dateLabel}</span>
        <h3 className="font-display italic text-display-md text-ink leading-tight">{e.title}</h3>
        <div className="font-display text-2xl text-olive">{e.time}</div>
        <div className="font-display italic text-body-lg text-ink-soft">{e.venue}</div>
        <div className="font-body text-ink-soft/95">{e.address}</div>
      </div>

      {dress && (
        <div className="rounded-md border border-sage/35 bg-linen/60 p-4">
          <span className="micro text-sage">DRESS CODE</span>
          <div className="mt-1 font-display italic text-display-md text-ink leading-tight">{dress.name}</div>
          <div className="mt-2 flex gap-2">
            {dress.palette.map((c) => (
              <span key={c} className="block h-5 w-5 rounded-full border border-sage/50" style={{ background: c }} title={c} />
            ))}
          </div>
        </div>
      )}

      <p className="font-body text-body-lg text-ink-soft">{e.description}</p>

      <span aria-hidden className="self-center text-olive/55">
        <span className="block h-10 w-10"><Sprig variant="leaf" width="100%" height="100%" /></span>
      </span>

      <div className="flex flex-wrap gap-4">
        <button onClick={onAdd} className="sage-link micro">Add to calendar</button>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${q}`}
          target="_blank"
          rel="noreferrer"
          className="sage-link micro"
        >
          Directions
        </a>
        {id === 'ceremony' && (
          <span className="micro text-sage/80">livestream link — TODO</span>
        )}
      </div>
    </div>
  );
}
