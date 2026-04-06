// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  // Use Tailwind as a Vite plugin
  vite: {
    plugins: [tailwindcss()],
  },

  // Keep your language routing setup
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    routing: {
      prefixDefaultLocale: true 
    }
  },

  redirects: {
    '/': '/en/'
  },

  integrations: [react()],
  adapter: cloudflare()
});