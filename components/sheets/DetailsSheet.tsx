'use client';

import { content } from '@/lib/content';
import { FAQAccordion } from '../FAQAccordion';

export function DetailsSheet() {
  return (
    <div className="flex flex-col gap-7">
      <FAQAccordion items={content.faqs} />

      <div className="flex flex-col items-center gap-2 text-center">
        <span aria-hidden className="block h-px w-20 bg-brass/60" />
        <span className="micro text-forest">{content.hashtag}</span>
        <span aria-hidden className="block h-px w-20 bg-brass/60" />
      </div>

      <div className="flex flex-col items-center gap-1 text-center">
        <span className="micro text-moss">QUESTIONS</span>
        <a href={`mailto:${content.rsvp.contactEmail}`} className="sage-link font-display italic">
          {content.rsvp.contactEmail}
        </a>
      </div>
    </div>
  );
}
