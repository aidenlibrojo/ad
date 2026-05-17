import { content } from '@/lib/content';

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24 pb-16 text-center"
    >
      <span className="micro text-graphite mb-6">The Wedding of</span>

      <div className="relative">
        {/* huge ghosted couple names */}
        <h1
          className="ghosted font-display text-display-hero tracking-tight uppercase"
          style={{ fontWeight: 300 }}
        >
          {content.couple.bride}
          <br className="sm:hidden" />
          <span className="hidden sm:inline">&nbsp;&amp;&nbsp;</span>
          <span className="sm:hidden block leading-none">&amp;</span>
          {content.couple.groom}
        </h1>

        {/* copperplate ampersand layered behind names as focal */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-center justify-center font-script text-[clamp(7rem,22vw,15rem)] text-terracotta"
          style={{ opacity: 0.55, transform: 'translateY(-2%)' }}
        >
          &amp;
        </span>
      </div>

      <p className="mt-10 font-display italic text-body-lg text-graphite">
        the seventeenth, eighteenth &amp; nineteenth of April, two thousand and twenty-six
      </p>
      <p className="mt-2 micro text-sienna">Highland Bali &middot; Pantabangan</p>
    </section>
  );
}
