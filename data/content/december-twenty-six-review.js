// December 21-25, 2026 official updates, applied after the December 18/19/21
// review layers so the newest dated first-party facts win.
//
// First-party sources only:
// - 100410 (December 21 notice for the December 24 update): quiz and
//   invitation windows, 9-stage reward, maintenance compensation, Starfrost
//   Egg Heist additions and an attempted quest-tracker fix.
// - 100275 (Known Issues & Fixes, refreshed December 23): the same five open issues.
// - 100050 / 100285 (official fixes page, December 23 and December 25):
//   abnormally small UI text as a known issue, December 18 and December 25 fix
//   sections, and two December 25 optimizations.
// - Studio Steam reply (December 25): Mac Steam controller support confirmed
//   known and under investigation, with no repair date.
// - 100410 also delivers part of the December 18 Egg Heist AMA plan on
//   December 24 (reduced crystal-wall obstruction, greatly increased golden
//   chests), kept separate from plans that still have no release date.
//
// No third-party stage-by-stage timings, quiz score tiers, drop rates or repair
// dates are written as official facts.

import { officialLinks } from "./sources.js";

export const decemberTwentySixReviewDate = "2026-12-26";
const decemberTwentyFourNotice = "https://www.aniimo.com/newslist/detail/100410";
const fixesDetailSource = "https://www.aniimo.com/ru/newslist/detail/100285";
const macControllerReplySource = "https://steamcommunity.com/app/4126040/discussions/";

// Confirmed after the December 18 five-item registry; added to liveIssueRegistry.
export const decemberTwentySixOpenIssues = [
  {
    issue: "Some interface text renders unusually small",
    category: "UI display",
    platforms: "All platforms; official fixes page does not narrow the affected screens",
    status: "Watchlist",
    workaround: "Listed as the first known issue on the official fixes page reviewed December 23. No repair date is published; record the screen, platform and client build and check the newest fixes page before treating it as resolved.",
    source: fixesDetailSource,
    checked: "2026-12-23",
  },
  {
    issue: "Mac Steam controller input stops working after the update",
    category: "Device compatibility",
    platforms: "Mac; Steam controller",
    status: "Watchlist",
    workaround: "The studio confirmed on December 25 that this is known and under investigation, without publishing a repair date. Keep keyboard/mouse input available and check the official Steam announcement for a later notice; do not treat it as a server outage.",
    source: macControllerReplySource,
    checked: "2026-12-25",
  },
];

const decemberTwentyFourFacts = {
  "starfrost-wishes-event": {
    title: "Starfrost Wishes Event: Dec 24 Quiz, Invitation & Rewards",
    description: "Track the December 24 Starfrost Wishes update: Guess That Aniimo quiz hours, nine Starfrost Invitation stages and the festive profile card, alongside December 18 server windows and source verification limits.",
    intro: "Starfrost Wishes (星霜寄情) opened December 18, 2026, separate from the Homeland season Starfrost Ode. The December 21 official notice (100410) confirmed that the Guess That Aniimo quiz and nine Starfrost Invitation stages open after the December 24 update; remaining event windows, requirements and the all-nine-advanced profile card are listed below. Point thresholds, reward quantities and shop prices are still not published in the notice and are left blank here.",
    checked: decemberTwentySixReviewDate,
    updated: decemberTwentySixReviewDate,
    source: decemberTwentyFourNotice,
    sourceType: "Official December 21 update notice (100410) for December 24 openings; December 8 Season 2 notice (100386) for server windows; reward thresholds and shop costs not published",
    quickLinks: [
      ["Official December 24 update notice (100410)", decemberTwentyFourNotice],
      ["Official Season 2 notice (100386)", "https://www.aniimo.com/newslist/detail/100386"],
      ["Homeland season details", "/guides/aniimo-homeland-guide/"],
    ],
    links: [
      ["Official December 24 update notice · December 21 (100410)", decemberTwentyFourNotice],
      ["Official Season 2 update notice · December 8 (100386)", "https://www.aniimo.com/newslist/detail/100386"],
      ["Event schedule and server windows", "/events/"],
      ["Homeland guide and Starfrost Ode", "/guides/aniimo-homeland-guide/"],
      ["Season 2 overview", "/guides/aniimo-season-2/"],
      ["Tempestra Legendary Journey", "/mechanics/tempestra-legendary-journey/"],
    ],
  },
};

