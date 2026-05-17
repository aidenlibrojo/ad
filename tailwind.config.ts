import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink)',
        'ink-soft': 'var(--ink-soft)',
        parchment: 'var(--parchment)',
        'parchment-deep': 'var(--parchment-deep)',
        'parchment-shadow': 'var(--parchment-shadow)',
        forest: 'var(--forest)',
        moss: 'var(--moss)',
        fern: 'var(--fern)',
        seal: 'var(--seal)',
        brass: 'var(--brass)',
        capiz: 'var(--capiz)',
        foxing: 'var(--foxing)',
        // legacy aliases — point at the new tokens so older class names keep working
        linen: 'var(--parchment)',
        'linen-deep': 'var(--parchment-deep)',
        'linen-shadow': 'var(--parchment-shadow)',
        olive: 'var(--forest)',
        sage: 'var(--moss)',
        eucalyptus: 'var(--fern)',
        'seal-red': 'var(--seal)',
        cream: 'var(--capiz)',
        ivory: 'var(--capiz)',
        'brass-dark': 'var(--brass)',
        gilt: 'var(--brass)',
        oxblood: 'var(--seal)',
        ember: 'var(--seal)',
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
        'card': '0 8px 24px -10px rgba(80,55,30,0.22), 0 2px 6px -2px rgba(80,55,30,0.12)',
        'card-hover': '0 14px 32px -12px rgba(93,58,46,0.30), 0 4px 10px -4px rgba(80,55,30,0.18)',
      },
    },
  },
  plugins: [],
};
export default config;
