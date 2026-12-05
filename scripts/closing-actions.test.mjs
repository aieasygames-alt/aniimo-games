import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveRoute, pageFaqsForRoute, structuredDataForRoute} from '../src/lib/routes.js';
import {contentModifiedForRoute} from '../data/content/page-revisions.js';
import {liveUpdate, eventStatus} from '../data/content/freshness.js';

test('refund cutoff is shared globally while creature acquisition remains form-specific', () => {
 const reset = liveUpdate.events.find(e => e.name === 'Gracewing reset');
 assert.equal(new Set(reset.serverWindows.map(w=>Date.parse(w.endsBefore))).size, 1);
 assert.equal(eventStatus(reset, new Date('2026-12-10T19:59:59Z')), 'Check in client');
 assert.equal(eventStatus(reset, new Date('2026-12-10T20:00:00Z')), 'Ended');
 assert.equal(Date.parse('2026-12-11T04:00:00+08:00'),Date.parse('2026-12-10T20:00:00Z'));
 const guide=resolveRoute('/guides/gracewing-reset/').officialPitchTopic;
 assert.equal(guide.decision.rows.length,4);
 assert.match(JSON.stringify(guide.faq), /same instant/);
 const glameep=resolveRoute('/aniimo/glameep/').detail.playerGuide;
 assert.equal(glameep.checked, '2026-12-01');
 assert.match(JSON.stringify(glameep.points), /December 6 at 19:59 UTC/);
 assert.match(JSON.stringify(glameep.points), /no further Glameep return date/);
 assert.equal(resolveRoute('/aniimo/gracewing/').detail.playerGuide.checked,'2026-12-01');
});

test('closing actions have matching FAQ schema and do not promise unresolved Dash access', () => {
 const dash=resolveRoute('/guides/aniimo-dash/').officialPitchTopic;
 assert.deepEqual(dash.decision.rows.map(r=>r[1]),['Group Races','Group Races','Full Throttle','Full Throttle']);
 assert.match(JSON.stringify(dash.points), /not a newly announced Dash shutdown/);
 for(const p of ['/guides/gracewing-reset/','/guides/aniimo-dash/','/aniimo/glameep/','/aniimo/gracewing/']) {
  const r=resolveRoute(p);
  assert.equal(contentModifiedForRoute(r),'2026-12-05');
  const faqs=pageFaqsForRoute(r), schema=structuredDataForRoute(r, faqs);
  const faqSchema=schema.find(x=>x['@type']==='FAQPage');
  if (r.detail) {
   assert.ok(faqs.some(([q]) => q.includes('December 7') || q.includes('refund rules')));
  } else assert.deepEqual(faqSchema.mainEntity.map(x=>x.name), faqs.map(x=>x[0]));
 }
});
