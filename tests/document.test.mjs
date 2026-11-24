import test from 'node:test';
import assert from 'node:assert/strict';
import * as renderer from '../.prerender/render.js';

const template = '<!doctype html><html lang="ru"><head><title>Old</title><meta name="description" content="Old"></head><body><div id="root"></div></body></html>';

test('development and production share English document generation', () => {
  assert.equal(typeof renderer.renderDocument, 'function', 'a shared document renderer is required');
  const html = renderer.renderDocument(template, { path: '/en/contacts/', kind: 'contacts' }, '<main>Цена $& <span>test</span></main>', 2026);
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<title>Artyom Nesin — Let's talk<\/title>/);
  assert.match(html, /content="en_US"/);
  assert.doesNotMatch(html, /og:locale:alternate/);
  assert.match(html, /hreflang="en" href="https:\/\/nesin.dev\/en\/contacts\/"/);
  assert.ok(html.includes('Цена $& <span>test</span>'), 'SSR output must not be interpreted as replacement tokens');
  const person = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(person.name, 'Artyom Nesin');
  assert.equal(person.address.addressLocality, 'Batumi');
});
