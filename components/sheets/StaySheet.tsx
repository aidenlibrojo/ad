'use client';

import Image from 'next/image';
import { content } from '@/lib/content';

export function StaySheet() {
  const q = encodeURIComponent(content.venue.mapsQuery);
  return (
    <div className="flex flex-col gap-6">
      <figure className="relative overflow-hidden rounded-md border border-brass/40">
        <div className="relative w-full" style={{ aspectRatio: '16/10' }}>
          {/* TODO: replace with a hand-painted highlands illustration */}
          <Image
            src={content.photos.highlands}
            alt="The lake and the highlands at Highland Bali"
            fill
            sizes="(min-width:1024px) 700px, 100vw"
            className="object-cover"
            style={{ filter: 'saturate(0.85)' }}
          />
        </div>
      </figure>

      <div className="flex flex-col gap-3">
        <h3 className="font-display italic text-display-md text-ink">Highland Bali</h3>
        <p className="font-body text-ink-soft">
          The hills of Pantabangan, about three hours from Manila by way of the SCTEX. A lake, a gazebo, a ballroom with a high ceiling — and trees that lean in.
        </p>
        <div>
          <span className="micro text-moss">ON-SITE STAY (RECOMMENDED)</span>
          <p className="font-body text-ink-soft">
            A kindly discounted room rate has been arranged for our guests on the property. Indicate your preference in your reply.
            {/* TODO: confirm exact rate and room types */}
          </p>
        </div>
        <div>
          <span className="micro text-moss">NEARBY</span>
          <p className="font-body text-ink-soft">
            Happy to suggest one or two nearby options if you prefer to stay off-site.
            {/* TODO: list 2–3 nearby hotels/resorts with rough distances */}
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-md border border-brass/35">
        <iframe
          title="Highland Bali on Google Maps"
          src={`https://www.google.com/maps?q=${q}&output=embed`}
          className="block h-[320px] w-full"
          loading="lazy"
          style={{ filter: 'saturate(0.85)', border: 0 }}
        />
      </div>
    </div>
  );
}
