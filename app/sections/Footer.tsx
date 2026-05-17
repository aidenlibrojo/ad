import { PhotoStrip } from '@/components/PhotoStrip';

export function Footer() {
  return (
    <footer>
      <PhotoStrip />
      <div className="w-full bg-terracotta text-cream">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-6 py-16 sm:grid-cols-3 sm:py-20 text-center sm:text-left">
          <p className="micro order-2 sm:order-1">April 17 &middot; 18 &middot; 19, 2026</p>
          <p
            className="order-1 sm:order-2 font-display uppercase text-center"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '0.18em', fontWeight: 300 }}
          >
            Aj &amp; Dior
          </p>
          <p className="micro order-3 sm:text-right">Highland Bali &middot; Pantabangan</p>
        </div>
      </div>
    </footer>
  );
}
