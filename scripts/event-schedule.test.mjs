import test from "node:test";
import assert from "node:assert/strict";
import { eventStatus, eventSchedule, liveUpdate } from "../data/content/freshness.js";
import { fieldNotesForPath } from "../data/content/october-field-notes.js";

// Test recurrence arithmetic separately from the published season settlement override.
const weekly = structuredClone(liveUpdate.events.find((event) => event.recurrence));
delete weekly.serverWindows;
const inferlupa = liveUpdate.events.find((event) => event.name.includes("Inferlupa"));
test("weekly windows respect UTC+8 opening, closing and next cycle", () => {
  for (const [date, expected] of [
    ["2026-10-15T03:59:59+08:00", "Closed this week"],
    ["2026-10-15T04:00:00+08:00", "Active"],
    ["2026-10-19T03:59:59+08:00", "Active"],
    ["2026-10-19T04:00:00+08:00", "Closed this week"],
    ["2026-10-22T04:00:00+08:00", "Active"],
    ["2026-09-24T03:59:59+08:00", "Upcoming"],
  ]) assert.equal(eventStatus(weekly, new Date(date)), expected, date);
});
test("date-only announcement never pretends to have an exact active window", () => {
  assert.equal(eventStatus(inferlupa, new Date("2026-10-15T00:00:00Z")), "Check in client");
  assert.equal(eventStatus(inferlupa, new Date("2026-10-10T00:00:00Z")), "Upcoming");
  assert.equal(eventStatus(inferlupa, new Date("2026-10-21T00:00:00Z")), "Ended");
  assert.match(eventSchedule(inferlupa), /time zone not specified/);
});
test("timed, ongoing and invalid dates have explicit states", () => {
  const timed = { startsAt: "2026-10-10T00:00:00Z", endsAt: "2026-10-11T23:59:59Z" };
  assert.equal(eventStatus(timed, new Date("2026-10-09T00:00:00Z")), "Upcoming");
  assert.equal(eventStatus(timed, new Date("2026-10-11T00:00:00Z")), "Active");
  assert.equal(eventStatus(timed, new Date("2026-10-12T00:00:00Z")), "Ended");
  assert.equal(eventStatus({ startsAt: timed.startsAt }, new Date("2026-10-12T00:00:00Z")), "Active");
  assert.equal(eventStatus({ startsAt: "bad" }), "Check in client");
});
test("linked event pages share the same reviewed source", () => {
  for (const path of ["/aniimo/inferlupa/", "/regions/nimbus-fields/"]) {
    assert.equal(fieldNotesForPath(path)[0].source, inferlupa.source);
  }
  assert.equal(fieldNotesForPath("/mechanics/egg-heist-rules/").length, 2);
  assert.equal(fieldNotesForPath("/guides/aniimo-homeland-guide/").length, 1);
  assert.equal(fieldNotesForPath("/guides/aniimo-egg-heist-guide/").length, 2);
});

test("Starfrost starts on each server's own clock and shares the published closing instant", () => {
  const event = liveUpdate.events.find((item) => item.name === "Starfrost Wishes");
  const instant = new Date("2026-12-18T03:00:00Z");
  assert.equal(eventStatus(event, instant, "Apac"), "Active");
  assert.equal(eventStatus(event, instant, "Europe"), "Upcoming");
  assert.equal(eventStatus(event, instant, "Americas"), "Upcoming");
  assert.equal(eventStatus(event, new Date("2026-12-18T10:00:00Z"), "Europe"), "Active");
  assert.equal(eventStatus(event, new Date("2026-12-18T14:00:00Z"), "Americas"), "Active");
  for (const server of ["Apac", "Europe", "Americas"]) {
    assert.equal(eventStatus(event, new Date("2027-01-20T23:58:59Z"), server), "Active");
    assert.equal(eventStatus(event, new Date("2027-01-21T00:00:00Z"), server), "Ended");
  }
  assert.match(eventSchedule(event, "Europe"), /20 Jan 2027, 23:59 UTC\+0 \(Europe\)/);
  assert.match(eventSchedule(event, "Americas"), /20 Jan 2027, 19:59 UTC-4 \(Americas\)/);
});

