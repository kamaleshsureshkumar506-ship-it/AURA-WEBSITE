/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        amoled: '#090909',
        surface: '#141416',
        elevated: '#1C1C20',
        crimson: '#E0444E',
        'crimson-dim': '#B8323B',
        'aura-border': '#2A2A30',
        'aura-text': '#F2F0EC',
        'aura-muted': '#929297',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