const starfrostUpdatedPoints = [
  ["Starfrost Invitation — nine stages", "Confirmed by the December 21 notice (100410) to open after the December 24 update for Student I and above. Bring an Aniimo team to friendly-match invitations from nine Connectors carrying festive-dressed Aniimo. Stages open gradually and the notice says to check the in-game event screen for each stage's exact opening time. First-clearing each stage on Normal difficulty gives a one-time reward; after Normal, you can challenge the Advanced objectives. Completing Advanced objectives in all nine stages earns the exclusive Starfrost profile card. Per-stage dates and first-clear reward amounts are not published."],
  ["Guess That Aniimo — quiz", "Confirmed by the December 21 notice (100410) to open after the December 24 update until January 2, 2027 23:59 local server time (Europe UTC+0, Americas UTC-4, Apac UTC+8), for Student I and above. A large screen in the Star City social plaza broadcasts the quiz daily from 18:00 to 23:59; view the picture and enter the matching light circle to answer. Each round has multiple questions; correct answers earn rewards and earlier confirmation gives richer rewards. Exact score tiers and reward amounts are not published."],
  ["Not the old 'Guess Who I Am' quiz", "The December 24 'Guess That Aniimo' (伊莫猜猜猜) plaza quiz is a new activity. It is not the older 'Guess Who I Am' (伊莫猜猜我是谁) activity, and answers from that older quiz should not be carried over. Search results often mix the two names."],
  ["Not the Homeland season", "Starfrost Wishes is this event. Starfrost Ode is the separate Homeland season that started December 10 with Starwish Vote, Starfrost Trimming and Gifts of Joy phases, Frostpine and Baby Ginger crops, and its own January end. Do not merge the two: they have different start dates, requirements and reward tracks."],
];

const starfrostUpdatedFaq = [
  ["When does Starfrost Wishes end?", "January 20, 2027 23:59 UTC+0 for Europe, January 20 19:59 UTC-4 for Americas, and January 21 07:59 UTC+8 for Apac. Check your server's clock; the Apac end is the one most often shown as January 21."],
  ["How do I get Starfrost Flowers?", "Capture festive-dressed Aniimo or pick up their eggs at the daily rotating location, and take the festive quiz. Both routes have a daily cap stated in the notice, but no number is published. Spend the Flowers in the Starfrost Shop."],
  ["Does the invitation or quiz start on December 24?", "Yes. The December 21 official notice (100410) confirms that both the Guess That Aniimo quiz and the Starfrost Invitation stages open after the December 24 version update, for Student I and above. The quiz broadcasts daily 18:00–23:59 until January 2, 2027; the nine invitation stages open gradually and the exact date of each stage is shown in the in-game event screen. Third-party stage schedules are not official dates."],
  ["Is this the same as the Starfrost Homeland season?", "No. Starfrost Wishes opens December 18 and uses Starfrost Flowers, invitation stages and the quiz. Starfrost Ode is the Homeland season from December 10 with crops, tree decorating and its own phases. They overlap in theme and dates but are separate activity pages."],
  ["Is 'Guess That Aniimo' the same as 'Guess Who I Am'?", "No. The December 24 plaza quiz is 'Guess That Aniimo' (伊莫猜猜猜); 'Guess Who I Am' (伊莫猜猜我是谁) is an older activity. Use the December 24 quiz hours and rules above rather than answers or reward tables from the older activity."],
];

