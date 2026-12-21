import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { defineConfig } from 'vite';

const pagesUrl = process.env.PAGES_URL;
const site = pagesUrl ? new URL(pagesUrl.replace(/\/$/, '') + '/') : null;

export default defineConfig({
  base: site?.pathname ?? '/',
  plugins: [{
    name: 'site-metadata',
    transformIndexHtml() {
      return [{
        tag: 'meta',
        attrs: {
          property: 'og:image',
          content: site ? new URL('images/hero.webp', site).href : '/images/hero.webp',
        },
        injectTo: 'head',
      }];
    },
    async writeBundle({ dir }) {
      if (!site) return;
      for (const name of ['robots.txt', 'sitemap.xml']) {
        const file = join(dir, name);
        const content = await readFile(file, 'utf8');
        await writeFile(file, content.replaceAll('https://cortenobre.example/', site.href));
      }
    },
  }],
});

