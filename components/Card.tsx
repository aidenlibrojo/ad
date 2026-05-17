'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { CardEntry } from '@/lib/content';
import { Sprig } from './Sprig';

export function Card({
  card,
  index,
  onOpen,
}: {
  card: CardEntry;
  index: number;
  onOpen: (id: string) => void;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(card.id)}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
      animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: reduced ? 0 : index * 0.08 }}
      whileHover={reduced ? undefined : { y: -6 }}
      whileTap={reduced ? undefined : { y: -2, scale: 0.99 }}
      className="paper group relative w-full overflow-hidden rounded-md text-left transition-shadow duration-300 ease-out hover:shadow-card-hover"
      aria-label={`Open ${card.title}`}
    >
      <div className="relative z-10 flex min-h-[210px] flex-col gap-2 p-6 sm:p-7">
        <span className="micro text-moss">{card.eyebrow}</span>
        <h3 className="font-display italic text-[1.7rem] leading-tight text-ink sm:text-3xl">
          {card.title}
        </h3>
        <p className="font-body text-ink-soft/90 max-w-[36ch]">{card.preview}</p>
        <span className="mt-auto pt-4 inline-flex items-center gap-2 font-display italic text-moss group-hover:text-forest transition-colors">
          <span>open</span>
          <span
            aria-hidden
            className="block h-px w-6 bg-earth/50 transition-all duration-300 group-hover:w-12 group-hover:bg-anthurium"
          />
          <span aria-hidden>→</span>
        </span>
      </div>

      {/* Sprig in the corner — larger, more prominent, sways on hover */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -right-2 -top-2 z-0"
        style={{ width: 120, height: 130, transformOrigin: '90% 10%' }}
        whileHover={reduced ? undefined : { rotate: 2 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Sprig variant={card.sprigVariant} tone="moss" width="100%" height="100%" />
      </motion.span>

      {/* Subtle corner curl shadow */}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 z-10 h-12 w-12"
        style={{
          background:
            'linear-gradient(135deg, transparent 50%, rgba(80,55,30,0.10) 60%, rgba(80,55,30,0.20) 100%)',
        }}
      />
    </motion.button>
  );
}
