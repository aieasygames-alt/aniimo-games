import test from 'node:test';
import assert from 'node:assert/strict';
import { combatChoiceDetails } from '../data/content/combat-choice-details.js';
import { resolveRoute, prerenderRoutes } from '../src/lib/routes.js';
import { contentModifiedForRoute } from '../data/content/page-revisions.js';
test('six combat-choice guides resolve with complete decision tables and valid destinations',()=>{
 const paths=new Set(prerenderRoutes());
 assert.equal(Object.keys(combatChoiceDetails).length,6);
 for(const [id,guide] of Object.entries(combatChoiceDetails)){
  const route=resolveRoute(`/aniimo/${id}/`);
  assert.deepEqual(route.detail.playerGuide,guide);
  assert.equal(contentModifiedForRoute(route), id === 'scorchhowl' ? '2026-12-03' : '2026-12-02');
  for(const row of guide.decision.rows) assert.equal(row.length,guide.decision.headers.length);
  for(const [,href] of guide.relatedGuides) assert.ok(paths.has(href),href);
 }
});
test('new source observations keep exact-form and resource boundaries',()=>{
 const stellarys=resolveRoute('/aniimo/stellarys/').detail;
 const cornet=resolveRoute('/aniimo/cornet/').detail;
 assert.equal(stellarys.pathfinding,'Fly Lv. 1');
 assert.equal(cornet.pathfinding,'Fly Lv. 2');
 assert.deepEqual(resolveRoute('/aniimo/inferlupa/').detail.habitats,[]);
 assert.match(JSON.stringify(combatChoiceDetails.scorchhowl),/consumes all remaining EP/);
 assert.match(JSON.stringify(combatChoiceDetails.iris),/does not explicitly state/);
 assert.match(JSON.stringify(combatChoiceDetails.inferlupa),/not describe an EP refill/);
});
