import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { consolidatedRoutes } from '../src/lib/consolidated-routes.js';
import { fullSitemapRoutes, prerenderRoutes, resolveRoute, navigationTarget, pageFaqsForRoute } from '../src/lib/routes.js';
import { localizedTopics, searchSuggestionTopics, troubleshootingTopics } from '../data/content.js';

test('consolidated entries have one-hop permanent destinations, stay out of sitemaps and preserve navigation state', () => {
 const rules = readFileSync('public/_redirects', 'utf8');
 for (const [old, target] of Object.entries(consolidatedRoutes)) {
   assert.ok(!consolidatedRoutes[target], `Redirect chain: ${old}`);
   assert.equal(resolveRoute(old).redirectTo, target);
   assert.ok(fullSitemapRoutes().includes(target), `Missing destination: ${target}`);
   assert.ok(!fullSitemapRoutes().includes(old), `Retired URL in sitemap: ${old}`);
   assert.ok(prerenderRoutes().includes(old), `Missing static compatibility: ${old}`);
   assert.ok(rules.split('\n').includes(`${old} ${target} 301`));
   assert.ok(rules.split('\n').includes(`${old.slice(0,-1)} ${target} 301`));
   assert.deepEqual(navigationTarget(`${old}?from=saved#claim`), {path: target, href: `${target}?from=saved#claim`});
 }
});

test('revised support articles preserve account-linking and server distinctions without search-planning copy', () => {
 for (const slug of ['aniimo-platforms', 'aniimo-steam-deck', 'aniimo-region-availability']) {
   const topic = [...searchSuggestionTopics, ...troubleshootingTopics].find(x => x.slug === slug);
   assert.ok(topic?.playerWorkflow);
   const text = JSON.stringify(topic);
   assert.doesNotMatch(text, /GSC|high-intent|Search Console|after PC launch/);
   assert.match(text, /server/i);
   assert.match(text, /account/i);
   assert.equal(topic.updated, slug === 'aniimo-platforms' ? '2026-11-30' : slug === 'aniimo-steam-deck' ? '2026-12-12' : '2026-12-03');
 }
});

test('French and German articles carry usable localized guidance and matching FAQ data', () => {
 const topics = localizedTopics.filter(x => ['fr','de'].includes(x.locale));
 assert.equal(topics.length, 11);
 for (const topic of topics) {
   assert.equal(topic.updated, ['aniimo-date-de-sortie','wann-kommt-aniimo'].includes(topic.slug) ? '2026-12-03' : '2026-11-30');
   assert.ok(topic.points.length >= 4);
   assert.ok(topic.faq.length);
   assert.doesNotMatch(JSON.stringify(topic), /GSC|high-intent|Next Checks|after launch/);
   assert.ok(topic.links.some(([,url]) => url.includes('/100089')));
 }
});

test('priority skill explanations distinguish consumed states, marks and conditional resource arithmetic', async () => {
 const {aniimo} = await import('../data/content.js');
 const records = Object.fromEntries(['nimbi','helion','lunara','irisalis'].map(id=>[id,aniimo.find(x=>x.id===id)]));
 for (const item of Object.values(records)) {
   assert.equal(item.playerGuide.points.length,['nimbi','irisalis'].includes(item.id) ? 5 : 4);
   assert.equal(item.playerGuide.sources[0][1],item.source);
   assert.equal(item.updated,['nimbi','irisalis'].includes(item.id) ? '2026-12-03' : '2026-11-30');
 }
 assert.match(JSON.stringify(records.nimbi.playerGuide),/3 percentage points/);
 assert.match(JSON.stringify(records.helion.playerGuide),/Solar Halo alone/);
 assert.match(JSON.stringify(records.lunara.playerGuide),/not an observed healing-per-second/);
 assert.match(JSON.stringify(records.irisalis.playerGuide),/Basic and other forms/);
});

test('FAQ schema avoids unrelated static-page answers', () => {
 assert.deepEqual(pageFaqsForRoute(resolveRoute('/privacy-policy/')), []);
 const questions = pageFaqsForRoute(resolveRoute('/codes/'));
 assert.equal(questions.length, 3);
 assert.match(questions[0][1], /does not establish that no codes exist/);
 const source = readFileSync('src/pages/pages.jsx', 'utf8');
 assert.match(source.slice(source.indexOf('export function CodesPage'), source.indexOf('export function RewardsPage')), /FaqBlock items=\{faqs.codes\}/);
});


test('duplicate location entries lead to the complete habitat guide and wrong portraits use an accessible fallback', async () => {
 const {aniimo, regions} = await import('../data/content.js');
 const {locationTopicPath, regionPath} = await import('../src/lib/routes.js');
 const {rejectedCreatureImages} = await import('../data/content/image-identity-review.js');
 for (const region of regions) {
   const old = `/locations/${region.id}/`;
   assert.equal(consolidatedRoutes[old], regionPath(region));
   assert.equal(locationTopicPath(region), regionPath(region));
   assert.equal(resolveRoute(resolveRoute(old).redirectTo).regionDetail.id, region.id);
 }
 for (const [id, review] of Object.entries(rejectedCreatureImages)) {
   const item = aniimo.find(x => x.id === id);
   assert.equal(item.image, null, `Wrong portrait restored: ${id}`);
   assert.equal(item.imageFallback, 'initial');
   assert.equal(item.source, review.source);
   assert.equal(item.review.matched, true);
   assert.ok(item.skills.length, `Gameplay guide lost: ${id}`);
 }
});


test('Cloudflare exact redirects precede wildcard rules so new consolidations stay in the static rule set', () => {
 const lines = readFileSync('public/_redirects','utf8').split('\n').filter(x => x.trim() && !x.startsWith('#'));
 let dynamic = false;
 let staticCount = 0, dynamicCount = 0;
 for (const line of lines) {
   const source = line.split(/\s+/)[0];
   if (source.includes('*') || /\/:[A-Za-z]/.test(source)) { dynamic = true; dynamicCount++; }
   else { assert.equal(dynamic, false, `Static rule after wildcard: ${line}`); staticCount++; }
 }
 assert.ok(staticCount <= 2000);
 assert.ok(dynamicCount <= 100);
});


test('every active creature portrait matches a reviewed file fingerprint and selected-form source', async () => {
 const {aniimo} = await import('../data/content.js');
 const {createHash} = await import('node:crypto');
 const approved = JSON.parse(readFileSync('data/content/retained-image-identities.json', 'utf8'));
 const active = aniimo.filter(item => item.image);
 assert.equal(new Set(approved.map(row => row.id)).size, approved.length);
 assert.deepEqual(active.map(item => item.id).sort(), approved.map(row => row.id).sort());
 for (const item of active) {
   const review = approved.find(row => row.id === item.id);
   assert.equal(review.identityMatches, true);
   assert.equal(item.source, review.source, `Selected form changed: ${item.id}`);
   assert.equal(item.image, review.asset, `Portrait assignment changed: ${item.id}`);
   assert.equal(createHash('sha256').update(readFileSync(`public${item.image}`)).digest('hex'), review.sha256, `Reviewed image bytes changed: ${item.id}`);
 }
});
