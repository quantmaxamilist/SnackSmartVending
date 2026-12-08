import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The old site's four URLs end in a slash (/services/ etc.). Directory output keeps them exactly.
export default defineConfig({
  site: 'https://snacksmartvending.co.uk',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  scopedStyleStrategy: 'class',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  server: { port: 4412 },
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (p) => !p.includes('/404') && !p.includes('/lab') })],
});
