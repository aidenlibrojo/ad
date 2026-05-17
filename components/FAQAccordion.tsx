'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Fern } from './Botanicals';
import { Fleuron } from './svg/EngravedArt';

export function FAQAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className="divide-y divide-gilt/25 border-y border-gilt/30">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <li key={it.q}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-moss"
            >
              <span className="font-display italic text-body-lg text-forest">{it.q}</span>
              <span
                className="grid h-7 w-7 shrink-0 place-items-center text-gilt transition-transform duration-500 ease-out-quint"
                style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
              >
                {isOpen ? (
                  <span className="block h-5 w-5">
                    <Fern width="100%" height="100%" />
                  </span>
                ) : (
                  <Fleuron size={20} />
                )}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 font-body text-ink/85">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
