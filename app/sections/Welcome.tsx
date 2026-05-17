import { content } from '@/lib/content';
import { Reveal } from '@/components/Reveal';
import { OliveSprig } from '@/components/OliveSprig';

export function Welcome() {
  return (
    <section className="relative overflow-hidden px-6 py-28 sm:py-36 text-center">
      {/* ghosted copperplate watermark */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center font-script text-terracotta"
        style={{
          fontSize: 'clamp(5rem, 18vw, 14rem)',
          opacity: 0.18,
          lineHeight: 1,
        }}
      >
        You Are Invited
      </span>

      <Reveal className="relative mx-auto flex max-w-[560px] flex-col items-center gap-6">
        <span className="micro text-graphite">{content.welcome.eyebrow}</span>
        {content.welcome.paragraphs.map((p, i) => (
          <p key={i} className="font-display italic text-body-lg text-ink">
            {p}
          </p>
        ))}
        <p className="mt-2 font-script text-script-md text-ember">
          {content.welcome.signature}
        </p>
        <OliveSprig size={48} className="mt-2 opacity-80" />
      </Reveal>
    </section>
  );
}
