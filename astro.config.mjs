import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: process.env.ASTRO_SITE ?? 'https://jjjasperl.github.io',
  output: 'static',
  integrations: [mdx(), react(), tailwind({ applyBaseStyles: false })],
});
