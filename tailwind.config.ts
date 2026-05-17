import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: 'var(--cream)',
        ivory: 'var(--ivory)',
        peach: 'var(--peach)',
        apricot: 'var(--apricot)',
        terracotta: 'var(--terracotta)',
        ember: 'var(--ember)',
        sienna: 'var(--sienna)',
        ink: 'var(--ink)',
        graphite: 'var(--graphite)',
        sage: 'var(--sage)',
        olive: 'var(--olive)',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'serif'],
        body: ['var(--font-cormorant)', 'serif'],
        script: ['var(--font-pinyon)', 'cursive'],
        ui: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-hero': ['clamp(4rem, 14vw, 9rem)', { lineHeight: '0.95' }],
        'display-xl': ['clamp(2.5rem, 7vw, 5rem)', { lineHeight: '1.05' }],
        'display-md': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.2' }],
        'script-lg': ['clamp(3rem, 9vw, 6rem)', { lineHeight: '1' }],
        'script-md': ['clamp(2rem, 5vw, 3.5rem)', { lineHeight: '1' }],
        'body-lg': ['clamp(1.125rem, 1.4vw, 1.25rem)', { lineHeight: '1.7' }],
        body: ['clamp(1rem, 1.2vw, 1.125rem)', { lineHeight: '1.7' }],
        micro: ['0.75rem', { letterSpacing: '0.22em', lineHeight: '1.4' }],
      },
      letterSpacing: { 'wider-2': '0.28em' },
      transitionTimingFunction: {
        'out-quint': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
export default config;
