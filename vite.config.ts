import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const root = import.meta.dirname;

const trailingSlashRedirect: Plugin = {
  name: 'trailing-slash-redirect',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const url = req.url ?? '';
      const [path, query] = url.split('?');
      if (!path || path.endsWith('/') || path.includes('.') || path.includes('..')) {
        next();
        return;
      }
      const candidate = resolve(root, path.slice(1), 'index.html');
      if (/^\/(en|ru)(\/contacts)?$/.test(path) || existsSync(candidate)) {
        const location = path + '/' + (query ? '?' + query : '');
        res.writeHead(301, { Location: location });
        res.end();
        return;
      }
      next();
    });
  },
};

const localizedDevSsr: Plugin = {
  name: 'localized-dev-ssr',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const pathname = new URL(req.url ?? '/', 'http://localhost').pathname;
      if (!/^\/(?:(?:en|ru)\/(?:contacts\/)?)?$/.test(pathname) && pathname !== '/contacts/') return next();
      if (req.method !== 'GET') return next();
      try {
        const { renderPage, renderDocument, PAGE_ROUTES } = await server.ssrLoadModule('/src/render.tsx');
        const route = PAGE_ROUTES.find((candidate: { path: string }) => candidate.path === pathname);
        if (!route) return next();
        const source = route.kind === 'contacts' ? 'contacts/index.html' : 'index.html';
        const template = await server.transformIndexHtml(pathname, await readFile(resolve(root, source), 'utf8'));
        const year = new Date().getFullYear();
        const rendered = renderPage(route.kind, route.lang, year);
        const html = renderDocument(template, route, rendered, year);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(html);
      } catch (error) { next(error); }
    });
  },
};

export default defineConfig({
  plugins: [react(), trailingSlashRedirect, localizedDevSsr],
  appType: 'mpa',
  resolve: {
    alias: { '@': resolve(root, 'src') },
  },
  build: {
    rolldownOptions: {
      input: {
        main: resolve(root, 'index.html'),
        contacts: resolve(root, 'contacts/index.html'),
      },
    },
  },
});
