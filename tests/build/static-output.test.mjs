import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';

const routes = [
  ['/en/', 'en', 'Artyom Nesin'],
  ['/en/contacts/', 'en', "Let's talk"],
];

test('English production pages are server-rendered with English metadata', async () => {
  for (const [route, lang, content] of routes) {
    const html = await readFile(`dist${route}index.html`, 'utf8');
    assert.match(html, new RegExp(`<html lang="${lang}">`));
    assert.match(html, /<main\b/);
    assert.match(html, /<h1\b/);
    assert.ok(html.includes(content), `${route} includes its localized content`);
    assert.match(html, /rel="canonical"/);
    assert.match(html, /hreflang="en"/);
    assert.doesNotMatch(html, /hreflang="ru"|href="\/ru\//);
    assert.match(html, /hreflang="x-default"/);
    const canonical = route.includes('/contacts/') ? `https://nesin.dev${route}` : `https://nesin.dev${route}`;
    assert.ok(html.includes(`<link rel="canonical" href="${canonical}">`), `${route} has exact canonical`);
    assert.match(html, /<meta name="twitter:card" content="summary_large_image">/);
    assert.match(html, /<script type="application\/ld\+json">\{"@context":"https:\/\/schema.org","@type":"Person"/);
    assert.match(html, /<div id="root" data-year="\d+">\s*<a class="skip-link"/);
    assert.match(html, /<script type="module"[^>]+\.js/);
  }
});

test('sitemap lists both English routes and omits fabricated lastmod', async () => {
  const xml = await readFile('dist/sitemap.xml', 'utf8');
  for (const [route] of routes) assert.ok(xml.includes(`https://nesin.dev${route}`));
  assert.equal((xml.match(/<loc>/g) ?? []).length, 2);
  assert.doesNotMatch(xml, /<lastmod>/);
});

test('current download PDFs exist and have a PDF signature', async () => {
  for (const file of ['Artyom_Nesin_Fullstack_CV_EN.pdf', 'Artyom_Nesin_Backend_CV_EN.pdf']) {
    const path = `dist/${file}`;
    assert.ok((await stat(path)).size > 1000);
    const bytes = await readFile(path);
    assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
  }
});

test('legacy Russian routes lead to English and the old Russian PDF is excluded', async () => {
  for (const [path, target] of [
    ['ru', '/en/'], ['ru/contacts', '/en/contacts/'], ['cv-ru', '/en/#top'],
  ]) {
    const html = await readFile(`dist/${path}/index.html`, 'utf8');
    assert.ok(html.includes(`rel="canonical" href="${target}"`));
    assert.match(html, /content="noindex"/);
    assert.doesNotMatch(html, /<main\b/);
  }
  await assert.rejects(stat('dist/Artyom_Nesin_CV_RU.pdf'), { code: 'ENOENT' });
});

test('English CV shortcuts default to the Backend PDF', async () => {
  for (const path of ['cv', 'cv-en', 'cv-backend']) {
    const html = await readFile(`dist/${path}/index.html`, 'utf8');
    assert.match(html, /rel="canonical" href="\/Artyom_Nesin_Backend_CV_EN\.pdf"/);
  }
});
