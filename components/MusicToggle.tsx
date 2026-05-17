'use client';

import { useEffect, useRef, useState } from 'react';
import { AnahawFrond } from './Botanicals';
import { content } from '@/lib/content';

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [showTip, setShowTip] = useState(false);

  useEffect(() => {
    const a = new Audio(content.music.src);
    a.loop = true;
    a.volume = content.music.volume;
    a.preload = 'none';
    audioRef.current = a;
    // Probe by HEAD request — gracefully no-op if missing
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
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-8 sm:right-8">
      {showTip && (
        <div className="absolute -top-10 right-0 whitespace-nowrap rounded-sm border border-brass/40 bg-ivory px-3 py-1 text-xs text-ink/80 shadow-sm">
          Audio coming soon
        </div>
      )}
      <button
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? 'Pause music' : 'Play music'}
        className="grid h-14 w-14 place-items-center rounded-full border border-brass bg-ivory/90 text-brass shadow-sm backdrop-blur transition hover:bg-ivory"
      >
        {playing ? (
          <div className="flex items-end gap-0.5" aria-hidden>
            <span className="eq-bar block w-[3px] bg-brass" style={{ height: 8 }} />
            <span className="eq-bar block w-[3px] bg-brass" style={{ height: 8 }} />
            <span className="eq-bar block w-[3px] bg-brass" style={{ height: 8 }} />
          </div>
        ) : (
          <AnahawFrond width={22} height={22} />
        )}
      </button>
    </div>
  );
}
