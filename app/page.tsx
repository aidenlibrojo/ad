'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { content, type CardEntry } from '@/lib/content';
import { Envelope } from '@/components/Envelope';
import { CardGrid } from '@/components/CardGrid';
import { Sheet } from '@/components/Sheet';
import { MediaBar } from '@/components/MediaBar';
import { OurStorySheet } from '@/components/sheets/OurStorySheet';
import { WeekendSheet } from '@/components/sheets/WeekendSheet';
import { EventSheet } from '@/components/sheets/EventSheet';
import { DetailsSheet } from '@/components/sheets/DetailsSheet';
import { ThankYouSheet } from '@/components/sheets/ThankYouSheet';

// Heavier sheets — lazy-loaded
const StaySheet = dynamic(() => import('@/components/sheets/StaySheet').then((m) => m.StaySheet), { ssr: false });
const AttireSheet = dynamic(() => import('@/components/sheets/AttireSheet').then((m) => m.AttireSheet), { ssr: false });
const ReplySheet = dynamic(() => import('@/components/sheets/ReplySheet').then((m) => m.ReplySheet), { ssr: false });

const VALID_IDS = new Set(content.cards.map((c) => c.id));

export default function Page() {
  const reduced = useReducedMotion();
  const [opened, setOpened] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  // On mount, if URL has a card hash, open envelope + that sheet
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && VALID_IDS.has(hash)) {
      setOpened(true);
      setActiveId(hash);
    }
    const onHash = () => {
      const h = window.location.hash.replace('#', '');
      if (h && VALID_IDS.has(h)) {
        setOpened(true);
        setActiveId(h);
      } else if (!h) {
        setActiveId(null);
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const openEnvelope = useCallback(() => {
    setOpened(true);
  }, []);

  const openCard = useCallback((id: string) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setActiveId(id);
    history.pushState(null, '', `#${id}`);
  }, []);

  const closeSheet = useCallback(() => {
    setActiveId(null);
    if (window.location.hash) history.pushState(null, '', window.location.pathname);
    setTimeout(() => lastTriggerRef.current?.focus(), 50);
  }, []);

  const active: CardEntry | undefined = activeId
    ? content.cards.find((c) => c.id === activeId)
    : undefined;

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.section
            key="envelope"
            className="relative flex min-h-screen flex-col items-center justify-center px-6 py-12"
            initial={{ opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col items-center gap-5 sm:gap-7">
              <header className="flex flex-col items-center gap-1 text-center">
                <span className="font-display italic text-display-md text-ink">
                  Aj &amp; Dior
                </span>
                <span className="micro text-anthurium">17 · 18 · 19 APRIL 2026</span>
              </header>

              <Envelope open={false} onOpen={openEnvelope} />

              <div className="pt-14">
                <MediaBar />
              </div>
            </div>
          </motion.section>
        ) : (
          <motion.section
            key="cards"
            className="relative"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            <header className="px-6 pt-10 sm:pt-14 flex flex-col items-center gap-3 text-center">
              <span className="font-display italic text-display-md text-ink">Aj &amp; Dior</span>
              <span className="micro text-anthurium">17 · 18 · 19 APRIL 2026 · HIGHLAND BALI</span>
              <div className="pt-3"><MediaBar /></div>
            </header>
            <CardGrid onOpen={openCard} />
          </motion.section>
        )}
      </AnimatePresence>

      <Sheet
        open={!!active}
        onClose={closeSheet}
        title={active?.title ?? ''}
        eyebrow={active?.eyebrow}
        sprigVariant={active?.sprigVariant}
      >
        {active?.id === 'our-story' && <OurStorySheet />}
        {active?.id === 'weekend' && <WeekendSheet />}
        {active?.id === 'ceremony' && <EventSheet id="ceremony" />}
        {active?.id === 'reception' && <EventSheet id="reception" />}
        {active?.id === 'stay' && <StaySheet />}
        {active?.id === 'attire' && <AttireSheet />}
        {active?.id === 'details' && <DetailsSheet />}
        {active?.id === 'reply' && <ReplySheet />}
        {active?.id === 'thank-you' && <ThankYouSheet />}
      </Sheet>
    </main>
  );
}
