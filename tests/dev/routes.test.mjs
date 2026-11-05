import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const origin = 'http://127.0.0.1:5176';
let server;
let output = '';
before(async () => {
  server = spawn(process.execPath, [resolve('node_modules/vite/bin/vite.js'), '--host', '127.0.0.1', '--port', '5176', '--strictPort'], { stdio: ['ignore', 'pipe', 'pipe'] });
  server.stdout.on('data', (chunk) => { output += chunk; });
  server.stderr.on('data', (chunk) => { output += chunk; });
  for (let i = 0; i < 150; i++) {
    if (server.exitCode !== null) throw new Error(`Dev server stopped: ${output}`);
    try { if ((await fetch(`${origin}/@vite/client`)).ok) return; } catch { /* startup */ }
    await delay(100);
  }
  throw new Error(`Dev server did not start: ${output}`);
});
after(async () => {
  if (server && server.exitCode === null) {
    await new Promise((done) => { server.once('exit', done); server.kill('SIGTERM'); });
  }
});

test('extensionless localized dev URLs redirect while preserving query strings', async () => {
  for (const path of ['/en', '/ru', '/en/contacts', '/ru/contacts']) {
    const response = await fetch(`${origin}${path}?source=test`, { redirect: 'manual' });
    assert.ok([301, 308].includes(response.status), `${path}: expected permanent slash redirect, received ${response.status}`);
    assert.equal(response.headers.get('location'), `${path}/?source=test`);
  }
});

test('all six development pages contain localized SSR content, metadata and a stable year', async () => {
  for (const path of ['/', '/contacts/', '/en/', '/ru/', '/en/contacts/', '/ru/contacts/']) {
    const response = await fetch(`${origin}${path}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    const lang = path.startsWith('/ru/') ? 'ru' : 'en';
    assert.ok(html.includes(`<html lang="${lang}">`));
    assert.match(html, /<div id="root" data-year="\d{4}">/);
    assert.match(html, /<main\b/);
    assert.ok(html.includes(lang === 'ru' ? 'Артём Несин' : 'Artyom Nesin'));
    assert.ok(html.includes(`<link rel="canonical" href="https://nesin.dev/${lang}/${path.includes('contacts') ? 'contacts/' : ''}">`));
    assert.doesNotMatch(html, /NaN/);
  }
});
