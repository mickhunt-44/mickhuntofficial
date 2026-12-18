import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mickhuntofficial.com',
  trailingSlash: 'never',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
});
