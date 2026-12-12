import test from 'node:test';
import assert from 'node:assert/strict';
import { applySearchIntentReview } from '../data/content/search-intent-review.js';
import { applyDiscoveryReview } from '../data/content/discovery-review.js';
import { systemGuideReviews } from '../data/content/system-guides.js';
import { resolveRoute, pageFaqsForRoute } from '../src/lib/routes.js';
const beginner = new Set(['what-is-twine', 'aniimo-roles', 'aniimo-beginner-mistakes']);
export const guidePath = slug => `/${beginner.has(slug) ? '' : slug === 'twine-abilities' ? 'mechanics/' : 'topics/'}${slug}/`;
test('system guide repairs reach real routes and FAQs without editorial placeholders', () => {
  for (const [slug, original] of Object.entries(systemGuideReviews)) {
    const review = structuredClone(original);
    review.slug = slug;
    applySearchIntentReview(review);
    applyDiscoveryReview(review);
    const path = guidePath(slug);
    const route = resolveRoute(path);
    const topic = route.beginnerTopic || route.searchSuggestionTopic || route.mechanicDeepDiveTopic;
    assert.ok(topic, path);
    assert.equal(route.title, review.title);
    assert.equal(route.description, review.description);
    assert.equal(topic.playerWorkflow, true);
    assert.deepEqual(pageFaqsForRoute(route), review.faq);
    assert.ok(topic.links.every(([, href]) => !href.startsWith('/') || resolveRoute(href).type !== 'not-found'), path);
    assert.doesNotMatch(JSON.stringify(review), /after launch|SEMrush|Internal links|pre-launch|Lumin\/Gamma\/Nova/i);
  }
});
test('progression and appearance advice preserves costly-action restrictions', () => {
  const evolution = JSON.stringify(resolveRoute(guidePath('aniimo-evolution-list')).searchSuggestionTopic);
  assert.match(evolution, /already unlocked Prismana Form/);
  assert.match(evolution, /main element type/);
  assert.match(evolution, /not a proven parent-child chain/);
  const shiny = JSON.stringify(resolveRoute(guidePath('aniimo-shiny')).searchSuggestionTopic);
  assert.match(shiny, /same individual/);
  assert.match(shiny, /cannot be used on Irisalis, Helion or Lunara/);
  assert.match(shiny, /no exact hue probabilities/);
  const solo = JSON.stringify(resolveRoute(guidePath('aniimo-solo')).searchSuggestionTopic);
  assert.match(solo, /star rewards must be claimed manually/);
  assert.match(solo, /does not prove a solo queue/);
});
