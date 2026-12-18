// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Temporary GitHub Pages URL. When your custom domain is connected:
  //   1. set `site` to 'https://yourdomain.com'
  //   2. delete the `base` line
  site: 'https://prash1107.github.io',
  base: '/ganpati-real-homes',
  trailingSlash: 'always',
  // The stylesheet is small; inlining avoids a render-blocking request.
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
