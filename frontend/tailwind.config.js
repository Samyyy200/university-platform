/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './portal/templates/**/*.html',
    './portal/static/portal/js/**/*.js',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        obsidian: '#060913',
        midnight: '#0B1221',
        slateCard: '#11192C',
        gold: {
          400: '#FBBF24',
          500: '#F59E0B',
          glow: 'rgba(251, 191, 36, 0.35)',
        },
      },
    },
  },
  plugins: [],
};
