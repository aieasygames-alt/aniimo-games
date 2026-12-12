import { applySeasonTwoReview } from "../data/content/season-two.js";
import test from "node:test";
import assert from "node:assert/strict";
import { applyDiscoveryReview } from "../data/content/discovery-review.js";
import { entryReviews } from "../data/content/entry-guides.js";
import { prerenderRoutes, resolveRoute, pageFaqsForRoute } from "../src/lib/routes.js";

test("reviewed entry pages resolve with shared visible and schema FAQs and valid related links", () => {
  const found = new Set();
  for (const path of prerenderRoutes()) {
    const route = resolveRoute(path);
    const topic = route.socialIntentTopic || route.glossaryTopic || route.conversionTopic || route.searchSuggestionTopic || route.troubleshootingTopic || route.mechanicDeepDiveTopic || route.mediaDetailTopic || route.officialPitchTopic || route.localizedTopic;
    if (!topic || !entryReviews[topic.slug]) continue;
    found.add(topic.slug);
    const expected = structuredClone(entryReviews[topic.slug]);
    expected.slug=topic.slug;
    applyDiscoveryReview(expected);
    applySeasonTwoReview(expected);
    assert.deepEqual(topic.faq, expected.faq, path);
    assert.deepEqual(pageFaqsForRoute(route), topic.faq, path);
    for (const [,href] of topic.links) if (href.startsWith("/")) assert.notEqual(resolveRoute(href).type, "not-found", href);
    assert.doesNotMatch(JSON.stringify([topic.intro,topic.points,topic.faq]), /before launch|launch verification|Update workflow|commercial-intent/);
  }
  assert.equal(found.size, Object.keys(entryReviews).length);
});
