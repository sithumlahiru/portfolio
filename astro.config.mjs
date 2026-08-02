// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Vercel sets VERCEL_ENV + VERCEL_URL / VERCEL_PROJECT_PRODUCTION_URL.
// Production uses the primary domain; previews use the deploy URL so
// sitemap + canonicals don't point at www from a staging build.
function resolveSite() {
  if (process.env.VERCEL_ENV === 'production') {
    if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
      return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
    }
    return 'https://www.sithumlahiru.com';
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return 'https://www.sithumlahiru.com';
}

// https://astro.build/config
export default defineConfig({
  site: resolveSite(),
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
