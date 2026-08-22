/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: '#f2ece2',
        ink: '#242720',
        night: '#171a18',
        cloud: '#f4eee3',
        mist: '#ddd6c8',
        accent: '#bd6544',
        surface: '#fffaf1',
        slate: '#3b4658',
        sage: '#788278',
      },
      fontFamily: {
        sans: ['"Archivo Variable"', '"Helvetica Neue"', 'Arial', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"SFMono-Regular"', 'Consolas', '"Liberation Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
