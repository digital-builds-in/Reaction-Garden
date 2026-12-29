import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('../script.js', import.meta.url), 'utf8');
const data = src.slice(src.indexOf('const G=['), src.indexOf('/* ===== UTILITIES'));
const { R, G } = new Function(`${data};return {R,G}`)();

test('30 reactions with unique ids, as the site says', () => {
  assert.equal(R.length, 30);
  assert.equal(new Set(R.map(r => r.id)).size, R.length);
});

test('every reaction is complete and in a real group', () => {
  for (const r of R) {
    for (const f of ['id', 'n', 'eq', 'ex', 'why', 'q', 'a', 'ar']) assert.ok(r[f]?.length, `${r.id}: ${f}`);
    assert.ok(G[r.g], `${r.id}: group`);
  }
});

test('assertion and reason answers use a valid option', () => {
  for (const r of R) {
    assert.equal(r.ar.length, 3, r.id);
    assert.match(r.ar[2], /^[ABCD]$/, r.id);
  }
});
