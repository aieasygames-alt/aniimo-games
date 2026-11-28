import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { aniimo } from '../data/content.js';
import { prerenderRoutes } from '../src/lib/routes.js';

const routes = new Set(prerenderRoutes());
const rules = readFileSync('public/_redirects', 'utf8').split('\n')
  .filter(line => line && !line.startsWith('#')).map(line => line.split(/\s+/));

test('creature redirects preserve rendered details and never collapse identities into the directory', () => {
  const creatureRules = rules.filter(([from]) => /^\/(pt-br\/)?aniimo\//.test(from));
  for (const [from, to, status] of creatureRules) {
    assert.ok(!routes.has(from), `Redirect shadows generated page: ${from}`);
    assert.ok(routes.has(to), `Redirect target is not built: ${to}`);
    assert.equal(status, '301');
    assert.equal(to, from.replace('/pt-br/', '/'));
    assert.ok(!rules.some(([next]) => next === to), `Redirect chain at ${to}`);
  }
  for (const item of aniimo) {
    const english = `/aniimo/${item.id}/`;
    const portuguese = `/pt-br/aniimo/${item.id}/`;
    assert.ok(routes.has(english));
    assert.ok(!rules.some(([from]) => from === english));
    if (!routes.has(portuguese)) {
      assert.ok(creatureRules.some(([from, to]) => from === portuguese && to === english), `Missing identity fallback: ${portuguese}`);
    }
  }
});

test('Portuguese legacy prefix uses a wildcard capture', () => {
  assert.ok(rules.some(([from, to]) => from === '/pt/*' && to === '/pt-br/:splat'));
});
