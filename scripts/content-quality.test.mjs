import test from "node:test";
import assert from "node:assert/strict";
import { aniimo } from "../data/content/aniimo.js";
import { pageFaqsForRoute, fullSitemapRoutes } from "../src/lib/routes.js";
import { eventStatus, eventSchedule, liveUpdate } from "../data/content/freshness.js";
import { readFileSync } from "node:fs";
import { isIndexableAniimo, resolveRoute } from "../src/lib/routes.js";
import { regions } from "../data/content/regions.js";

test("all remaining 87 identities have a recorded audit outcome and exact source binding", () => {
  const pages = JSON.parse(readFileSync(new URL("../research/aniimo-2026-11-27/pages.json", import.meta.url)));
  assert.equal(pages.length, 82);
  const unresolved = ["witchin", "cheekie", "wavwal", "malangel", "malevsera"];
  assert.equal(aniimo.filter((item) => item.review.matched && item.review.checked === "2026-11-27").length, 85);
  for (const page of pages) {
    const item = aniimo.find((entry) => entry.id === page.name.toLowerCase());
    assert.equal(item.source, page.source);
    assert.equal(item.no, page.no);
    assert.deepEqual([...item.elements, item.role], page.tags);
    assert.deepEqual(item.habitats, page.habitats);
    assert.ok(item.skills.length > 0);
    assert.ok(item.skills.every(([name]) => !["Combat Skills", "Innate Skills"].includes(name)));
    assert.ok(isIndexableAniimo(item));
  }
  for (const id of unresolved) {
    const item = aniimo.find((entry) => entry.id === id);
    assert.equal(item.review.matched, false);
    assert.equal(item.no, "Unverified");
    assert.deepEqual(item.habitats, []);
    assert.deepEqual(item.forms, []);
    assert.equal(isIndexableAniimo(item), false);
    assert.ok(!fullSitemapRoutes().includes(`/aniimo/${id}/`));
    assert.equal(resolveRoute(`/aniimo/${id}/`).detail.id, id);
  }
});

test("regional number collisions and Prismana-only identity do not overwrite other records", () => {
  const get = (id) => aniimo.find((entry) => entry.id === id);
  assert.equal(get("emberpup").no, get("reefish").no);
  assert.notEqual(get("emberpup").source, get("reefish").source);
  assert.match(get("reefish").source, /basic-form\/300301$/);
  assert.equal(get("somniwing").sourceForm, "Prismana");
  assert.deepEqual(get("somniwing").elements, ["Wind", "Grass"]);
  assert.deepEqual(get("somniwing").habitats, []);
  assert.equal(get("dazmand").no, "10002");
  assert.equal(get("fulmintis").no, "10003");
  for (const [id, alias] of [["bolty", "nimbi"], ["blazen", "turbo"], ["fentuft", "dreaple"]]) {
    assert.ok(!get(id).aliases.includes(alias));
    assert.equal(resolveRoute(`/aniimo/${alias}/`).detail.id, alias);
    assert.ok(!readFileSync("public/_redirects", "utf8").includes(`/aniimo/${alias}/ /aniimo/${id}/`));
  }
});

test("region associations derive from reviewed habitats, including The Mistwoods naming", () => {
  for (const region of regions) {
    assert.deepEqual(region.aniimo, aniimo.filter((item) => item.habitats.includes(region.wikiHabitat)).map((item) => item.name));
  }
  const blitzwood = regions.find((region) => region.id === "blitzwood");
  assert.ok(!blitzwood.aniimo.includes("Eko"));
  assert.ok(!blitzwood.aniimo.includes("Eklue"));
  assert.ok(regions.find((region) => region.id === "mistwoods").aniimo.includes("Leafy"));
});

test("reviewed official records retain form-specific source and honest unknowns", () => {
  for (const [id, no, elements, role] of [
    ["celestis", "005", ["Dark"], "DPS"],
    ["budclaw", "023", ["Rock", "Grass"], "BREAK"],
    ["susuta", "049", ["Water"], "BREAK"],
  ]) {
    const item = aniimo.find((entry) => entry.id === id);
    assert.equal(item.no, no);
    assert.deepEqual(item.elements, elements);
    assert.equal(item.role, role);
    assert.equal(item.stage, "Unverified");
    assert.match(item.source, new RegExp(`/item/${no}/basic-form$`));
    assert.equal(item.review.checked, "2026-11-27");
    assert.ok(item.skills.length >= 2);
    assert.match(item.evolution, /not an evolution sequence/);
    assert.deepEqual(pageFaqsForRoute({detail:item}), item.faq);
  }
  assert.ok(fullSitemapRoutes().includes("/elements/rock/"));
  assert.ok(fullSitemapRoutes().includes("/elements/grass/"));
  assert.ok(!fullSitemapRoutes().some((path) => path.includes("rock-grass")));
});

test("daily Egg Heist opens on consecutive days, not one weekday", () => {
  const published = liveUpdate.events.find((entry) => entry.name === "Egg Heist PvP Test");
  // Historical recurrence arithmetic is independent of the new cautious settlement state.
  const event = structuredClone(published);
  delete event.serverWindows;
  delete event.serverSchedule;
  assert.equal(eventStatus(published, new Date("2026-12-03T10:00:00Z")), "Check in client");
  assert.equal(eventStatus(published, new Date("2026-12-09T22:30:00Z")), "Ended");
  for (const day of ["25", "26", "27", "28"]) {
    assert.equal(eventStatus(event, new Date(`2026-11-${day}T17:59:59+08:00`)), "Closed today");
    assert.equal(eventStatus(event, new Date(`2026-11-${day}T18:00:00+08:00`)), "Active");
    assert.equal(eventStatus(event, new Date(`2026-11-${day}T23:59:59+08:00`)), "Active");
    assert.equal(eventStatus(event, new Date(`2026-11-${day}T00:00:00+08:00`)), "Closed today");
  }
  assert.match(eventSchedule(event), /Daily 18:00 to 24:00/);
  assert.equal(eventStatus(event, new Date("2026-12-11T18:00:00+08:00")), "Ended");
});

test("server-local notices do not imply a global active instant", () => {
  const carnival = liveUpdate.events.find((entry) => entry.name === "Annual Carnival");
  assert.equal(eventStatus(carnival, new Date("2026-11-28T00:00:00Z")), "Check in client");
  for (const zone of ["Europe UTC+0", "Americas UTC−4", "APAC UTC+8"]) assert.ok(eventSchedule(carnival).includes(zone));
});
