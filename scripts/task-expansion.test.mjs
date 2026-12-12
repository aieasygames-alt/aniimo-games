import { applySeasonTwoReview } from "../data/content/season-two.js";
import { decemberReviews } from '../data/content/december-rollover.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { aniimo, regions } from '../data/content.js';
import { collectionGuide } from '../data/content/collection-guides.js';
import { taskExpansionReviews } from '../data/content/task-expansion-review.js';
import { prerenderRoutes, resolveRoute } from '../src/lib/routes.js';

test('expanded region choices belong to their reviewed habitat and keep original evidence dates', () => {
 for (const region of regions.filter(region => region.taskGuide)) {
  for (const [id] of region.taskGuide.targets) {
   const item = aniimo.find(item => item.id === id);
   assert.ok(item?.review?.matched, `Unmatched target ${id}`);
   assert.ok(item.habitats.includes(region.wikiHabitat), `Wrong habitat ${region.id}/${id}`);
  }
  assert.equal(region.routeReviewed, '2026-12-01');
  assert.notEqual(region.checked, region.routeReviewed, 'Editorial update must not refresh habitat survey date');
 }
});

test('role comparison shortlist uses matching reviewed forms and a valid comparator selection', () => {
 for (const role of ['heal','regen','support']) {
  const guide = collectionGuide(aniimo, 'role', role);
  assert.ok(guide.decision);
  for (const id of guide.candidates) assert.ok(guide.items.some(item => item.id === id), `${role}: ${id}`);
  for (const row of guide.decision.rows) assert.equal(row.length, guide.decision.headers.length);
 }
 const regen = collectionGuide(aniimo, 'role', 'regen').decision.rows.flat().join(' ');
 assert.match(regen,/Grass-type teammates/);
 assert.match(regen,/rate modifier, not 24 EP/);
 const support = collectionGuide(aniimo, 'role', 'support').decision.rows.flat().join(' ');
 assert.match(support,/opposite-sex/);
 assert.match(support,/next Chirpi family member/);
});

test('all twelve task flows reach resolved topic bodies and valid destinations', () => {
 const paths = prerenderRoutes();
 for (const [slug, review] of Object.entries(taskExpansionReviews)) {
  const path = paths.find(path => path.endsWith('/'+slug+'/'));
  assert.ok(path, slug);
  const topic = Object.values(resolveRoute(path)).find(value => value?.slug === slug);
  const expected = {slug, decision: decemberReviews[slug]?.decision || review.decision};
  applySeasonTwoReview(expected);
  assert.deepEqual(topic.decision, expected.decision, `Wrong late review order: ${slug}`);
  for (const [,href] of review.links) assert.ok(paths.includes(href), `Unknown link ${href}`);
 }
 const download = Object.values(resolveRoute('/troubleshooting/aniimo-download-not-available/')).find(value=>value?.slug);
 assert.match(download.points.flat().join(' '), /94%.*Quick Repair/);
});
