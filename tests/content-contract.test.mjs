import test from 'node:test';
import assert from 'node:assert/strict';
import { CV_DATA } from '../.prerender/render.js';
import { validateContent } from '../scripts/content-contract.mjs';

test('EN/RU CV preserve factual metrics, location, stack and employment sequence', () => {
  assert.equal(validateContent(CV_DATA), true);
});

test('content contract rejects a localized location drift', () => {
  const fixture = structuredClone(CV_DATA);
  fixture.ru.meta.location = 'Somewhere else';
  assert.throws(() => validateContent(fixture), /ru: expected exact location and country/);
});

test('content contract rejects reordered or changed job years', () => {
  const fixture = structuredClone(CV_DATA);
  fixture.en.experience.items[0].period = 'Jan 2025 - Nov 2026';
  assert.throws(() => validateContent(fixture), /expected employment period/);
});

test('content contract rejects same-year month drift and reordered employers', () => {
  const fixture = structuredClone(CV_DATA);
  fixture.en.experience.items[0].period = 'Feb 2024 - Nov 2026';
  assert.throws(() => validateContent(fixture), /expected employment period/);
  const reordered = structuredClone(CV_DATA);
  [reordered.en.experience.items[0], reordered.en.experience.items[1]] = [reordered.en.experience.items[1], reordered.en.experience.items[0]];
  assert.throws(() => validateContent(reordered), /expected Rocket.red at employment position 1/);
});

test('event volume and dedup accuracy are validated in context', () => {
  const fixture = structuredClone(CV_DATA);
  fixture.en.experience.items[0].groups[0].bullets[0] = fixture.en.experience.items[0].groups[0].bullets[0].replace('97%', '96%');
  fixture.en.experience.items[0].groups[0].bullets[1] = fixture.en.experience.items[0].groups[0].bullets[1].replace('100,000+ events daily', '10,000+ events daily');
  assert.throws(() => validateContent(fixture), /97%.*100,000\+ webhook events daily/s);
});

test('contract requires country-qualified contact location and exact stack entries', () => {
  const location = structuredClone(CV_DATA);
  location.en.meta.location = 'Almaty';
  assert.throws(() => validateContent(location), /exact location and country/);
  const stack = structuredClone(CV_DATA);
  stack.ru.stack.groups[0].items = stack.ru.stack.groups[0].items.filter((tech) => tech !== 'TypeScript');
  assert.throws(() => validateContent(stack), /ru: missing exact core technology TypeScript/);
});

test('missing or extra jobs produce clear errors rather than type errors', () => {
  const missing = structuredClone(CV_DATA);
  missing.ru.experience.items.pop();
  assert.throws(() => validateContent(missing), /ru: expected 3 jobs; found 2/);
  const extra = structuredClone(CV_DATA);
  extra.ru.experience.items.push({ company: 'Other' });
  assert.throws(() => validateContent(extra), /expected 3 jobs; found 4/);
});

test('contact location and complete shared stack cannot drift between locales', () => {
  const location = structuredClone(CV_DATA);
  location.ru.contact.channels.find((channel) => channel.icon === 'location').value = 'Тбилиси, Грузия';
  assert.throws(() => validateContent(location), /ru: contact location/);
  const stack = structuredClone(CV_DATA);
  for (const group of stack.ru.stack.groups) group.items = group.items.filter((item) => item !== 'Tailwind CSS');
  assert.throws(() => validateContent(stack), /ru: missing exact core technology Tailwind CSS/);
});
