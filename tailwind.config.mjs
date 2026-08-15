/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: '#f5f3ed',
        ink: '#171715',
        night: '#121210',
        cloud: '#f2f0e9',
        mist: '#e8e5dc',
        accent: '#d9ff41',
      },
      fontFamily: {
        sans: ['"Archivo Variable"', '"Helvetica Neue"', 'Arial', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"SFMono-Regular"', 'Consolas', '"Liberation Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
