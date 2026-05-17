'use client';

import { useEffect, useState } from 'react';
import { content } from '@/lib/content';

function diff(target: number) {
  const now = Date.now();
  const ms = Math.max(0, target - now);
  const days = Math.floor(ms / 86_400_000);
  const hours = Math.floor((ms % 86_400_000) / 3_600_000);
  const minutes = Math.floor((ms % 3_600_000) / 60_000);
  const seconds = Math.floor((ms % 60_000) / 1000);
  return { days, hours, minutes, seconds };
}

export function Countdown() {
  const target = new Date(content.dates.countdownTargetISO).getTime();
  const [t, setT] = useState(() => diff(target));

  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const cells: { label: string; value: number }[] = [
    { label: 'Days', value: t.days },
    { label: 'Hours', value: t.hours },
    { label: 'Minutes', value: t.minutes },
    { label: 'Seconds', value: t.seconds },
  ];

  return (
    <section className="relative px-6 py-24 sm:py-32 text-center">
      <h2 className="font-display uppercase text-display-md tracking-[0.28em] text-ink">
        Until We Say &ldquo;I Do&rdquo;
      </h2>
      <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-10">
        {cells.map((c) => (
          <div key={c.label} className="flex flex-col items-center gap-2">
            <div
              className="font-display text-ember"
              style={{ fontSize: 'clamp(2.6rem, 7vw, 5rem)', lineHeight: 1, fontWeight: 300 }}
            >
              {String(c.value).padStart(2, '0')}
            </div>
            <span className="micro text-graphite">{c.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
