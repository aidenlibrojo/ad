import Image from 'next/image';
import { content } from '@/lib/content';
import { Reveal } from '@/components/Reveal';

export function Highlands() {
  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <span className="micro text-sienna">Where We Gather</span>
          <h2 className="mt-3 font-display uppercase text-display-md tracking-[0.28em] text-ink">
            The Highlands
          </h2>
          <p className="mt-6 font-display italic text-body-lg text-graphite">
            {content.highlands.blurb}
          </p>
          <div className="mt-6 relative aspect-[4/3] w-full overflow-hidden bg-peach">
            {/* TODO: replace with a Highland Bali property photo */}
            <Image
              src={content.photos.highlands}
              alt="The highlands"
              fill
              sizes="(min-width:768px) 50vw, 100vw"
              className="object-cover"
              style={{ filter: 'saturate(0.95)' }}
            />
          </div>
        </Reveal>

        <Reveal className="md:pt-20">
          <h3 className="font-display italic text-display-md text-ink">
            {content.highlands.stayHeading}
          </h3>
          <div className="mt-5 flex flex-col gap-5">
            {content.highlands.stay.map((p, i) => (
              <p key={i} className="font-body text-graphite">
                {p}
              </p>
            ))}
          </div>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(content.venue.mapsQuery)}`}
            target="_blank"
            rel="noreferrer"
            className="pill-btn mt-8"
          >
            View on Maps
          </a>
        </Reveal>
      </div>
    </section>
  );
}
