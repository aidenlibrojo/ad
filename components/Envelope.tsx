'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Sprig } from './Sprig';
import { WaxSeal } from './WaxSeal';

/**
 * Sage/olive linen envelope filling the phone screen.
 * Tapping it triggers the open animation: flap lifts, seal cracks, contents
 * slide up. The animation is wholly owned by the parent — this component
 * just renders the visual state per the `open` prop.
 */
export function Envelope({
  open,
  onOpen,
}: {
  open: boolean;
  onOpen: () => void;
}) {
  const reduced = useReducedMotion();

  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={open}
      aria-label="Open the invitation"
      className="group relative block w-full max-w-[360px] focus:outline-none"
      style={{ aspectRatio: '5/7' }}
    >
      {/* Outer linen shadow / surface beneath envelope */}
      <span
        aria-hidden
        className="absolute -inset-4 rounded-sm"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(80,75,55,0.18), transparent 70%)',
        }}
      />

      {/* Envelope back (the body that holds the contents) */}
      <span
        aria-hidden
        className="absolute inset-0 rounded-sm overflow-hidden"
        style={{
          background:
            'linear-gradient(155deg, #9FAA84 0%, #8B987A 50%, #7A8769 100%)',
          boxShadow:
            'inset 0 0 0 1px rgba(0,0,0,0.10), 0 12px 28px -10px rgba(60,70,40,0.40), 0 4px 12px -4px rgba(60,70,40,0.25)',
        }}
      >
        {/* linen weave on the envelope */}
        <span
          className="absolute inset-0"
          style={{
            opacity: 0.22,
            mixBlendMode: 'multiply',
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.20 0 0 0 0 0.22 0 0 0 0 0.15 0 0 0 0.9 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          }}
        />
        {/* Embossed monogram */}
        <span
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display italic text-linen/70"
          style={{ fontSize: 'clamp(2.4rem, 9vw, 3.4rem)', letterSpacing: '0.08em', textShadow: '0 1px 0 rgba(255,255,255,0.18), 0 -1px 0 rgba(0,0,0,0.18)' }}
        >
          A · D
        </span>
      </span>

      {/* Envelope flap — sits on top, rotates open on tap */}
      <motion.span
        aria-hidden
        className="absolute left-0 right-0 top-0 origin-top"
        style={{ height: '58%', transformStyle: 'preserve-3d', perspective: 800 }}
        animate={
          reduced
            ? { opacity: open ? 0 : 1 }
            : { rotateX: open ? -170 : 0, y: open ? -8 : 0 }
        }
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <span
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(165deg, #A7B28E 0%, #93A07C 60%, #7E8B68 100%)',
            clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)',
            boxShadow: 'inset 0 -2px 6px rgba(0,0,0,0.15)',
          }}
        />
        {/* linen on flap */}
        <span
          className="absolute inset-0"
          style={{
            clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)',
            opacity: 0.25,
            mixBlendMode: 'multiply',
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.20 0 0 0 0 0.22 0 0 0 0 0.15 0 0 0 0.9 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          }}
        />
        {/* Olive sprig drape on the flap, upper corner */}
        <span
          className="pointer-events-none absolute -left-2 -top-2 text-olive/70"
          style={{ width: '46%', height: '46%' }}
        >
          <Sprig variant="olive" width="100%" height="100%" />
        </span>
      </motion.span>

      {/* Wax seal sits at the tip of the flap, splitting on open */}
      <motion.span
        aria-hidden
        className="absolute left-1/2 top-[58%]"
        style={{ x: '-50%', y: '-50%' }}
        animate={reduced ? { opacity: open ? 0 : 1 } : { y: open ? 'calc(-50% + 8px)' : '-50%', scale: open ? 0.96 : 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <WaxSeal size={88} cracked={open && !reduced} />
      </motion.span>

      {/* Tap-to-open prompt */}
      {!open && (
        <span className="pointer-events-none absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap micro text-olive/90 soft-pulse">
          tap to open
        </span>
      )}
    </button>
  );
}
