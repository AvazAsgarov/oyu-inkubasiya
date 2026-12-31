import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://oyu-inkubasiya.vercel.app',
  // /telebeler, not /telebeler/ : the addresses people already shared keep working
  trailingSlash: 'never',
  build: { format: 'file' },
  devToolbar: { enabled: false },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
