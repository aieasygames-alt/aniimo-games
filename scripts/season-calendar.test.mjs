import test from 'node:test';
import assert from 'node:assert/strict';
import { liveUpdate, eventStatus, eventSchedule } from '../data/content/freshness.js';
import { resolveRoute, pageFaqsForRoute, structuredDataForRoute } from '../src/lib/routes.js';
import { contentModifiedForRoute } from '../data/content/page-revisions.js';

test('date-only and open-ended preview events do not claim live access or invented resets', () => {
 const research = liveUpdate.events.find(e => e.name === 'Field Research: Investigate the Anomaly');
 assert.equal(research.endDate, undefined);
 assert.equal(research.recurrence, undefined);
 assert.equal(eventStatus(research, new Date('2026-12-04T00:00Z')), 'Upcoming');
 assert.equal(eventStatus(research, new Date('2026-12-10T00:00Z')), 'Check in client');
 assert.equal(eventStatus(research, new Date('2027-04-01T00:00Z')), 'Check in client');
 assert.doesNotMatch(eventSchedule(research), /undefined|Invalid/);
 assert.match(eventSchedule(research), /end date and reset hour not announced/);
 const stashix = liveUpdate.events.find(e => e.name === 'Vein Abundance: Prismana Stashix');
 assert.equal(eventStatus(stashix, new Date('2026-12-27T09:59Z')), 'Upcoming');
 assert.equal(eventStatus(stashix, new Date('2027-01-03T23:59Z')), 'Check in client');
 assert.equal(eventStatus(stashix, new Date('2027-01-04T12:00Z')), 'Ended');
});

test('Scrubbit source forms remain distinct from future Prismana acquisition', () => {
 const r=resolveRoute('/aniimo/scrubbit/'), d=r.detail, guide=d.playerGuide;
 assert.deepEqual(d.habitats, ['Rosy Mirelands']);
 assert.match(d.source, /basic-form/);
 assert.equal(guide.sources.length,3);
 assert.ok(guide.sources.some(([,u])=>u.includes('rainfall-form')));
 assert.match(JSON.stringify(guide), /HP 112, BREAK 107, ATK 88/);
 assert.match(JSON.stringify(guide), /at least ten|At least ten/);
 assert.match(JSON.stringify(guide), /no transformation recipe|no exact unlock procedure/);
 assert.match(JSON.stringify(guide), /Neither page establishes a Prismana skill kit/);
 for (const [,path] of guide.relatedGuides) assert.notEqual(resolveRoute(path).type,'not-found');
 const schema=structuredDataForRoute(r,pageFaqsForRoute(r));
 assert.equal(schema.find(x=>x['@type']==='Article').dateModified,'2026-12-04');
});

test('seven revised canonical entries publish accurate metadata without speculative roster pages', () => {
 for (const path of ['/aniimo/scrubbit/','/guides/aniimo-prismatic-energy/','/guides/aniimo-season-2/','/events/','/weekly-plan/','/map/','/topics/aniimo-characters/']) {
  const r=resolveRoute(path);
  assert.notEqual(r.type,'not-found');
  assert.equal(contentModifiedForRoute(r),'2026-12-04');
 }
 for (const name of ['jartillary','stashix','stromp']) assert.equal(resolveRoute(`/aniimo/${name}/`).type,'not-found');
});
