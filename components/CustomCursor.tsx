'use client';

import { useEffect, useRef, useState } from 'react';
import { AnahawFrond } from './Botanicals';

export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (mq.matches || isCoarse) return;
    setActive(true);
    document.documentElement.classList.add('custom-cursor-active');

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const tick = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      if (ref.current) {
        ref.current.style.transform = `translate(${x - 8}px, ${y - 8}px)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, []);

  if (!active) return null;
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] text-brass"
      style={{ width: 16, height: 16, mixBlendMode: 'multiply' }}
    >
      <AnahawFrond width={16} height={16} />
    </div>
  );
}
