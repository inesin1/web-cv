import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { PAGE_ROUTES, renderDocument, renderPage } from '../.prerender/render.js';

const root = resolve(import.meta.dirname, '..');
const year = new Date().getFullYear();
const templates = {
  main: await readFile(resolve(root, 'dist/index.html'), 'utf8'),
  contacts: await readFile(resolve(root, 'dist/contacts/index.html'), 'utf8'),
};
for (const route of PAGE_ROUTES) {
  const out = resolve(root, 'dist', route.path.slice(1), 'index.html');
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, renderDocument(templates[route.kind], route, renderPage(route.kind, route.lang, year), year));
}
const urls = PAGE_ROUTES.filter((route) => route.path.startsWith(`/${route.lang}/`)).map((route) => route.path);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>https://nesin.dev${u}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(resolve(root, 'dist/sitemap.xml'), sitemap);
