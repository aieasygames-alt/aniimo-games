import test from 'node:test';
import assert from 'node:assert/strict';
import { aniimo } from '../data/content.js';
import { collectionEntries } from '../data/content/collection-guides.js';
import { resolveRoute, pageFaqsForRoute, structuredDataForRoute } from '../src/lib/routes.js';
import { creatureContentPlugin } from './build/creature-content-plugin.mjs';
import { detailPlayerGuides } from '../data/content/detail-player-guides.js';

test('legacy Electric intent reaches populated Lightning records and Water retains secondary typing', () => {
  assert.equal(resolveRoute('/elements/electric/').redirectTo, '/elements/lightning/');
  const electric = collectionEntries(aniimo, 'element', 'electric');
  assert.ok(electric.length > 0);
  assert.deepEqual(electric, collectionEntries(aniimo, 'element', 'lightning'));
  for (const id of ['bolty', 'blazen']) assert.ok(electric.some(item => item.id === id));
  const water = collectionEntries(aniimo, 'element', 'water');
  assert.ok(water.some(item => item.id === 'coraliz' && item.elements[1] === 'Water'));
});

test('deferred creature catalog loads distinct audited bodies without changing metadata', async () => {
  const plugin = creatureContentPlugin();
  let catalogCode = plugin.load('/data/content/detail-player-guides.js');
  const toUrl = code => 'data:text/javascript;base64,' + Buffer.from(code).toString('base64');
  catalogCode = catalogCode.replace(/import\("(virtual:creature-body\/[^"\s]+)"\)/g, (_, id) => `import(${JSON.stringify(toUrl(plugin.load(plugin.resolveId(id))))})`);
  const { detailPlayerGuides: catalog } = await import(toUrl(catalogCode));
  for (const [id, expected] of Object.entries(detailPlayerGuides)) {
    assert.equal(catalog[id].points, undefined, `${id} body must not be eager`);
    const title = catalog[id].seoTitle;
    await catalog[id].loadBody();
    assert.equal(catalog[id].seoTitle, title);
    assert.deepEqual(catalog[id].points, expected.points);
    assert.deepEqual(catalog[id].faq, expected.faq);
    await catalog[id].loadBody();
    assert.deepEqual(catalog[id].faq, expected.faq, 'Repeat navigation must not duplicate FAQ');
  }
});

test('published cross-save answer keeps console first-login restriction separate from Steam exception', () => {
  const route = resolveRoute('/topics/aniimo-cross-save/');
  const text = JSON.stringify(route.searchSuggestionTopic);
  assert.match(text, /only chance/);
  assert.match(text, /later through in-game Email Link/);
  assert.match(text, /does not override the one-time console/);
  assert.match(text, /Different servers keep independent data/);
  assert.ok(pageFaqsForRoute(route).some(([, answer]) => /separate case/.test(answer)));
});

// Unverified creature art must not become a literal /null schema URL.
test('creature Article uses the player description and a real fallback image', () => {
 const route = resolveRoute('/aniimo/bolty/');
 const article = structuredDataForRoute(route).find(x => x['@type'] === 'Article');
 assert.equal(article.description, route.description);
 assert.ok(article.image.startsWith('https://'));
 assert.doesNotMatch(article.image, /null|undefined/);
});
