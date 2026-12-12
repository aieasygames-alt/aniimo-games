import { applySeasonTwoReview } from "../data/content/season-two.js";
import { applyDecemberReview } from '../data/content/december-rollover.js';
import { applyTaskExpansionReview } from "../data/content/task-expansion-review.js";
import test from 'node:test';
import assert from 'node:assert/strict';
import { applySearchIntentReview } from '../data/content/search-intent-review.js';
import { explorationGuideTopics, explorationGuideReviews } from '../data/content/exploration-guides.js';
import { officialPitchTopics, regions } from '../data/content.js';
import { resolveRoute, pageFaqsForRoute, prerenderRoutes, structuredDataForRoute } from '../src/lib/routes.js';
const beginner = new Set(['aniimo-best-settings', 'aniimo-elements', 'aniimo-first-hour-guide']);
const pathFor = slug => `/${beginner.has(slug) ? '' : slug === 'aniimo-combat' ? 'topics/' : 'guides/'}${slug}/`;
test('exploration guides have real routes, matching FAQ/schema and discoverable related links', () => {
 const prerendered = new Set(prerenderRoutes());
 for (const original of [...explorationGuideTopics, ...Object.values(explorationGuideReviews)]) {
  const expected = structuredClone(original);
  applySearchIntentReview(expected);
  applyTaskExpansionReview(expected);
  applyDecemberReview(expected);
    applySeasonTwoReview(expected);
  const path = pathFor(expected.slug), route = resolveRoute(path);
  assert.equal(route.title, expected.title, path);
  assert.ok(prerendered.has(path), path);
  assert.deepEqual(pageFaqsForRoute(route), expected.faq);
  assert.equal(structuredDataForRoute(route).find(x => x['@type'] === 'Article').dateModified, expected.updated === '2026-12-12' ? '2026-12-12' : expected.updated === '2026-12-04' ? '2026-12-04' : expected.updated === '2026-12-03' ? '2026-12-03' : expected.updated === '2026-12-01' ? '2026-12-01' : expected.slug === 'aniimo-elements' ? '2026-11-30' : '2026-11-28');
  for (const [, href] of expected.links.filter(([, href]) => href.startsWith('/'))) assert.notEqual(resolveRoute(href).type, 'not-found', `${path}: ${href}`);
  assert.doesNotMatch(JSON.stringify(expected), /after launch|pre-launch|SEO|Internal links/i);
 }
 for (const topic of explorationGuideTopics) assert.ok(officialPitchTopics.some(x => x.slug === topic.slug));
});
test('spawn, reward and element advice preserves the conditions that change player decisions', () => {
 const text = slug => JSON.stringify(explorationGuideTopics.find(x => x.slug === slug) || explorationGuideReviews[slug]);
 assert.match(text('aniimo-prismatic-energy'), /your own world, rather than the host/);
 assert.match(text('aniimo-prismatic-energy'), /not a guaranteed spawn/);
 assert.match(text('aniimo-pathfinder-challenge'), /without additional rewards/);
 assert.match(text('aniimo-pathfinder-challenge'), /daily and weekly Affinity limits/);
 assert.match(text('aniimo-holo-battle'), /must be claimed manually/);
 assert.match(text('aniimo-holo-battle'), /does not state a timezone/);
 assert.match(text('aniimo-elements'), /at least six, not five/);
 assert.match(text('aniimo-elements'), /not permission to substitute either material/);
 assert.match(text('aniimo-best-settings'), /Function Menu/);
 assert.match(text('aniimo-best-settings'), /Samsung Galaxy S25 Ultra/);
 for (const region of regions) {
  assert.doesNotMatch(JSON.stringify([region.guideNote, region.map?.searchIntent, region.map?.practicalNotes, region.map?.startHere]), /after launch|search demand|search visibility|search visitors/i);
 }
});
