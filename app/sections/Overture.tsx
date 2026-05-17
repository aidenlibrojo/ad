'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { content } from '@/lib/content';
import { CountdownTimer } from '@/components/CountdownTimer';
import { VineCorner, AnahawFrond, Monstera, Fern } from '@/components/Botanicals';
import { PemberleyLandscape } from '@/components/svg/EngravedArt';
import { EngravedFrame } from '@/components/EngravedFrame';
import { easeOutQuint } from '@/lib/motion';

export function Overture() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: MouseEvent) => {
      if (!ref.current) return;
      const { innerWidth: w, innerHeight: h } = window;
      const x = (e.clientX / w - 0.5) * 12;
      const y = (e.clientY / h - 0.5) * 12;
      ref.current.style.setProperty('--px', `${x}px`);
      ref.current.style.setProperty('--py', `${y}px`);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [reduced]);

  return (
    <section
      id="overture"
      ref={ref}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-24 text-center"
      style={{ background: 'var(--cream)' }}
    >
      {/* Oil-painting landscape backdrop in the lower 60%, soft top-fade */}
      {/* TODO: replace with a hand-painted landscape illustration of the Pemberley-meets-Pantabangan view */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%]" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 30%, black 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 30%, black 100%)',
          }}
        >
          <PemberleyLandscape className="h-full w-full" opacity={0.12} />
        </div>
      </div>

      {/* Botanical corners with parallax drift — denser, etched */}
      <div className="pointer-events-none absolute inset-0 text-shadow-leaf/70" aria-hidden>
        <div className="absolute left-0 top-0 h-44 w-44 md:h-60 md:w-60" style={{ transform: 'translate(var(--px,0), var(--py,0))' }}>
          <EtchedAnahaw />
        </div>
        <div className="absolute right-0 top-0 h-44 w-44 md:h-60 md:w-60" style={{ transform: 'translate(calc(var(--px,0) * -1), var(--py,0)) scaleX(-1)' }}>
          <EtchedMonstera />
        </div>
        <div className="absolute bottom-0 left-0 h-44 w-44 md:h-60 md:w-60" style={{ transform: 'translate(var(--px,0), calc(var(--py,0) * -1))' }}>
          <EtchedFern />
        </div>
        <div className="absolute bottom-0 right-0 h-44 w-44 md:h-60 md:w-60" style={{ transform: 'translate(calc(var(--px,0) * -1), calc(var(--py,0) * -1)) scaleX(-1)' }}>
          <EtchedVine />
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-6">
        <span className="micro text-brass" style={{ letterSpacing: '0.3em' }}>THE WEDDING OF</span>

        <EngravedFrame variant="invitation" tone="gilt" showCap={false} className="bg-cream/40">
          <h1 className="font-display font-light italic text-display-xl text-forest leading-none">
            <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease: easeOutQuint }} className="inline-block">Aj</motion.span>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: easeOutQuint }}
              className="font-script mx-3 inline-block align-middle text-gilt"
              style={{ fontSize: '0.7em', transform: 'translateY(-0.05em)' }}
            >
              &amp;
            </motion.span>
            <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5, ease: easeOutQuint }} className="inline-block">Dior</motion.span>
          </h1>
        </EngravedFrame>

        <span className="block h-px w-32 bg-gilt" />

        <p className="font-display italic text-display-md text-ink/85">
          {`"the seventeenth, eighteenth & nineteenth of April"`}
        </p>

        <span className="micro text-moss">HIGHLAND BALI · PANTABANGAN · NUEVA ECIJA</span>

        <div className="mt-4">
          <CountdownTimer targetISO={content.dates.countdownTargetISO} />
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2 text-brass-dark">
        <span className="block h-12 w-px bg-gilt scroll-cue" />
        <span className="micro">enter</span>
      </div>
    </section>
  );
}

/* --- Denser, etched corner botanicals with crosshatch shading. --- */

function EtchedAnahaw() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M50 95 V52" />
      <path d="M50 52 C 38 40, 22 32, 12 22" />
      <path d="M50 52 C 42 38, 32 26, 22 14" />
      <path d="M50 52 C 50 36, 50 22, 50 8" />
      <path d="M50 52 C 58 38, 68 26, 78 14" />
      <path d="M50 52 C 62 40, 78 32, 88 22" />
      <path d="M50 52 C 46 40, 42 28, 36 18" />
      <path d="M50 52 C 54 40, 58 28, 64 18" />
      <g opacity="0.5" strokeWidth="0.4">
        <line x1="50" y1="60" x2="46" y2="68" />
        <line x1="50" y1="64" x2="46" y2="72" />
        <line x1="50" y1="68" x2="46" y2="76" />
        <line x1="42" y1="46" x2="46" y2="50" />
        <line x1="40" y1="48" x2="44" y2="52" />
        <line x1="58" y1="46" x2="54" y2="50" />
      </g>
    </svg>
  );
}
function EtchedMonstera() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M50 95 C 60 80, 70 70, 80 60 C 90 50, 90 32, 78 22 C 64 12, 46 14, 36 26 C 26 38, 24 56, 32 70 C 38 80, 44 88, 50 95 Z" />
      <path d="M50 90 V 30" />
      <path d="M50 78 C 56 72, 62 66, 70 60" />
      <path d="M50 64 C 56 58, 66 52, 76 48" />
      <path d="M50 50 C 56 44, 64 38, 72 36" />
      <path d="M50 78 C 44 72, 38 66, 30 60" />
      <path d="M50 64 C 44 58, 34 52, 24 48" />
      <g opacity="0.45" strokeWidth="0.4">
        <line x1="36" y1="60" x2="42" y2="66" />
        <line x1="34" y1="64" x2="40" y2="70" />
        <line x1="32" y1="68" x2="38" y2="74" />
      </g>
    </svg>
  );
}
function EtchedFern() {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M50 95 C 48 70, 44 50, 40 32 C 38 22, 36 16, 34 12" />
      {Array.from({ length: 7 }).map((_, i) => {
        const y = 80 - i * 10;
        const len = 8 + i * 2;
        return (
          <g key={i}>
            <path d={`M${50 - i * 0.8} ${y} q -${len} -2 -${len + 2} -6`} />
            <path d={`M${50 + i * 0.8} ${y - 2} q ${len} -2 ${len + 2} -6`} />
          </g>
        );
      })}
    </svg>
  );
}
function EtchedVine() {
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 5 C 20 30, 40 40, 60 50 C 80 60, 95 80, 110 110" />
      <path d="M22 18 q 6 -8 14 -6" />
      <path d="M40 32 q 8 -6 14 -2" />
      <path d="M60 50 q 10 -4 16 2" />
      <path d="M80 70 q 10 -2 14 6" />
      <ellipse cx="30" cy="14" rx="5" ry="2.4" transform="rotate(-20 30 14)" />
      <ellipse cx="48" cy="28" rx="6" ry="2.8" transform="rotate(-10 48 28)" />
      <ellipse cx="70" cy="46" rx="6" ry="3" transform="rotate(10 70 46)" />
      <ellipse cx="90" cy="68" rx="6" ry="3" transform="rotate(25 90 68)" />
      <g opacity="0.45" strokeWidth="0.4">
        <line x1="30" y1="16" x2="32" y2="20" />
        <line x1="48" y1="30" x2="50" y2="34" />
        <line x1="70" y1="48" x2="72" y2="52" />
      </g>
    </svg>
  );
}
