'use client';

import { useEffect, useRef, useState } from 'react';
import { content } from '@/lib/content';

/**
 * Pill-shaped media bar with three icons:
 *   ▶ play (music), ♪ note (song title toggle), tiny image icon (gallery hint)
 * Wires into the same audio probe that MusicToggle used.
 */
export function MediaBar() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [showTip, setShowTip] = useState(false);
  const [showSong, setShowSong] = useState(false);

  useEffect(() => {
    const a = new Audio(content.music.src);
    a.loop = true;
    a.volume = content.music.volume;
    a.preload = 'none';
    audioRef.current = a;
    fetch(content.music.src, { method: 'HEAD' })
      .then((r) => setAvailable(r.ok))
      .catch(() => setAvailable(false));
    return () => {
      a.pause();
    };
  }, []);

  const toggle = async () => {
    if (!audioRef.current) return;
    if (!available) {
      setShowTip(true);
      setTimeout(() => setShowTip(false), 2000);
      return;
    }
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch {
        setShowTip(true);
        setTimeout(() => setShowTip(false), 2000);
      }
    }
  };

  return (
    <div className="relative flex flex-col items-center gap-2">
      <div
        role="group"
        aria-label="Media"
        className="flex items-center gap-1 rounded-full border border-sage/40 bg-linen/85 px-2 py-1.5 backdrop-blur"
        style={{ boxShadow: '0 4px 14px -6px rgba(60,60,45,0.25)' }}
      >
        <button
          type="button"
          onClick={toggle}
          aria-pressed={playing}
          aria-label={playing ? 'Pause music' : 'Play music'}
          className="grid h-9 w-9 place-items-center rounded-full text-olive transition hover:bg-sage/15"
        >
          {playing ? (
            <span className="flex items-end gap-0.5" aria-hidden>
              <span className="eq-bar block w-[2.5px] bg-olive" style={{ height: 8 }} />
              <span className="eq-bar block w-[2.5px] bg-olive" style={{ height: 8 }} />
              <span className="eq-bar block w-[2.5px] bg-olive" style={{ height: 8 }} />
            </span>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden fill="currentColor">
              <path d="M3 2 L12 7 L3 12 Z" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={() => setShowSong((v) => !v)}
          aria-label="Show song title"
          aria-pressed={showSong}
          className="grid h-9 w-9 place-items-center rounded-full text-olive transition hover:bg-sage/15"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 11 V3 L11 2 V10" />
            <circle cx="4" cy="11" r="1.5" fill="currentColor" />
            <circle cx="10" cy="10" r="1.5" fill="currentColor" />
          </svg>
        </button>

        <a
          href="#our-story"
          aria-label="Browse gallery"
          className="grid h-9 w-9 place-items-center rounded-full text-olive transition hover:bg-sage/15"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="1.5" y="2.5" width="11" height="9" rx="1" />
            <circle cx="5" cy="6" r="1" />
            <path d="M2 11 L6 7 L9 10 L12 7" />
          </svg>
        </a>
      </div>

      {(showSong || showTip) && (
        <span className="micro text-sage/90">
          {showTip ? 'audio coming soon' : content.music.title}
        </span>
      )}
    </div>
  );
}
