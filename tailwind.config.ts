import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink)',
        forest: 'var(--forest)',
        moss: 'var(--moss)',
        sage: 'var(--sage)',
        fern: 'var(--fern)',
        cream: 'var(--cream)',
        ivory: 'var(--ivory)',
        parchment: 'var(--parchment)',
        terracotta: 'var(--terracotta)',
        ember: 'var(--ember)',
        brass: 'var(--brass)',
        'brass-dark': 'var(--brass-dark)',
        oxblood: 'var(--oxblood)',
        gilt: 'var(--gilt)',
        'shadow-leaf': 'var(--shadow-leaf)',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'serif'],
        body: ['var(--font-cormorant-infant)', 'serif'],
        ui: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        script: ['var(--font-script)', 'cursive'],
      },
      fontSize: {
        'display-xl': ['clamp(3.5rem, 10vw, 7.5rem)', { lineHeight: '1' }],
        'display-lg': ['clamp(2.5rem, 6vw, 4.5rem)', { lineHeight: '1.05' }],
        'display-md': ['clamp(1.75rem, 4vw, 2.75rem)', { lineHeight: '1.15' }],
        'body-lg': ['clamp(1.125rem, 1.5vw, 1.375rem)', { lineHeight: '1.7' }],
        body: ['clamp(1rem, 1.25vw, 1.125rem)', { lineHeight: '1.7' }],
        micro: ['0.75rem', { letterSpacing: '0.18em', lineHeight: '1.4' }],
      },
      letterSpacing: { 'wider-2': '0.3em' },
      transitionTimingFunction: {
        'out-quint': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'in-out-quint': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
    },
  },
  plugins: [],
};
export default config;
