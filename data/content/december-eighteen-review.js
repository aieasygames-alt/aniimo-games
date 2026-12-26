// Official Known Issues & Fixes page refreshed December 18, 2026 (source 100275).
// Applied after the December 12 Season 2 review so the newest dated notice wins.
// The same five issues remained listed on the December 23 refresh, so this
// registry date tracks the latest confirmation of those five entries.
import { officialLinks } from "./sources.js";

export const issueReviewDate = "2026-12-23";
export const fixesSource = officialLinks.seasonTwoLaunchIssues;
const amaSource = "https://www.aniimo.com/newslist/detail/100407";

// The five issues the official page still lists as open on December 18 and December 23.
// Kept verbatim in meaning; status is the official wording, not our test result.
export const decemberEighteenOpenIssues = [
  {
    issue: "Prawn Punch Hat may not unlock after Curio Corner Shop purchase",
    category: "Reward claim",
    platforms: "All platforms; official notice does not narrow the affected platform",
    status: "Watchlist",
    workaround: "Do not purchase repeatedly. The official notice says Polaris Institute will send the accessory to affected Pathfinders at a later date. Record account, server and purchase result if it remains missing.",
    source: fixesSource,
    checked: issueReviewDate,
  },
  {
    issue: "Quest tracker may get stuck or disappear in rare cases",
    category: "Quest UI",
    platforms: "All platforms; rare main-screen issue",
    status: "Watchlist",
    workaround: "Record quest name, platform, client build and a screenshot. The December 18 notice gives no universal workaround; the December 24 update says it attempted to fix the quest tracker, which is not a confirmed universal resolution. Check a later notice before treating a recurrence as the same cause.",
    source: fixesSource,
    checked: issueReviewDate,
  },
  {
    issue: "Egg Heist rank shown in Season Recap does not match the actual rank",
    category: "Rank display",
    platforms: "Operation: Egg Heist; Season Recap screen",
    status: "Watchlist",
    workaround: "The official notice says this will be fixed in a future update. Trust the current rank screen for your standing and recheck after the next update; no fix date is published.",
    source: fixesSource,
    checked: issueReviewDate,
  },
  {
    issue: "Other players' feet appear to slide in Companion Mode",
    category: "Multiplayer visual",
    platforms: "Companion Mode; viewed from the slot 1 Pathfinder's perspective",
    status: "Watchlist",
    workaround: "A visual-only symptom in the slot 1 view per the official notice. Record the activity and server; it is not evidence of a login or server outage.",
    source: fixesSource,
    checked: issueReviewDate,
  },
  {
    issue: "A small number of Android devices stuck on the loading screen",
    category: "Device compatibility",
    platforms: "Android; Dimensity 7025-Ultra chipset under compatibility work",
    status: "Watchlist",
    workaround: "The technical team says the cause is identified and compatibility support for the Dimensity 7025-Ultra chipset is in progress. A fix schedule was not confirmed on December 18; check the next official notice.",
    source: fixesSource,
    checked: issueReviewDate,
  },
];

// Dated fix sections aggregated by theme, not copied item by item.
const datedFixPoints = [
  ["December 18 fixes", "Mobile Egg Heist restored the Jump and Dash buttons after a Pathfinder was defeated and turned into an Egg. Separately, some Jarley Treasure Hunt dig sites are temporarily non-interactive on mobile — a stated limitation, not a completed fix."],
  ["December 16 fixes", "Egg Heist chest and water-surface model display, missing Face-screen buttons, incorrect Title Promotion map markers, Starfall Collar display, extra NPCs in Slumbering Treasure dialogue, blank player names and Iris Highland/Forest form models on mobile. Also HarmonyOS black screens/freezes after an OS update and abnormal GPU performance drops. Quest help text and the Sunset Shoals collection-progress hint were clarified."],
  ["December 15 fixes", "Tempestra's floating skill projectile in Egg Heist, Frostbound Reaches hot-spring ecosystem not loading on return from Companion Mode, wrong Prismana Egg hatch model, missing event buffs on some Abnormal Aniimo and a UI disappearance at overlapping Fortified Island teleport zones. The To the Future quest chain in Sunset Shoals was also eased."],
  ["December 14 fixes", "New Sanctum controller input at the load limit, Chronicler Belice Pathfinder Challenge marker, Companion Handbook seasonal quest display and frozen-then-vanishing chests in Frostbound Reaches. Collision volumes for Frostwingel, Malevsera and their Prismana forms were reduced on certain terrain."],
  ["December 11 fixes", "A broad first post-launch set: Starfrost Tree effect position, NPC appearances, Moondew Radish icon, repeated Jarley dialogue, Shell Chest rewards, Fire-vine burning, Waleetle colours, item-quantity and name spacing, Jartillary shield/palm effects, Holo-Battle Sim difficulty unlocks, Starwish Vote tasks, Blessed Dewlop and Lumin Amber Protector progress, Egg Heist cursor after closing chests, Stroop rescue steps, Omega Stromp attempt limits, Malevsera damage immunity and a rare Steam controller-mode detection bug. Frostbound Reaches path smoothness, iOS first-time shader compilation, rescue-location markers and Ocean Resonance collectible value were also adjusted."],
  ["Read dated fixes as a record, not a live incident list", "Each section is an official fix claim dated the day shown. The page was refreshed December 18; a fix listed for one device or symptom does not prove every similar report is resolved. Match your exact symptom, platform, client build and server, and check the newest notice."],
];

