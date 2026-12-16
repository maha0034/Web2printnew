import { defineConfig } from 'astro/config';

// format: 'file' keeps the URLs as home.html, shop.html … so all existing links work.
export default defineConfig({
  build: { format: 'file' },
  devToolbar: { enabled: false },
});
