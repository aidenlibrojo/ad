'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Sprig } from './Sprig';
import type { SprigVariant } from '@/lib/content';

/**
 * Full-screen sheet on mobile / centered modal on desktop.
 * - ESC closes
 * - Focus trap inside
 * - Returns focus to opener via parent
 * - URL hash management is handled by the parent.
 */
export function Sheet({
  open,
  onClose,
  title,
  eyebrow,
  sprigVariant = 'olive',
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  sprigVariant?: SprigVariant;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && ref.current) {
        const focusables = ref.current.querySelectorAll<HTMLElement>(
          'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    // Lock body scroll
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Focus the heading
    setTimeout(() => headingRef.current?.focus(), 40);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="sheet-root"
          className="fixed inset-0 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="sheet-title"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute inset-0 cursor-default"
            style={{ background: 'rgba(60,60,45,0.32)', backdropFilter: 'blur(6px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Sheet */}
          <motion.div
            ref={ref}
            initial={reduced ? { opacity: 0 } : { y: '100%', opacity: 0.6 }}
            animate={reduced ? { opacity: 1 } : { y: 0, opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { y: '100%', opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            drag={reduced ? false : 'y'}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.3 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 120 || info.velocity.y > 600) onClose();
            }}
            className="absolute inset-x-0 bottom-0 top-0 mx-auto flex w-full max-w-3xl flex-col overflow-hidden bg-linen lg:inset-8 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2 lg:rounded-lg lg:shadow-2xl"
            style={{ touchAction: 'pan-y' }}
          >
            {/* Header */}
            <div className="relative shrink-0 border-b border-sage/30 bg-linen-deep/50 px-6 pb-5 pt-6 sm:px-8">
              {/* drag handle (mobile) */}
              <span aria-hidden className="mx-auto mb-4 block h-1 w-12 rounded-full bg-sage/60 lg:hidden" />
              <button
                type="button"
                onClick={onClose}
                className="sage-link micro mb-3"
                aria-label="Back to the invitation"
              >
                <span aria-hidden>←</span>
                <span>back to the invitation</span>
              </button>
              <div className="relative flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  {eyebrow && <span className="micro text-sage">{eyebrow}</span>}
                  <h2
                    id="sheet-title"
                    ref={headingRef}
                    tabIndex={-1}
                    className="font-display italic text-display-md text-ink outline-none"
                  >
                    {title}
                  </h2>
                </div>
                <span aria-hidden className="block h-16 w-16 shrink-0 text-olive/60 sm:h-20 sm:w-20">
                  <Sprig variant={sprigVariant} width="100%" height="100%" />
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="relative flex-1 overflow-y-auto px-6 py-8 sm:px-8">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