const supportUpdates = {
  "aniimo-known-issues": {
    title: "Aniimo Known Issues: December 23–25 Status and Dated Fixes",
    description: "Track Aniimo known issues through December 23–25: the five open items on the December 23 refresh, small UI text, Mac Steam controllers, and dated December 18–25 fix sections.",
    intro: "The official Known Issues & Fixes page (100275) was refreshed on December 23, 2026 and still lists the same five open issues as December 18. The official fixes page separately lists unusually small interface text as a known issue, and the studio confirmed on December 25 that Mac Steam controller input is known and under investigation with no repair date. Dated fix sections run through December 25; the December 10 official notice and earlier records remain as history below. These are official claims, not independent device tests.",
    checked: decemberTwentySixReviewDate,
    source: fixesDetailSource,
    sourceType: "Official Known Issues & Fixes (100275, December 23), official fixes page (100050/100285, December 23 and 25), December 21 notice (100410) and December 25 studio Steam reply; no live telemetry",
  },
  "aniimo-server-status": {
    title: "Aniimo Server Status: Is It Down? December 23–25 Official Check",
    description: "Track Aniimo server status from December 23–25 official notices and this status watchlist before troubleshooting login; no live server telemetry is published by this site.",
    // The exact phrase "not a published server maintenance duration" is a test
    // invariant and must stay in this intro.
    intro: "Is Aniimo down right now? This site has no live server telemetry. Check the dated official notices and the December 23 known-issues refresh first; a failed login or a mode timer alone is not evidence of a global outage. The December 23 page still lists five open issues, including a small number of Android devices stuck on the loading screen — a device-compatibility case, not a confirmed server outage. The December 21 notice (100410) announced a December 24 maintenance with 500 Stellarite compensation, and the December 25 studio reply confirmed Mac Steam controller input is known with no repair date. Season transition and Egg Heist closing times below are activity deadlines, not a published server maintenance duration.",
    checked: decemberTwentySixReviewDate,
    source: fixesDetailSource,
    sourceType: "Official December 23 known-issues page (100275), December 21 update notice (100410), December 23/25 fixes page and December 25 studio reply; older notices retain their dates; no live login test",
  },
};

const supportAddedPoints = [
  ["December 25 fixes and optimizations", "The official fixes page lists six fixes: Haoshengxiang's 'Battle Song' trait renamed to 'Triumphant Horn', Dimai Fengying spawn-point region attribution in Windkissed Plains, Sarah's 'Precise Strike' in the Starfrost Invitation rematch, Star City fireworks not visible to other players, accessory rotation slider text misalignment, and the ecosystem not loading after returning from accompanying in Linghan Shuangjing. It also lists two optimizations: Guess That Aniimo runtime performance and the exit flow at the end of each round."],
  ["December 24 update and attempted quest-tracker fix", "The December 21 notice (100410) announced the December 24 maintenance with 500 Stellarite compensation and said the update attempted to fix the quest tracker. 'Attempted to fix' is not a confirmed universal resolution; keep the December 23 open-issue entry on the watchlist until a later notice confirms it."],
  ["December 23 known issue and fixes", "The official fixes page lists unusually small interface text as the first known issue, with no repair date published. Its December 18 section records eight fixes; the December 23 Known Issues & Fixes refresh (100275) still lists the same five open issues."],
  ["December 25 Mac Steam controller reply", "The studio confirmed in a December 25 Steam reply that Mac Steam controller input failing after the update is known and under investigation, with no repair date. This is a device-compatibility case, not a server outage; do not treat it as a confirmed fix or assign an expected release date."],
  ["Read dated fixes as a record, not a live incident list", "Each section is an official fix claim dated the day shown. A fix listed for one device or symptom does not prove every similar report is resolved. Match your exact symptom, platform, client build and server, and check the newest notice."],
];

const supportAddedLinks = [
  ["Official December 24 update notice · December 21 (100410)", decemberTwentyFourNotice],
  ["Official fixes page · December 23 / 25 (100050 / 100285)", fixesDetailSource],
  ["Official Known Issues & Fixes · December 23 (100275)", officialLinks.seasonTwoLaunchIssues],
];

