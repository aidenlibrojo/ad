'use client';

import { Monogram } from '../Monogram';
import { WaxSeal } from '../WaxSeal';

export function ThankYouSheet() {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <Monogram variant="crest" size={56} />
      <h3 className="font-display italic text-display-md text-ink">Until April.</h3>
      <WaxSeal size={72} />
      <p className="font-display italic text-body-lg text-ink-soft max-w-md">
        Thank you for reading every word. We cannot wait to look up and find your face in the crowd. With love and quiet anticipation,
      </p>
      <p className="font-display italic text-display-md text-ink">Aj &amp; Dior</p>
      <span aria-hidden className="block h-px w-24 bg-brass/60" />
      <footer className="micro text-moss">
        ajanddior.com · the seventeenth, eighteenth &amp; nineteenth of april, MMXXVI
      </footer>
    </div>
  );
}
