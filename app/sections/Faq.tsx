import { content } from '@/lib/content';
import { FAQAccordion } from '@/components/FAQAccordion';
import { Reveal } from '@/components/Reveal';

export function Faq() {
  return (
    <section id="faq" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <Reveal className="mb-10 text-center">
          <h2 className="font-display uppercase text-display-md tracking-[0.28em] text-ink">
            The Details
          </h2>
        </Reveal>
        <Reveal>
          <FAQAccordion items={content.faqs} />
        </Reveal>
        <Reveal className="mt-12 flex flex-col items-center gap-2 text-center">
          <span className="micro text-graphite">Questions</span>
          <a href={`mailto:${content.rsvp.contactEmail}`} className="font-display italic text-ember">
            {content.rsvp.contactEmail}
          </a>
          <span className="mt-3 micro text-sienna">{content.hashtag}</span>
        </Reveal>
      </div>
    </section>
  );
}
