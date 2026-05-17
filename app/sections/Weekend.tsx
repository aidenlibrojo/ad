import Image from 'next/image';
import { content } from '@/lib/content';
import { Reveal } from '@/components/Reveal';

export function Weekend() {
  return (
    <section id="details" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-14 text-center">
          <h2 className="font-display uppercase text-display-md tracking-[0.28em] text-ink">
            The Weekend
          </h2>
          <p className="mt-4 font-display italic text-body-lg text-graphite">
            Three days in the highlands, five gatherings.
          </p>
        </Reveal>

        <ol className="flex flex-col gap-14">
          {content.events.map((e, i) => {
            const dress = content.dressCodes.find((d) => d.id === e.dressCodeId);
            const reversed = i % 2 === 1;
            return (
              <Reveal key={e.id} as="li">
                <article
                  className={`grid items-center gap-8 md:grid-cols-2 ${
                    reversed ? 'md:[&>figure]:order-2' : ''
                  }`}
                >
                  <figure className="relative aspect-[4/5] w-full overflow-hidden bg-peach">
                    {/* TODO: replace with Aj & Dior pre-wedding event photo */}
                    <Image
                      src={e.photo}
                      alt=""
                      fill
                      sizes="(min-width:768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </figure>
                  <div className="flex flex-col gap-3">
                    <span className="micro text-sienna">{e.dateLabel}</span>
                    <h3 className="font-display italic text-display-md text-ink leading-tight">
                      {e.title}
                    </h3>
                    <div className="font-display text-xl text-ember">{e.time}</div>
                    <div className="font-display italic text-graphite">{e.venue}</div>
                    {dress && (
                      <span className="mt-1 inline-flex w-fit items-center rounded-full border border-sienna/40 bg-ivory px-3 py-1 micro text-graphite">
                        {dress.name}
                      </span>
                    )}
                    <p className="mt-2 font-body text-graphite/95">{e.description}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
