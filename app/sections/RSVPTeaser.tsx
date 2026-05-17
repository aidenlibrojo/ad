import Image from 'next/image';
import { content } from '@/lib/content';
import { Envelope3D } from '@/components/Envelope3D';
import { Reveal } from '@/components/Reveal';

export function RSVPTeaser() {
  return (
    <section className="relative px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 sm:gap-14 md:grid-cols-2">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-peach">
            {/* TODO: replace with Aj & Dior pre-wedding sunset photo */}
            <Image
              src={content.photos.rsvpTeaser}
              alt="Sunset, the two of us"
              fill
              sizes="(min-width:768px) 50vw, 100vw"
              className="object-cover"
              priority={false}
            />
          </div>
          {/* terracotta envelope graphic, bottom-right */}
          <div
            className="pointer-events-none absolute bottom-[-2rem] right-[-1rem] sm:right-[-2rem]"
            style={{ width: 'min(60%, 280px)' }}
          >
            <Envelope3D width={280} className="w-full h-auto" />
          </div>
        </Reveal>

        <Reveal className="flex flex-col items-center text-center md:items-start md:text-left">
          <span className="micro text-graphite mb-3">A Note Before The Weekend</span>
          <h2 className="font-script text-script-lg text-ember leading-none">
            Kindly Reply
          </h2>
          <p className="mt-6 font-display italic text-body-lg text-ink">
            Please let us know by{' '}
            <strong className="not-italic font-medium text-ember">
              {content.rsvp.deadline}
            </strong>{' '}
            if you&apos;ll be joining us. Kindly reply below.
          </p>
          <a href="#rsvp" className="pill-btn mt-8">RSVP Here</a>
        </Reveal>
      </div>
    </section>
  );
}
