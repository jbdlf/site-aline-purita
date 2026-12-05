// @ts-check
import { defineConfig } from 'astro/config';

// Site estático puro: o Cloudflare Pages roda `npm run build` (ou `bun run build`) e publica `dist/`.
export default defineConfig({
  site: 'https://alinepurita.com.br',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'auto',
  },
  devToolbar: { enabled: false },
});
