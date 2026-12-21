import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// Restrict development dependency discovery in each Astro environment.
// Keep explicit React/Supabase prebundling for browser CommonJS interop.
const browserDeps = ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime', '@supabase/supabase-js'];
export default defineConfig({
  integrations: [react()],
  site: process.env.SITE_URL || 'https://barbabarbara.github.io',
  base: process.env.SITE_BASE || '/',
  output: 'static',
  devToolbar: { enabled: false },
  vite: {
    optimizeDeps: { noDiscovery: true },
    environments: {
      client: { optimizeDeps: { noDiscovery: true, include: browserDeps } },
      ssr: { optimizeDeps: { noDiscovery: true } },
      astro: { optimizeDeps: { noDiscovery: true } },
      prerender: { optimizeDeps: { noDiscovery: true } },
    },
    server: {
      watch: process.env.ACADEMY_NO_WATCH === '1' ? null : {
        ignored: ['**/curriculum/tutorials/**', '**/curriculum/tutorial-source.zip', '**/public/tutorial-content/**'],
      },
    },
  },
});
