import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink)',
        'ink-soft': 'var(--ink-soft)',
        linen: 'var(--linen)',
        'linen-deep': 'var(--linen-deep)',
        'linen-shadow': 'var(--linen-shadow)',
        olive: 'var(--olive)',
        sage: 'var(--sage)',
        eucalyptus: 'var(--eucalyptus)',
        'seal-red': 'var(--seal-red)',
        brass: 'var(--brass)',
        // legacy aliases kept for any straggling references
        cream: 'var(--cream)',
        ivory: 'var(--ivory)',
        moss: 'var(--moss)',
        forest: 'var(--forest)',
        fern: 'var(--fern)',
        parchment: 'var(--parchment)',
        'brass-dark': 'var(--brass-dark)',
        gilt: 'var(--gilt)',
        oxblood: 'var(--oxblood)',
        ember: 'var(--ember)',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'serif'],
        body: ['var(--font-cormorant-infant)', 'serif'],
        ui: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 9vw, 6rem)', { lineHeight: '1' }],
        'display-lg': ['clamp(2.25rem, 5.5vw, 4rem)', { lineHeight: '1.05' }],
        'display-md': ['clamp(1.6rem, 3.6vw, 2.5rem)', { lineHeight: '1.15' }],
        'body-lg': ['clamp(1.05rem, 1.3vw, 1.25rem)', { lineHeight: '1.7' }],
        body: ['clamp(0.98rem, 1.1vw, 1.08rem)', { lineHeight: '1.7' }],
        micro: ['0.72rem', { letterSpacing: '0.22em', lineHeight: '1.4' }],
      },
      letterSpacing: { 'wider-2': '0.28em' },
      transitionTimingFunction: {
        'out-quint': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'in-out-quint': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      boxShadow: {
        'card': '0 8px 24px -10px rgba(80,70,50,0.18), 0 2px 6px -2px rgba(80,70,50,0.10)',
        'card-hover': '0 14px 32px -12px rgba(107,122,82,0.30), 0 4px 10px -4px rgba(80,70,50,0.15)',
      },
    },
  },
  plugins: [],
};
export default config;
