import test from 'node:test';
import assert from 'node:assert/strict';
import { aniimo } from '../data/content.js';
import { discoveryDetails, discoveryDetailAdditions } from '../data/content/discovery-details.js';
import { discoveryTopicReviews } from '../data/content/discovery-review.js';
import { resolveRoute, prerenderRoutes, pageFaqsForRoute } from '../src/lib/routes.js';
import { contentModifiedForRoute } from '../data/content/page-revisions.js';

export const discoveryPaths = [
 ...Object.keys({...discoveryDetails,...discoveryDetailAdditions}).map(id=>`/aniimo/${id}/`),
 '/topics/aniimo-characters/', '/mechanics/twine-abilities/', '/aniimo-roles/', '/aniimo-beginner-mistakes/',
];
test('discovery decisions publish on ten resolved routes with valid links and material dates',()=>{
 const paths = new Set(prerenderRoutes());
 assert.equal(new Set(discoveryPaths).size,10);
 for (const path of discoveryPaths) {
  const route=resolveRoute(path);
  const body=route.detail?.playerGuide || Object.values(route).find(v=>v?.decision);
  assert.ok(body?.decision,path);
  assert.equal(contentModifiedForRoute(route),path === '/topics/aniimo-characters/' ? '2026-12-04' : '2026-12-02',path);
  for(const row of body.decision.rows) assert.equal(row.length,body.decision.headers.length);
  for(const [,href] of [...(body.links||[]),...(body.relatedGuides||[])]) if(href.startsWith('/')) assert.ok(paths.has(href),`${path} → ${href}`);
  assert.ok(pageFaqsForRoute(route).length>0,path);
 }
 for(const [slug,review] of Object.entries(discoveryTopicReviews)) {
  const path=discoveryPaths.find(p=>p.endsWith('/'+slug+'/'));
  assert.deepEqual(Object.values(resolveRoute(path)).find(v=>v?.slug===slug).decision,review.decision);
 }
});
test('Hummin form habitats, restricted recovery and traversal limits remain distinct',()=>{
 const hummin=aniimo.find(v=>v.id==='hummin');
 assert.ok(!hummin.habitats.includes('Sea of Flowers'),'Mountain habitat must not contaminate Basic');
 const text=JSON.stringify(hummin.playerGuide);
 assert.match(text,/Sea of Flowers and Berylline Vale/);
 assert.match(text,/color wording alone cannot identify/i);
 const tuckin=aniimo.find(v=>v.id==='tuckin');
 assert.deepEqual(tuckin.habitats,[]);
 assert.match(JSON.stringify(tuckin.playerGuide),/not described as a 50% self-heal/);
 const tromber=aniimo.find(v=>v.id==='tromber');
 assert.equal(tromber.pathfinding,'Fly Lv. 2');
 assert.match(JSON.stringify(tromber.playerGuide),/takes more damage while airborne/);
 assert.match(JSON.stringify(discoveryTopicReviews['twine-abilities']),/not a timed speed measurement/);
});
