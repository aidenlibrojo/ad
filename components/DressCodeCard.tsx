'use client';

import { motion } from 'framer-motion';
import type { DressCode } from '@/lib/content';
import { fadeUp } from '@/lib/motion';
import { AnahawFrond, Fern, Monstera } from './Botanicals';
import { EngravedFrame } from './EngravedFrame';

const motifs = [AnahawFrond, Fern, Monstera, AnahawFrond, Fern];

export function DressCodeCard({ code, index }: { code: DressCode; index: number }) {
  const Motif = motifs[index % motifs.length];
  return (
    <motion.div
      id={`attire-${code.id}`}
      {...fadeUp}
      className="transition-shadow duration-300 ease-out-quint hover:shadow-md"
    >
      <EngravedFrame variant="section" tone="gilt" showCap={false}>
        <div className="flex flex-col gap-4 bg-ivory/70">
          <div
            className="grid h-44 place-items-center rounded-sm border border-gilt/30"
            style={{ background: 'linear-gradient(160deg, var(--cream), var(--fern))' }}
          >
            <div className="flex flex-col items-center text-moss">
              <span className="block h-14 w-14 text-sage">
                <Motif width="100%" height="100%" />
              </span>
              <span className="mt-2 font-display italic text-lg text-forest text-center px-3">{code.name}</span>
            </div>
          </div>
          <h3 className="font-display italic text-display-md text-forest leading-tight">{code.name}</h3>
          <div>
            <span className="micro text-brass-dark">Recommended palette</span>
            <div className="mt-2 flex gap-2">
              {code.palette.map((c) => (
                <span
                  key={c}
                  className="relative block h-7 w-7 rounded-full border border-gilt/70"
                  style={{
                    background: c,
                    boxShadow:
                      'inset 0 0 0 2px rgba(250,246,238,0.18), inset 0 -2px 4px rgba(0,0,0,0.25), 0 1px 2px rgba(60,30,20,0.15)',
                  }}
                  title={c}
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-full opacity-30 mix-blend-overlay"
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='1.4' numOctaves='2'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.8 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
                    }}
                  />
                </span>
              ))}
            </div>
          </div>
          <ul className="font-display italic text-ink/85 flex flex-col gap-1.5">
            {code.notes.map((n) => (
              <li key={n} className="flex gap-2">
                <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-gilt" />
                <span>{n}</span>
              </li>
            ))}
          </ul>
          {code.dontWear && (
            <p className="font-display italic text-ember text-sm">{code.dontWear}</p>
          )}
        </div>
      </EngravedFrame>
    </motion.div>
  );
}
