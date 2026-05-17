import { content } from '@/lib/content';
import { Reveal } from '@/components/Reveal';
import { OliveSprig } from '@/components/OliveSprig';

export function OurStory() {
  return (
    <section id="story" className="relative px-6 py-24 sm:py-32 text-center">
      <Reveal className="mx-auto flex max-w-[600px] flex-col items-center gap-7">
        <h2 className="font-display uppercase text-display-md tracking-[0.28em] text-ink">
          Our Story
        </h2>
        {content.story.paragraphs.map((p, i) => (
          <p key={i} className="font-display italic text-body-lg text-graphite">
            {p}
          </p>
        ))}
        <OliveSprig size={56} className="mt-4 opacity-80" />
      </Reveal>
    </section>
  );
}
