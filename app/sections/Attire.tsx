import { content } from '@/lib/content';
import { Reveal } from '@/components/Reveal';

export function Attire() {
  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 text-center">
          <h2 className="font-display uppercase text-display-md tracking-[0.28em] text-ink">
            What to Wear
          </h2>
          <p className="mt-4 font-display italic text-body-lg text-graphite max-w-xl mx-auto">
            Five gatherings, five dress codes. Our only wish is that you feel beautiful and a little overdressed.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {content.dressCodes.map((code) => (
            <Reveal key={code.id} className="flex flex-col gap-3">
              <h3 className="font-display italic text-display-md text-ink leading-tight">
                {code.name}
              </h3>
              <div className="flex gap-2">
                {code.palette.map((c) => (
                  <span
                    key={c}
                    className="block h-5 w-5 rounded-full border border-sienna/40"
                    style={{ background: c }}
                    title={c}
                  />
                ))}
              </div>
              <ul className="mt-2 flex flex-col gap-1.5 font-display italic text-graphite">
                {code.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
              {code.dontWear && (
                <p className="mt-1 font-display italic text-ember text-sm">{code.dontWear}</p>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
