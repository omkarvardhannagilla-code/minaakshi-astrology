import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#05040d',
        bg2: '#09071a',
        bg3: '#0e0b22',
        bg4: '#13102e',
        gold: '#c9943a',
        'gold-l': '#f0c060',
        'gold-s': '#e8a830',
        plum: '#7c4fa0',
        'plum-l': '#b080e0',
        teal: '#2ab0a0',
        text: '#ede6d6',
        'text-m': '#8a7e6e',
        'text-d': '#302c24',
      },
      fontFamily: {
        display: ['var(--font-cinzel)', 'serif'],
        body: ['var(--font-playfair)', 'serif'],
        ui: ['var(--font-inter)', 'sans-serif'],
      },
      borderRadius: {
        r: '12px',
        r2: '22px',
      },
      maxWidth: {
        site: '1320px',
      },
      keyframes: {
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        floatUp: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        spinSlow: 'spinSlow 6s linear infinite',
        rotateSlow: 'spinSlow 48s linear infinite',
        rotateReverse: 'spinSlow 48s linear infinite reverse',
        floatUp: 'floatUp 4.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