const openIssuesPoint = [
  ["Five issues still open on December 23", "The official Known Issues & Fixes page (100275), refreshed December 23, still lists: Prawn Punch Hat unlock, a stuck or disappearing quest tracker, an Egg Heist Season Recap rank mismatch, Companion Mode sliding feet, and Android devices stuck on the loading screen (Dimensity 7025-Ultra). The table below carries each item's scope and safe next step. A listed issue is not proof that every player is affected."],
];

const decemberEighteenReviews = {
  "aniimo-known-issues": {
    // Keep "December 10 official notice" in the intro: season-rollover.test.mjs
    // asserts that exact phrase survives composition.
    title: "Aniimo Known Issues: December 18 Fixes and Open Reports",
    description: "Check dated fixes from December 11–18 and the five issues still open on December 18: Prawn Punch Hat, quest tracker, Egg Heist rank recap, Companion Mode feet and Android loading.",
    intro: "The official Known Issues & Fixes page was refreshed on December 18, 2026. It lists five open issues and fix sections dated December 11, 14, 15, 16 and 18; the December 10 official notice and earlier fix records remain as dated history below. Match your exact symptom and platform before treating a listed fix as applying to you. These are official claims, not independent device tests.",
    checked: issueReviewDate,
    source: fixesSource,
    sourceType: "Official Known Issues & Fixes page refreshed December 18, with dated December 11–18 fix sections; older platform records linked separately",
  },
  "aniimo-server-status": {
    title: "Aniimo Server Status: December 18 Notice and Login Help",
    description: "Track Aniimo server status from official notices and the December 18 known-issues page before troubleshooting login; no live server telemetry is published by this site.",
    intro: "Is Aniimo down right now? This site has no live server telemetry. Use the dated official notices and the December 18 known-issues page before treating a failed login or a mode timer as a server outage. The December 18 page lists five open issues, including a small number of Android devices stuck on the loading screen — a device-compatibility case, not a confirmed global outage. Season transition and Egg Heist closing times below are activity deadlines, not a published server maintenance duration.",
    checked: issueReviewDate,
    source: fixesSource,
    sourceType: "Official December 18 known-issues page and dated season notices; older maintenance records retain their dates; no live login test",
  },
};

const decemberEighteenLinks = [
  ["Official Known Issues & Fixes · December 18", fixesSource],
  ["Egg Heist AMA: official responses · December 18", amaSource],
];

// Egg Heist pages gain direct paths to the official AMA and the new-map guide.
const eggHeistAmaLink = ["Read the official Egg Heist AMA response", amaSource];
const eggHeistMapLink = ["Egg Heist S2 new maps: tide and planned changes", "/mechanics/egg-heist-s2-map-mechanics/"];
const eggHeistAmaSlugs = ["aniimo-egg-heist-guide", "egg-heist-rules", "egg-heist-rewards", "egg-heist-ama-review"];

export function applyDecemberEighteenReview(topic) {
  if (eggHeistAmaSlugs.includes(topic.slug)) {
    const additions = topic.slug === "egg-heist-ama-review" ? [eggHeistMapLink] : [eggHeistAmaLink, eggHeistMapLink];
    topic.links = [...(topic.links || []), ...additions].filter((item, index, all) => all.findIndex(([, href]) => href === item[1]) === index);
    return;
  }
  const changes = decemberEighteenReviews[topic.slug];
  if (!changes) return;
  Object.assign(topic, changes);
  topic.points = [...datedFixPoints, ...openIssuesPoint, ...(topic.points || []).filter(([title]) => !/December 18|December 16|December 15|December 14|December 11/.test(title))];
  topic.links = [...decemberEighteenLinks, ...(topic.links || []).filter(([, href]) => !decemberEighteenLinks.some(([, url]) => url === href))];
  // Preserve the "December 10 official notice" string required by the rolling
  // season test; it is now historical context, not the newest status.
  if (topic.slug === "aniimo-known-issues" && !topic.points.some(([title]) => /December 10 official notice/.test(title))) {
    topic.points.push(["December 10 official notice is now historical", "The December 10 Season 2 launch notice listed a shop unlock issue, quest-tracker failures and specific Android/PC performance symptoms. Later dated sections above supersede it; check the newest notice before treating an older symptom as unresolved."]);
  }
}
