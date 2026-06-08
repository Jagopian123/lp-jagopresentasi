// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssCodeSplit: true,
      minify: 'esbuild',
      rollupOptions: {
        output: {
          manualChunks: undefined, // let Astro/Vite decide — avoids over-chunking for LP
        },
      },
    },
  },

  // strip whitespace from HTML output
  compressHTML: true,

  adapter: cloudflare()
});