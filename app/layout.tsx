import type { Metadata } from 'next';
import { Cormorant_Garamond, Cormorant_Infant, Inter, Pinyon_Script } from 'next/font/google';
import './globals.css';
import { Monogram } from '@/components/Monogram';
import { SideRail } from '@/components/SideRail';
import { MusicToggle } from '@/components/MusicToggle';
import { CustomCursor } from '@/components/CustomCursor';

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});
const cormorantInfant = Cormorant_Infant({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant-infant',
  display: 'swap',
});
const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400'],
  variable: '--font-inter',
  display: 'swap',
});
const pinyon = Pinyon_Script({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-script',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aj & Dior — 17, 18, 19 April 2026, Highland Bali',
  description:
    'A weekend among the highlands, the lake, and the green things. Aj and Dior most warmly request the honour of your presence.',
  metadataBase: new URL('https://ajanddior.com'),
  openGraph: {
    title: 'Aj & Dior — 17, 18, 19 April 2026',
    description: 'A weekend among the highlands, the lake, and the green things.',
    url: 'https://ajanddior.com',
    siteName: 'Aj & Dior',
    images: [{ url: '/og', width: 1200, height: 630, alt: 'Aj & Dior — April 2026' }],
    locale: 'en_PH',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${cormorantInfant.variable} ${inter.variable} ${pinyon.variable}`}>
      <body>
        <a href="#overture" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-ivory focus:px-3 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <header className="fixed left-4 top-4 z-40 sm:left-6 sm:top-6">
          <a href="#overture" aria-label="Top">
            <Monogram size={36} variant="minimal" />
          </a>
        </header>
        <SideRail />
        <CustomCursor />
        <main className="relative z-[2]">{children}</main>
        <MusicToggle />
      </body>
    </html>
  );
}
