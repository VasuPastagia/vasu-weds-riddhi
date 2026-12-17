import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)'],
        script: ['var(--font-script)'],
        sans: ['var(--font-sans)'],
      },
      colors: {
        ivory: {
          DEFAULT: 'var(--color-ivory-100)',
          50: 'var(--color-ivory-50)',
          100: 'var(--color-ivory-100)',
          200: 'var(--color-ivory-200)',
          300: 'var(--color-ivory-300)',
        },
        blush: {
          50: 'var(--color-blush-50)',
          100: 'var(--color-blush-100)',
          200: 'var(--color-blush-200)',
          300: 'var(--color-blush-300)',
          400: 'var(--color-blush-400)',
        },
        marigold: {
          100: 'var(--color-marigold-100)',
          200: 'var(--color-marigold-200)',
          300: 'var(--color-marigold-300)',
          400: 'var(--color-marigold-400)',
          500: 'var(--color-marigold-500)',
        },
        peach: {
          100: 'var(--color-peach-100)',
          200: 'var(--color-peach-200)',
          300: 'var(--color-peach-300)',
          400: 'var(--color-peach-400)',
        },
        sage: {
          100: 'var(--color-sage-100)',
          200: 'var(--color-sage-200)',
          300: 'var(--color-sage-300)',
          400: 'var(--color-sage-400)',
          500: 'var(--color-sage-500)',
          600: 'var(--color-sage-600)',
        },
        wine: {
          muted: 'var(--text-muted)',
          500: 'var(--color-wine-500)',
          600: 'var(--color-wine-600)',
          700: 'var(--color-wine-700)',
          800: 'var(--color-wine-800)',
          900: 'var(--color-wine-900)',
          950: 'var(--color-wine-950)',
        },
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        floating: 'var(--shadow-floating)',
      },
    },
  },
  plugins: [],
};

export default config;