// Egg Heist S2 new maps: December 24 delivery vs. still-undated AMA plans.
// Official Chinese names are quoted in parentheses where no English term is
// published in the notice, so no translated name is presented as official.
const eggHeistDecemberTwentyFourTopic = {
  title: "Egg Heist S2 Maps: Dec 24 Changes vs. AMA Plans",
  description: "Track which Egg Heist AMA map changes landed in the December 24 Starfrost update and which remain undated plans, alongside Crystal Mine Cavern tide and guard rules.",
  intro: "Season 2 added the Crystal Mine Cavern Sanctum with a receding-tide mechanic, new guards, an Ability Tree and simplified chips. The December 18 official AMA (100407) then responded to backtracking and loot-pace complaints with plans that had no dates. The December 21 notice (100410) confirms that two of those map changes landed in the December 24 Starfrost update: crystal-wall obstruction was reduced (not confirmed fully removed) and golden chests in Crystal Mine Cavern were greatly increased. Other AMA promises — team-wide high-value loot sharing, rescue features, smaller Sanctums and a Luck breakdown — remain undated plans. This page keeps live, delivered and still-planned rows apart.",
  checked: decemberTwentySixReviewDate,
  updated: decemberTwentySixReviewDate,
  sourceType: "Official December 8 Season 2 notice (100386, live mechanics), December 18 AMA summary (100407, undated plans), and December 21 notice for the December 24 update (100410, delivered changes)",
  quickLinks: [
    ["Official December 24 update notice (100410)", decemberTwentyFourNotice],
    ["Official Season 2 notice (100386)", "https://www.aniimo.com/newslist/detail/100386"],
    ["Official Egg Heist AMA (100407)", "https://www.aniimo.com/newslist/detail/100407"],
  ],
  links: [
    ["Official December 24 update notice · December 21 (100410)", decemberTwentyFourNotice],
    ["Official Season 2 update notice · December 8 (100386)", "https://www.aniimo.com/newslist/detail/100386"],
    ["Official Egg Heist AMA summary · December 18 (100407)", "https://www.aniimo.com/newslist/detail/100407"],
    ["Full AMA thread on r/Aniimo", "https://www.reddit.com/r/Aniimo/comments/1yl60un/aniimo_ama_egg_heist/"],
    ["Egg Heist rules and modes", "/mechanics/egg-heist-rules/"],
    ["Egg Heist rewards and rank reset", "/mechanics/egg-heist-rewards/"],
    ["AMA responses to feedback", "/mechanics/egg-heist-ama-review/"],
    ["Season 2 overview", "/guides/aniimo-season-2/"],
  ],
};

