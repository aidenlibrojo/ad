'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Simple intersection-observer fade-in wrapper.
 * Adds `is-visible` class once the element enters the viewport.
 */
export function Reveal({
  children,
  className = '',
  as: Tag = 'div',
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
  delayMs?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            if (delayMs > 0) setTimeout(() => setVisible(true), delayMs);
            else setVisible(true);
            io.disconnect();
          }
        }
      },
      { rootMargin: '-60px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delayMs]);

  const TagAny = Tag as any;
  return (
    <TagAny ref={ref} className={`enter ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </TagAny>
  );
}
