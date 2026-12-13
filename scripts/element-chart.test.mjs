import test from "node:test";
import assert from "node:assert/strict";
import { aniimo } from "../data/content.js";
import {
  ELEMENTS,
  analyzeTeamCoverage,
  attackMultiplier,
  counterBreakdown,
  formatMultiplier,
  normalizeElement,
  singleMultiplier,
  suggestCounterAdditions,
} from "../src/lib/element-chart.js";

test("element normalization maps Rock/Earth and Light/Holy aliases cleanly", () => {
  assert.equal(normalizeElement("Earth"), "Rock");
  assert.equal(normalizeElement("ground"), "Rock");
  assert.equal(normalizeElement("Holy"), "Light");
  assert.equal(normalizeElement("Electric"), "Lightning");
  assert.equal(normalizeElement("Unknown"), null);
});

test("single-element matrix enforces 1.6x, 0.625x and Dark-vs-Dark 1.0x mirror rule", () => {
  assert.equal(ELEMENTS.length, 9);
  assert.equal(singleMultiplier("Fire", "Ice"), 1.6);
  assert.equal(singleMultiplier("Water", "Fire"), 1.6);
  assert.equal(singleMultiplier("Lightning", "Water"), 1.6);
  assert.equal(singleMultiplier("Ice", "Water"), 1.6);
  assert.equal(singleMultiplier("Fire", "Fire"), 0.625);
  assert.equal(singleMultiplier("Water", "Water"), 0.625);
  assert.equal(singleMultiplier("Dark", "Dark"), 1);
});

test("dual-type stacking produces 2.56x double weakness, 0.39x double resist and 1.0x cancellation", () => {
  // Rock / Ice takes 1.6x from Water? Water hits Rock 1.6x and Ice 0.625x => 1.0x neutral cancellation
  assert.equal(attackMultiplier("Water", ["Rock", "Ice"]), 1);
  // Grass / Water (Bubbeep): Fire hits Grass 1.6x and Water 0.625x => 1.0x neutral
  assert.equal(attackMultiplier("Fire", ["Grass", "Water"]), 1);
  // Water / Rock (Coraliz): Grass hits both Water and Rock for 1.6x => 2.56x double weakness!
  assert.equal(attackMultiplier("Grass", ["Water", "Rock"]), 2.56);
  assert.equal(formatMultiplier(2.56), "2.56×");
  // Fire / Water resists Fire twice => 0.39x
  assert.equal(attackMultiplier("Fire", ["Fire", "Water"]), 0.39);
  assert.equal(formatMultiplier(0.39), "0.39×");

  const coralizCounters = counterBreakdown(["Water", "Rock"]);
  assert.ok(coralizCounters.doubleWeak.includes("Grass"));
});

test("team synergy analyzer detects coverage gaps, stacked weaknesses and recommends valid additions", () => {
  const coraliz = aniimo.find((item) => item.id === "coraliz");
  const emberpup = aniimo.find((item) => item.id === "emberpup");
  const analysis = analyzeTeamCoverage([coraliz, emberpup]);

  assert.ok(analysis.coveredOffense.includes("Fire"));
  assert.ok(analysis.coveredOffense.includes("Ice"));
  assert.ok(analysis.coveredOffense.includes("Grass"));
  assert.ok(analysis.defensiveThreats.some((threat) => threat.element === "Grass" && threat.doubleWeakMembers.includes("Coraliz")));

  const suggestions = suggestCounterAdditions([coraliz, emberpup], aniimo, 4);
  assert.equal(suggestions.length, 4);
  assert.ok(suggestions.every((entry) => entry.item.status === "Confirmed" && entry.reasons.length > 0));
});
