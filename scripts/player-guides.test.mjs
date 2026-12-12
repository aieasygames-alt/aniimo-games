import { applySeasonTwoReview } from "../data/content/season-two.js";
import { applyDecemberReview } from '../data/content/december-rollover.js';
import test from "node:test";
import assert from "node:assert/strict";
import { aniimo } from "../data/content.js";
import { detailPlayerGuides, habitatGuide, playerTopicReviews } from "../data/content/player-guides.js";
import { resolveRoute, pageFaqsForRoute, structuredDataForRoute } from "../src/lib/routes.js";

test("focused guides preserve base identities and isolate Rainfall typing", () => {
  const coraliz = aniimo.find((item) => item.id === "coraliz");
  assert.deepEqual(coraliz.elements, ["Rock", "Water"]);
  assert.deepEqual(coraliz.playerGuide.variants[1].elements, ["Rock"]);
  assert.equal(coraliz.playerGuide.sources.filter(([, url]) => url.includes("/item/002/")).length, 2);
  const somniwing = aniimo.find((item) => item.id === "somniwing");
  assert.equal(somniwing.sourceForm, "Prismana");
  assert.deepEqual(somniwing.habitats, []);
  const geoclaw = aniimo.find((item) => item.id === "geoclaw");
  assert.deepEqual(geoclaw.habitats, []);
  assert.equal(geoclaw.playerGuide.breakThreshold, 6);
  assert.match(geoclaw.playerGuide.points.flat().join(" "), /not universal invulnerability/);
});

test("focused player answers reach route FAQs without changing Article schema", () => {
  for (const [id, guide] of Object.entries(detailPlayerGuides)) {
    const path = `/aniimo/${id}/`;
    const route = resolveRoute(path);
    assert.equal(route.detail.playerGuide, guide);
    const serialized = JSON.stringify(structuredDataForRoute(route, pageFaqsForRoute(route)));
    for (const [question] of guide.faq) {
      assert.ok(pageFaqsForRoute(route).some(([q]) => q === question));
      assert.ok(serialized.includes('"@type":"Article"'));
    }
  }
});

test("published workflows replace stale placeholders on all four guide routes", () => {
  for (const [slug, review] of Object.entries(playerTopicReviews)) {
    const path = `/${slug.startsWith("egg-") ? "mechanics" : "guides"}/${slug}/`;
    const route = resolveRoute(path);
    const topic = route.officialPitchTopic || route.mechanicDeepDiveTopic;
    assert.equal(topic.playerWorkflow, true);
    const expected = structuredClone(review);
    expected.slug = slug;
    applyDecemberReview(expected);
    applySeasonTwoReview(expected);
    assert.equal(topic.title, expected.title);
    for (const point of expected.points) assert.ok(topic.points.some(actual => JSON.stringify(actual) === JSON.stringify(point)), point[0]);
    assert.ok(topic.links.every(([, href]) => href !== path));
    assert.doesNotMatch(JSON.stringify(topic.points), /Internal links|Where will.*updated|after launch/i);
  }
  const rewards = JSON.stringify(playerTopicReviews["egg-heist-rewards"]);
  assert.match(rewards, /not a guaranteed drop/);
  assert.match(rewards, /not a guaranteed drop or a bonus to egg odds/);
  assert.match(rewards, /Inventory Warehouse/);
  assert.ok(habitatGuide.links.filter(([, href]) => href.startsWith("/")).every(([, href]) => resolveRoute(href).detail));
});
