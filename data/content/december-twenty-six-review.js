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

export function applyDecemberTwentySixReview(topic) {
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
