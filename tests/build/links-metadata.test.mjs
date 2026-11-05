import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { CV_DATA, PAGE_ROUTES } from '../../.prerender/render.js';

const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const fileFor = (pathname) => `dist${pathname.endsWith('/') ? `${pathname}index.html` : pathname}`;

test('each locale and legacy page has exact self-consistent SEO metadata', async () => {
  for (const route of PAGE_ROUTES) {
    const html = await readFile(fileFor(route.path), 'utf8');
    const data = CV_DATA[route.lang];
    const suffix = route.kind === 'contacts' ? 'contacts/' : '';
    const canonical = `https://nesin.dev/${route.lang}/${suffix}`;
    const title = route.kind === 'contacts' ? `${data.meta.name} — ${data.contact.heading}` : `${data.meta.name} · ${data.meta.title}`;
    assert.ok(html.includes(`<title>${escapeHtml(title)}</title>`), `${route.path}: localized title`);
    assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1);
    assert.ok(html.includes(`<link rel="canonical" href="${canonical}">`));
    for (const lang of ['en', 'ru', 'x-default']) {
      assert.ok(html.includes(`<link rel="alternate" hreflang="${lang}" href="https://nesin.dev/${lang === 'x-default' ? 'en' : lang}/${suffix}">`));
    }
    assert.ok(html.includes(`<meta property="og:url" content="${canonical}">`));
    assert.ok(html.includes(`<meta property="og:locale" content="${route.lang === 'ru' ? 'ru_RU' : 'en_US'}">`));
    assert.ok(html.includes(`<meta property="og:locale:alternate" content="${route.lang === 'ru' ? 'en_US' : 'ru_RU'}">`));
    const description = html.match(/<meta name="description" content="([^"]*)">/)[1];
    assert.ok(description.includes(route.kind === 'contacts' ? escapeHtml(data.contact.blurb) : escapeHtml(data.meta.location)));
    assert.ok(html.includes(`<meta name="twitter:description" content="${description}">`));
    const person = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(person.name, data.meta.name);
    assert.equal(person.url, canonical);
    assert.equal(person.jobTitle, data.meta.title);
    assert.equal(person.address.addressCountry, 'KZ');
    assert.equal(person.address.addressLocality, route.lang === 'ru' ? 'Алматы' : 'Almaty');
    assert.doesNotMatch(html, /NaN|undefined/);
  }
});

test('rendered internal links, anchors, scripts, styles and PDF downloads resolve to real build assets', async () => {
  for (const route of PAGE_ROUTES) {
    const html = await readFile(fileFor(route.path), 'utf8');
    let downloads = 0;
    for (const match of html.matchAll(/<(a|link|script)\b([^>]*)>/g)) {
      const attrs = match[2];
      const value = attrs.match(/(?:href|src)="([^"]+)"/)?.[1];
      if (!value) continue;
      const url = new URL(value.replaceAll('&amp;', '&'), `https://nesin.dev${route.path}`);
      if (url.origin !== 'https://nesin.dev') continue;
      const target = fileFor(decodeURIComponent(url.pathname));
      assert.ok((await stat(target)).isFile(), `${route.path}: ${value} must exist`);
      if (url.hash) {
        const targetHtml = await readFile(target, 'utf8');
        assert.ok(targetHtml.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `${route.path}: missing anchor ${value}`);
      }
      if (match[1] === 'a' && /\bdownload(?:=|\s|$)/.test(attrs)) {
        downloads++;
        assert.equal((await readFile(target)).subarray(0, 5).toString(), '%PDF-');
      }
    }
    assert.equal(downloads, route.kind === 'main' ? 2 : 0);
  }
});
