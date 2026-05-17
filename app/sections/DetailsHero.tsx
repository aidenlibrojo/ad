import Image from 'next/image';
import { content } from '@/lib/content';
import { Envelope3D } from '@/components/Envelope3D';

export function DetailsHero() {
  return (
    <section className="relative h-[80vh] min-h-[520px] w-full overflow-hidden">
      {/* TODO: replace with Aj & Dior pre-wedding sunset photo */}
      <Image
        src={content.photos.detailsHero}
        alt="A long sunset over the highlands"
        fill
        sizes="100vw"
        className="object-cover"
        priority={false}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-cream/40" />

      <a
        href="#details"
        className="group absolute right-6 bottom-12 sm:right-16 sm:bottom-20 flex flex-col items-center gap-3 text-center"
        style={{ width: 'min(70%, 260px)' }}
      >
        <Envelope3D width={220} className="w-full h-auto drop-shadow-lg" />
        <span className="font-script text-script-md text-cream" style={{ textShadow: '0 1px 6px rgba(40,30,15,0.45)' }}>
          The Details
        </span>
        <span className="micro text-cream/90" style={{ textShadow: '0 1px 4px rgba(40,30,15,0.5)' }}>
          Click Here
        </span>
      </a>
    </section>
  );
}
