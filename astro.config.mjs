// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// NOTE: `site` drives canonical URLs and sitemap.xml. Change it if the site
// ships on a different domain.
export default defineConfig({
  site: 'https://rootsyreading.com',

  integrations: [sitemap()],

  build: {
    // Total CSS is a couple of kB, so inlining beats a second round trip.
    inlineStylesheets: 'always',
  },

  // Fonts are downloaded at build time and served self-hosted: subsetted woff2,
  // preload links, and generated fallback metrics that stop the layout shifting
  // when the real face swaps in. No Google Fonts request at runtime.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Lexend',
      cssVariable: '--font-lexend',
      // Only the weights the pages actually use (the design asked for 500 too,
      // but nothing renders at 500).
      weights: [400, 600, 700],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--font-mono',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
    },
  ],
});