const eggHeistDecemberTwentyFourDecision = {
  title: "Live mechanics, December 24 deliveries and remaining AMA plans",
  headers: ["Topic", "What is stated", "Status"],
  rows: [
    ["Crystal Mine Cavern receding tide", "The Sanctum starts flooded. Find altars where Tidal Pearls are offered, or defeat specific guards, to make the water recede faster. Terrain and passageways change as the tide goes out; adapt exploration and extraction routes to reach treasures that were underwater.", "Live · Dec 10 update"],
    ["Umbral Turbo guard", "When the Umbral Turbo boss drops below 50% HP it summons Nimbi that slow Pathfinders.", "Live · Dec 10 update"],
    ["Umbral Malevsera guard", "Within 5 meters of a Pathfinder it burns its own HP to deal damage. Your attacks cannot damage it; other Umbral guards and traps can defeat it. Keep it on-screen to stop it moving.", "Live · Dec 10 update"],
    ["Ability Tree and chips", "A new Ability Tree needs Season 2 upgrade materials. Chips are simplified to Skill, DPS and Survival; Season 1 chips work with both old and new gear.", "Live · Dec 10 update"],
    ["Fewer stone doors", "The number of stone doors in Sanctum corridors has been greatly reduced.", "Live · Dec 10 update"],
    ["Crystal-wall obstruction reduced (AMA: remove blocking walls)", "Notice 100410 says the December 24 update reduced the obstruction caused by crystal walls to movement in Crystal Mine Cavern. This answers part of the AMA's backtracking concern; it is stated as reduced obstruction, not confirmation that every blocking wall was removed.", "Delivered in part · Dec 24 update"],
    ["Golden chests greatly increased (AMA: add more chests)", "Notice 100410 says the number of golden-quality chests in the Crystal Mine Cavern Sanctum was greatly increased during the Starfrost event. Exact chest counts and respawn rules are not published.", "Delivered · Dec 24 update"],
    ["Snowfield Rockball Boss (雪地岩球郎頭目) and timed challenge", "New in the Egg Heist vault (地宮) with the December 24 Starfrost event. Defeating it in the timed challenge awards Gilded Conch (鍍金海螺), Mystery Egg Box (謎之蛋盒) and the limited collectible 'Treasured · Bubble Dream · Joy' (珍藏·浮泡繪夢·歡). Drops and rates are not published.", "New event content · Dec 24 (not an AMA plan)"],
    ["Lucky Coin Pouch (幸運錢兜兜)", "New in the vault: submit a golden-quality relic to receive its blessing, under which opening chests in the vault gives more rewards. Exact bonus amounts are not published.", "New event content · Dec 24 (not an AMA plan)"],
    ["Cooperative Challenge", "Team up on Nightmare or higher difficulty and reach the specified cumulative number of successful extractions to earn Chaos Ticket (混沌船票), Mystery Egg Box (謎之蛋盒), Emergency Gear Supply (緊急裝備補給), Minghai Resonance · Collectible Lucky Box (鳴海拾音·藏品幸運盒) and Stellarite (輝石). The required extraction count and the event's end date are not published.", "New event content · Dec 24 (not an AMA plan)"],
    ["Smaller Sanctums in the second half", "More Sanctums are planned for the second half of the season, kept smaller so there is less ground to cover.", "Still planned · no date (100407)"],
    ["Team-wide sharing of high-value loot", "The AMA plans to make high-value limited loot (Conch / alpha materials and some future rare chests) shareable across the team. Not confirmed in the December 24 notice.", "Still planned · no date (100407)"],
    ["Weekly Rescue, Teammate Rescue and Quick Appeals", "Three loss-recovery features were in development in the AMA. None is confirmed as shipped in the December 24 notice.", "Still planned · no date (100407)"],
    ["Overlay map, exit hotkey and newcomer markers", "An overlay map and extending Beginner's Egg Boat guidance to higher difficulties are under consideration; an exit-route hotkey is planned; a newcomer icon is being looked into. Not confirmed in the December 24 notice.", "Still planned / under consideration · no date (100407)"],
  ],
  note: "Live rows come from the December 8 Season 2 notice (100386). 'Delivered' rows are confirmed by the December 21 notice (100410) for the December 24 update and are not the same as the separate Starfrost event additions. 'Still planned' and 'under consideration' rows remain official statements from the December 18 AMA (100407) with no announced release date. Reduced obstruction is not full wall removal.",
};

const eggHeistDecemberTwentyFourPoints = [
  ["What the December 24 update actually delivered", "Notice 100410 confirms reduced crystal-wall obstruction in Crystal Mine Cavern and greatly increased golden-quality chests there during the Starfrost event. Those two changes address part of the AMA's map-pace feedback. 'Reduced obstruction' is not a confirmation that all blocking crystal walls were removed, and no chest counts are published."],
  ["New Starfrost Egg Heist content is separate from AMA plans", "The December 24 event also added the Snowfield Rockball Boss (雪地岩球郎頭目) timed challenge, the Lucky Coin Pouch (幸運錢兜兜) blessing for golden relics, and a Nightmare-or-higher Cooperative Challenge with an unpublished extraction target. These are new event content in 100410, not deliveries of specific AMA promises; their exact reward rates and the event end date are not published."],
  ["Why the maps felt slow", "In the AMA the developers acknowledged that backtracking as the tide recedes leaves little time to explore and extract, with long winding corridors and respawns. Crystal-wall obstruction was reduced and golden chests greatly increased on December 24, while smaller later Sanctums and other AMA changes remain undated plans. Treat the current layouts as the live rules."],
  ["What is still planned with no date", "Team-wide sharing of high-value loot, Weekly Rescue / Teammate Rescue / Quick Appeals, smaller Sanctums in the second half of the season, the Egg Heist Talents Luck breakdown, the overlay map and exit-route hotkey, and newcomer markers are not confirmed as shipped in the December 24 notice. Do not plan a route or spend resources around them."],
  ["What is not published", "No exact tide duration, no numerical drop or respawn rates, no chest counts, no cooperative-challenge extraction target, no end date for the Starfrost Egg Heist event, and no release dates for the remaining planned map changes. Optimiser numbers and community route timings need current-client testing; this page does not supply them."],
];

