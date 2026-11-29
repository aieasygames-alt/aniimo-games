import test from 'node:test';
import assert from 'node:assert/strict';
import {aniimo} from '../data/content.js';
import {collectionEntries, collectionGuide} from '../data/content/collection-guides.js';
import {resolveRoute, pageFaqsForRoute} from '../src/lib/routes.js';

test('collections include secondary elements, isolate variants and exclude unresolved identities', () => {
  const water = collectionEntries(aniimo, 'element', 'water');
  assert.ok(water.some(item => item.id === 'coraliz'));
  const basic = aniimo.find(item => item.id === 'coraliz');
  const rainfall = {...basic, id:'rainfall-test', elements:['Rock']};
  assert.equal(collectionEntries([basic, rainfall], 'element', 'water').length, 1);
  assert.equal(collectionEntries(aniimo, 'status', 'Watchlist').length, 0);
  for (const item of aniimo.filter(item => item.review?.matched)) {
    for (const element of item.elements) assert.ok(collectionEntries(aniimo, 'element', element).includes(item));
    assert.ok(collectionEntries(aniimo, 'role', item.role).includes(item));
  }
});

test('collection FAQ schema uses the same membership and answers as the visible guide', () => {
  for (const type of ['element','role']) {
    for (const value of new Set(aniimo.filter(item => item.review?.matched).flatMap(item => type === 'element' ? item.elements : [item.role]))) {
      const guide = collectionGuide(aniimo, type, value);
      assert.deepEqual(pageFaqsForRoute(resolveRoute(`/${type === 'element' ? 'elements':'roles'}/${value.toLowerCase()}/`)), guide.faq);
      assert.match(guide.faq[0][1], new RegExp(`There are ${guide.items.length} reviewed entries`));
    }
  }
});

test('fresh form supplements preserve restricted recipients and resource types', () => {
  const get = id => aniimo.find(item => item.id === id);
  assert.equal(get('chirpi').pathfinding,'Fly Lv. 1');
  assert.match(get('celestis').skills[1][1], /Celestis’s own EP recovery rate/);
  assert.match(get('chirpi').playerGuide.points.flat().join(' '), /not a statement that Chirpi gains/);
  assert.match(get('susuta').playerGuide.points.flat().join(' '), /opposite-sex/);
  assert.match(get('budclaw').playerGuide.points.flat().join(' '), /not a universal 30% damage boost/);
});
