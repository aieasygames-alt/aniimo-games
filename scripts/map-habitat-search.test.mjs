import test from 'node:test';
import assert from 'node:assert/strict';
import { mapCreatureMatches } from '../src/lib/map-habitat-search.js';
const candidates = [
  { id: 'a', name: 'Celestis', habitats: ['Nimbus Fields', 'Forest of Falling Stars'] },
  { id: 'b', name: 'Grizbo', habitats: ['Rosetower Woods'] },
  { id: 'c', name: 'Somniwing', habitats: [] },
];
test('map region selection lists habitats even without a creature query', () => {
  assert.deepEqual(mapCreatureMatches(candidates, '', { name: 'Nimbus Fields' }).map(x=>x.id), ['a']);
  assert.deepEqual(mapCreatureMatches(candidates, '  CELESTIS  ', { name: 'Nimbus Fields' }).map(x=>x.id), ['a']);
  assert.deepEqual(mapCreatureMatches(candidates, 'Grizbo', { name: 'Nimbus Fields' }), []);
});
test('map lookup finds habitats outside regional tools without inventing missing habitats', () => {
  assert.deepEqual(mapCreatureMatches(candidates, 'grizbo').map(x=>x.id), ['b']);
  assert.deepEqual(mapCreatureMatches(candidates, 'Somniwing').map(x=>x.id), ['c']);
  assert.deepEqual(mapCreatureMatches(candidates, '', { name: 'Mistwoods', wikiHabitat: 'The Mistwoods' }), []);
  assert.deepEqual(mapCreatureMatches(candidates, ''), []);
});
