'use client';

import { useEffect, useState } from 'react';

const sections = [
  { id: 'overture', label: 'Overture' },
  { id: 'story', label: 'Story' },
  { id: 'invitation', label: 'Invitation' },
  { id: 'weekend', label: 'Weekend' },
  { id: 'attire', label: 'Attire' },
  { id: 'highlands', label: 'Highlands' },
  { id: 'reply', label: 'Reply' },
  { id: 'details', label: 'Details' },
  { id: 'farewell', label: 'Farewell' },
];

export function SideRail() {
  const [active, setActive] = useState('overture');

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <nav
      aria-label="Section navigation"
      className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
    >
      {/* Thin engraved double-line rail */}
      <span aria-hidden className="pointer-events-none absolute left-[6px] top-0 h-full w-px bg-gilt/60" />
      <span aria-hidden className="pointer-events-none absolute left-[10px] top-0 h-full w-px bg-gilt/30" />
      <ul className="relative flex flex-col items-start gap-4 pl-1">
        {sections.map((s) => {
          const isActive = active === s.id;
          return (
            <li key={s.id} className="relative">
              {/* Tiny gilt fleuron dot */}
              <span
                aria-hidden
                className={`absolute -left-[2px] top-1/2 -translate-y-1/2 transition-all ${isActive ? 'opacity-100' : 'opacity-60'}`}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" className="text-gilt" fill="currentColor">
                  <circle cx="7" cy="7" r={isActive ? 2.4 : 1.6} />
                  <circle cx="7" cy="7" r={isActive ? 3.4 : 2.4} fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.7" />
                </svg>
              </span>
              <a
                href={`#${s.id}`}
                className="group flex items-center gap-3 pl-6 text-brass-dark"
              >
                <span
                  className={`micro transition-opacity ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                >
                  {s.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