const eggHeistDecemberTwentyFourFaq = [
  ["Were the crystal walls removed in the December 24 update?", "Notice 100410 says the December 24 update reduced the obstruction crystal walls cause to movement in Crystal Mine Cavern. It does not say every blocking wall was removed. Golden-quality chests in Crystal Mine Cavern were also greatly increased during the Starfrost event."],
  ["Which Egg Heist AMA changes are still not live?", "Team-wide sharing of high-value loot, Weekly Rescue / Teammate Rescue / Quick Appeals, smaller Sanctums in the second half of the season, the Talents-screen Luck breakdown, the overlay map and exit-route hotkey, and newcomer markers remain planned or under consideration with no announced release date in the December 24 notice."],
  ["How do I lower the water in Crystal Mine Cavern?", "Offer Tidal Pearls at altars or defeat specific guards to make the tide recede faster, then adapt your route as terrain and passages change. The notice gives no exact timings or reduction amounts."],
  ["Can I damage Umbral Malevsera directly?", "No. Your attacks cannot damage it. Other Umbral Aniimo guards and traps can defeat it, and keeping it on-screen stops it moving. It burns its own HP to hurt Pathfinders within 5 meters."],
  ["Will the new maps get smaller?", "The developers plan to add more Sanctums in the second half of the season and keep them smaller. That is a December 18 AMA plan without a date; no Sanctum names or sizes are published."],
  ["Do my Season 1 chips still work?", "Yes. Chips are now grouped as Skill, DPS and Survival, and Season 1 chips work with both Season 1 gear and new Season 2 gear. Only newly obtained Season 2 gear has a random core attribute."],
];

export function applyDecemberTwentySixReview(topic) {
  if (topic.slug === "egg-heist-s2-map-mechanics") {
    Object.assign(topic, eggHeistDecemberTwentyFourTopic);
    topic.decision = eggHeistDecemberTwentyFourDecision;
    topic.points = [...eggHeistDecemberTwentyFourPoints, ...(topic.points || []).filter(([title]) => !/Plan a route around the tide|Handling the two named guards|Keep Season 1 gear and chips usable|Why the maps felt slow|What is not published/.test(title))];
    topic.faq = [...eggHeistDecemberTwentyFourFaq];
    return;
  }
  const starfrost = decemberTwentyFourFacts[topic.slug];
  if (starfrost) {
    Object.assign(topic, starfrost);
    const replaceTitles = new Set([
      "Starfrost Invitation — nine stages",
      "Guess That Aniimo — quiz",
      "Not the Homeland season",
    ]);
    topic.points = [
      ...(topic.points || []).filter(([title]) => !replaceTitles.has(title)),
      ...starfrostUpdatedPoints,
    ];
    topic.faq = [...starfrostUpdatedFaq];
    return;
  }
  const support = supportUpdates[topic.slug];
  if (!support) return;
  Object.assign(topic, support);
  topic.points = [...supportAddedPoints, ...(topic.points || []).filter(([title]) => !/Read dated fixes as a record/.test(title))];
  topic.links = [...supportAddedLinks, ...(topic.links || []).filter(([, href]) => !supportAddedLinks.some(([, url]) => url === href))];
}
