import {defineConfig} from 'astro/config';
import react from '@astrojs/react';
export default defineConfig({integrations:[react()],site:process.env.SITE_URL || 'https://barbabarbara.github.io',base:process.env.SITE_BASE || '/',output:'static',devToolbar:{enabled:false}});