test("Vein Abundance phases follow server-local 04:00 and do not overlap", () => {
  const scrubbit = liveUpdate.events.find((item) => item.name === "Vein Abundance: Scrubbit");
  const jartillary = liveUpdate.events.find((item) => item.name === "Vein Abundance: Jartillary");
  assert.equal(eventStatus(scrubbit, new Date("2026-12-14T00:00:00Z"), "Apac"), "Active");
  assert.equal(eventStatus(scrubbit, new Date("2026-12-14T00:00:00Z"), "Europe"), "Upcoming");
  assert.equal(eventStatus(scrubbit, new Date("2026-12-21T08:00:00Z"), "Americas"), "Ended");
  assert.equal(eventStatus(jartillary, new Date("2026-12-21T08:00:00Z"), "Americas"), "Active");
});

test("permanent activities and unverified mode hours stay distinct from historical schedules", () => {
  const now = new Date("2026-12-12T12:00:00Z");
  const reunion = liveUpdate.events.find((item) => item.name === "Legendary Journey: A Legendary Reunion");
  const mode = liveUpdate.events.find((item) => item.name === "Operation: Egg Heist — Season 2");
  assert.equal(eventStatus(reunion, now), "Active");
  assert.match(eventSchedule(reunion), /Permanently available/);
  assert.equal(eventStatus(mode, now), "Check in client");
  assert.equal(eventStatus(weekly, now), "Ended");
  assert.equal(eventStatus(inferlupa, now), "Ended");
});
test("current hubs do not spotlight the expired October Inferlupa event", () => {
  for (const path of ["/", "/events/", "/weekly-plan/"]) {
    assert.ok(fieldNotesForPath(path).every((note) => note.source !== inferlupa.source));
  }
});
test("server-specific and personal windows never use one global active state", () => {
  const now = new Date("2026-11-28T12:00:00Z");
  for (const name of ["Aniimo Dash", "Annual Carnival", "Return to Idyll", "Prismana Snapshots: Phase 3"]) {
    const event = liveUpdate.events.find((item) => item.name === name);
    assert.ok(event, name);
    assert.equal(eventStatus(event, now), "Check in client", name);
  }
  assert.match(eventSchedule(liveUpdate.events.find((item) => item.name === "Aniimo Dash")), /Americas December 9 19:59 UTC−4/);
  assert.match(eventSchedule(liveUpdate.events.find((item) => item.name === "Gracewing reset")), /December 11 04:00 UTC\+8/);
});

test("Snapshots closing minutes and server offsets remain distinct", async () => {
  const { eventServerStates } = await import("../data/content/freshness.js");
  const event = liveUpdate.events.find(item => item.name === "Prismana Snapshots: Phase 3");
  const states = date => Object.fromEntries(eventServerStates(event, new Date(date)).map(item => [item.server, item.status]));
  assert.deepEqual(states("2026-11-29T19:59:59Z"), { Europe: "Within published window", Americas: "Within published window", APAC: "Within published window" });
  assert.deepEqual(states("2026-11-29T20:00:00Z"), { Europe: "Within published window", Americas: "Within published window", APAC: "Ended" });
  assert.deepEqual(states("2026-11-30T04:00:00Z"), { Europe: "Ended", Americas: "Within published window", APAC: "Ended" });
  assert.equal(eventStatus(event, new Date("2026-11-30T07:59:59Z")), "Check in client");
  assert.equal(eventStatus(event, new Date("2026-11-30T08:00:00Z")), "Ended");
  assert.equal(eventStatus(event, new Date("2026-12-01T11:00:00Z")), "Ended");
  assert.equal(states("2026-11-22T19:59:59Z").APAC, "Upcoming");
  assert.equal(states("2026-11-22T20:00:00Z").APAC, "Within published window");
});

test("unknown update openings, exact reset deadlines and personal windows stay cautious", async () => {
  const { eventServerStates } = await import("../data/content/freshness.js");
  const reset = liveUpdate.events.find(item => item.name === "Gracewing reset");
  assert.ok(eventServerStates(reset, new Date("2026-12-10T19:59:59Z")).every(item => item.status === "Check in client"));
  assert.equal(eventStatus(reset, new Date("2026-12-10T20:00:00Z")), "Ended");
  assert.deepEqual(eventServerStates({ personalWindow: true, serverWindows: reset.serverWindows }), []);
  assert.deepEqual(eventServerStates(reset, new Date("bad")), []);
  assert.equal(eventStatus({serverWindows:[{server:"APAC",startsAt:"bad",endsBefore:"bad"}] }), "Check in client");
});
