import Image from 'next/image';
import { content } from '@/lib/content';

export function PhotoStrip() {
  const photos = content.photos.footerTrio;
  return (
    <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
      {photos.map((src, i) => (
        <div key={i} className="relative aspect-[3/4] w-full overflow-hidden bg-peach">
          {/* TODO: replace with Aj & Dior pre-wedding photo */}
          <Image
            src={src}
            alt=""
            fill
            sizes="(min-width:1024px) 33vw, 100vw"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}
