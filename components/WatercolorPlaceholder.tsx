import { VenueVignette } from './svg/EngravedArt';

function toneFor(name: string): 'lake' | 'sunset' | 'hall' | 'night' | 'morning' {
  const n = name.toLowerCase();
  if (n.includes('floating') || n.includes('gazebo')) return 'sunset';
  if (n.includes('ballroom') || n.includes('tiara')) return 'hall';
  if (n.includes('waterpark') || n.includes('after')) return 'night';
  if (n.includes('vimana') || n.includes('cafe')) return 'morning';
  return 'lake';
}

export function WatercolorPlaceholder({
  name,
  aspect = '16/9',
  className = '',
}: {
  name: string;
  aspect?: string;
  className?: string;
}) {
  const tone = toneFor(name);
  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden rounded-sm ${className}`}
      style={{ aspectRatio: aspect, background: 'var(--ivory)' }}
      role="img"
      aria-label={`Landscape vignette for ${name}`}
    >
      {/* TODO: replace with custom oil-painting illustration of the venue */}
      <VenueVignette tone={tone} className="h-full w-full" />
      <div className="absolute inset-x-0 bottom-2 flex justify-center">
        <span className="font-display italic text-base md:text-lg text-forest bg-ivory/85 px-3 py-0.5 rounded-sm">
          {name}
        </span>
      </div>
    </div>
  );
}
