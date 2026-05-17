'use client';

import { useEffect, useState } from 'react';

function diff(target: number) {
  const now = Date.now();
  let ms = Math.max(0, target - now);
  const d = Math.floor(ms / 86400000); ms -= d * 86400000;
  const h = Math.floor(ms / 3600000); ms -= h * 3600000;
  const m = Math.floor(ms / 60000); ms -= m * 60000;
  const s = Math.floor(ms / 1000);
  return { d, h, m, s };
}

export function CountdownTimer({ targetISO }: { targetISO: string }) {
  const target = new Date(targetISO).getTime();
  const [t, setT] = useState<{ d: number; h: number; m: number; s: number } | null>(null);

  useEffect(() => {
    setT(diff(target));
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const fmt = (n: number) => n.toString().padStart(2, '0');
  const display = t ?? { d: 0, h: 0, m: 0, s: 0 };

  return (
    <div className="flex flex-col items-center gap-2 text-moss">
      <div className="flex items-baseline gap-3 font-display text-2xl md:text-3xl" aria-live="polite">
        <Unit n={display.d} label="D" />
        <span className="opacity-60">·</span>
        <Unit n={display.h} label="H" />
        <span className="opacity-60">·</span>
        <Unit n={display.m} label="M" />
        <span className="opacity-60">·</span>
        <Unit n={display.s} label="S" />
      </div>
      <span className="font-display italic text-sm text-moss/80">until we say yes</span>
    </div>
  );
}

function Unit({ n, label }: { n: number; label: string }) {
  return (
    <span className="inline-flex items-baseline gap-1">
      <span className="tabular-nums tracking-wider">{n.toString().padStart(2, '0')}</span>
      <span className="micro text-brass-dark">{label}</span>
    </span>
  );
}
