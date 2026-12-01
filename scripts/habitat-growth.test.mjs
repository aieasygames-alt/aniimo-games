import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveRoute, pageFaqsForRoute } from '../src/lib/routes.js';

test('traversal supplements preserve form, habitat and recipient restrictions', () => {
  const get = (id) => resolveRoute(`/aniimo/${id}/`).detail;
  assert.equal(get('leafy').pathfinding, 'Swim Lv. 2');
  assert.equal(get('eklue').pathfinding, 'Fly Lv. 2');
  assert.equal(get('piopiota').pathfinding, 'Swim Lv. 3');
  assert.deepEqual(get('eklue').habitats, ['Cloudreach Falls', 'Forest of Falling Stars']);
  for (const id of ['glacy', 'gracewing', 'piopiota']) assert.deepEqual(get(id).habitats, []);
  assert.match(get('leafy').playerGuide.quickAnswer, /Grass-type teammates in range/);
  assert.match(get('eklue').playerGuide.quickAnswer, /0.8 seconds/);
  assert.match(get('piopiota').playerGuide.quickAnswer, /opposite-sex/);
  assert.match(get('gracewing').playerGuide.points.flat().join(' '), /three-second delay/);
  assert.match(get('glacy').playerGuide.points.flat().join(' '), /water terrain/);
  for (const id of ['leafy','eklue','glacy','gracewing','piopiota','glameep']) {
    const route = resolveRoute(`/aniimo/${id}/`);
    assert.equal(route.detail.sourceForm, 'Basic');
    assert.ok(pageFaqsForRoute(route).length >= 4);
    assert.ok(route.title.length <= 65);
  }
  assert.equal(get('cheekie').review.matched, false);
});
