import test from 'node:test';
import assert from 'node:assert/strict';
import * as renderer from '../.prerender/render.js';

const template = '<!doctype html><html lang="en"><head><title>Old</title><meta name="description" content="Old"></head><body><div id="root"></div></body></html>';

test('development and production share localized document generation', () => {
  assert.equal(typeof renderer.renderDocument, 'function', 'a shared document renderer is required');
  const html = renderer.renderDocument(template, { path: '/ru/contacts/', lang: 'ru', kind: 'contacts' }, '<main>Цена $& <span>test</span></main>', 2026);
  assert.match(html, /<html lang="ru">/);
  assert.match(html, /<title>Артём Несин — На связи<\/title>/);
  assert.match(html, /content="ru_RU"/);
  assert.match(html, /property="og:locale:alternate" content="en_US"/);
  assert.match(html, /hreflang="ru" href="https:\/\/nesin.dev\/ru\/contacts\/"/);
  assert.ok(html.includes('Цена $& <span>test</span>'), 'SSR output must not be interpreted as replacement tokens');
  const person = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(person.name, 'Артём Несин');
  assert.equal(person.address.addressLocality, 'Алматы');
});

test('legacy Russian query navigation is part of the shared root document', () => {
  assert.equal(typeof renderer.renderDocument, 'function');
  const html = renderer.renderDocument(template, { path: '/', lang: 'en', kind: 'main' }, '<main>English fallback</main>', 2026);
  assert.ok(html.includes('English fallback'));
  assert.ok(html.includes('location.replace("/ru/"+location.hash)'));
});
