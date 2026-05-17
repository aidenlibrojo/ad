'use client';

import { useState, useEffect } from 'react';

const LINKS = [
  { href: '#story', label: 'Our Story' },
  { href: '#details', label: 'Details' },
  { href: '#rsvp', label: 'RSVP' },
  { href: '#faq', label: 'FAQ' },
];

export function TopNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled ? 'bg-cream/85 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:py-4">
        <a href="#top" className="font-script text-xl text-ink">A &amp; D</a>

        {/* desktop links */}
        <ul className="hidden gap-7 sm:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="micro text-graphite hover:text-ember transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* mobile toggle */}
        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="sm:hidden grid h-9 w-9 place-items-center text-ink"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.4">
            {open ? (
              <>
                <line x1="2" y1="2" x2="18" y2="12" />
                <line x1="18" y1="2" x2="2" y2="12" />
              </>
            ) : (
              <>
                <line x1="2" y1="3" x2="18" y2="3" />
                <line x1="2" y1="7" x2="18" y2="7" />
                <line x1="2" y1="11" x2="18" y2="11" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* mobile sheet */}
      {open && (
        <div className="sm:hidden border-t border-sienna/20 bg-cream/95 backdrop-blur-sm">
          <ul className="flex flex-col px-5 py-4">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="block py-3 micro text-graphite hover:text-ember"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
