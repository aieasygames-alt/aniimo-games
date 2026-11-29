import { officialLinks, releaseInfo } from "./sources.js";
import { inferlupaEventSource, octoberReviewDate } from "./october-field-notes.js";

export const freshnessPages = [
  {
    slug: "official-news",
    title: "Aniimo Official News Tracker",
    description: "Track official Aniimo news, launch announcements, platform posts, reward updates and source-aware page refreshes.",
    intro: "Read the latest official update requirements, event windows and season announcements. Publication dates and scheduled release dates are recorded separately; check your server client for actual availability.",
    checked: "2026-11-28",
    sourceType: "Official news",
    source: officialLinks.novemberTwentySixUpdate,
    points: [
      ["November 27: Season 2 announced", "Echoes of the Singing Sea is scheduled for December 10. New-version pre-registration runs November 27 to December 10 at 14:00 UTC+8; rewards are delivered through the mailbox at version launch. This is separate from the old launch campaign."],
      ["November 26 update (notice published November 23)", "Whisperwake Isles requires Level 50, Wayfarer III and completion of Breezy Plains: A New Journey. The notice adds Fantasy Resonance, Return to Idyll and RV upgrades to Level 16; scheduled maintenance is not proof of current-client availability."],
      ["November 12 update", "The official notice adds Aniimo Affinity, two Crescent Bay Journey Quests, Aniimo Dash, Prismana Snapshots, Whirlbite reset support and mobile, console and Egg Heist fixes. Restart the client after maintenance."],
      ["Season 1 Part 2 launch", "The October 29 update adds Whisperwake Isles, 51 new Aniimo, new Prismana forms, a level cap increase to 70, real-time 1v1 and an Egg Heist PvP test. Restart the client after maintenance."],
      ["iOS update storage issue", "Historical October notice: some iOS updates required more than 40 GB temporary free space. November 12 improves storage checks and messages; use the current client requirement."],
      ["Post-launch known issues", "The October 29 issue notice lists current problems and fixes after the season update. Check it before treating a loading, quest, shop or visual report as a new outage."],
      ["Earlier known issues", "The October 16 notice remains in the source history, while the October 29 post-season notice is the current issue reference. Check the latest issue page before treating a report as a new outage."],
      ["Season 1 Part 2 preview", "The preview is a planning source, not a dated release notice. Keep announced plans separate from features confirmed as live in a patch or client."],
      ["Current event boundary", "Event rewards, pre-registration campaigns and redeem codes remain separate support paths. An active-looking code string is not official until an official notice or direct in-game verification confirms it."],
      ["Official feature claims", "Feature pages should only expand when the official site, storefronts or official Wiki provide stronger wording."],
      ["Source archive", "Meaningful source changes should be logged in the source archive and update log before dependent pages are refreshed."],
    ],
    faq: [
      ["What counts as official Aniimo news?", "Official Aniimo website posts, official storefront changes, official Wiki updates and verified publisher or developer channels count as primary sources."],
      ["Should community posts be used as news?", "Community posts can be research leads, but Aniimo.games should not turn them into confirmed facts without official or in-game verification."],
    ],
  },
  {
    slug: "platform-changes",
    title: "Aniimo Platform Change Tracker",
    description: "Track Aniimo Steam, Epic Games Store, Xbox, PlayStation, iOS and Android page changes before and after launch.",
    intro: "Platform pages can change quietly before launch. This tracker keeps storefront visibility, wishlist wording, pre-registration actions and unlock timing separate from broader news posts.",
    sourceType: "Storefront changes",
    source: officialLinks.website,
    points: [
      ["PC storefronts", "Steam and Epic Games Store pages should be checked for wishlist wording, install buttons, regional availability and launch notices."],
      ["Console storefronts", "Xbox and PlayStation pages should be checked for release-date labels, download state and preorder or wishlist changes."],
      ["Mobile storefronts", "App Store and Google Play pages should be checked for pre-order, pre-registration, device notes and region visibility."],
    ],
    faq: [
      ["Why track platform changes separately?", "Storefront pages often update download buttons, availability and release wording without a full official news post."],
      ["When should platform pages be refreshed?", "Refresh platform pages whenever a store listing changes action text, date wording, region availability or download status."],
    ],
  },
  {
    slug: "site-changelog",
    title: "Aniimo.games Changelog",
    description: "Review Aniimo.games content updates, source checks, SEO page additions, image improvements and launch verification workflow changes.",
    intro: "The changelog explains what changed on Aniimo.games, why the change matters for players and which source or verification rule drove the update.",
    sourceType: "Site updates",
    source: officialLinks.website,
    points: [
      ["November 28 content catch-up", "Added 11 source-reviewed guides for Affinity, Dash, Snapshots, island entry, return rewards, Jaguaraun, Carnival, pigment, Gracewing reset, Season 2 and the Co-Dev Contest. Updated seven existing guides and regional event schedules. Community discussion supplied questions; official notices supplied game facts."],
      ["Content updates", "New guide pages should explain the search intent they serve and link back to related database, map or launch pages."],
      ["Asset updates", "New images should be compressed, referenced from structured data and checked by the asset audit before release."],
      ["Verification updates", "Launch-only facts such as spawn coordinates, code strings and unlock hours should be added with a verified date and source."],
    ],
    faq: [
      ["Is the changelog for players or maintainers?", "Both. Players can see what changed, while maintainers can trace which pages need follow-up after official updates."],
      ["Should minor text edits be logged?", "Minor copy fixes do not need a full changelog entry, but source, route, reward, code and platform changes should be logged."],
    ],
  },
];

export const liveUpdate = {
  title: "November 26 update: Whisperwake Isles requirements & events",
  date: "2026-11-26",
  published: "2026-11-23",
  checked: "2026-11-28",
  source: officialLinks.novemberTwentySixUpdate,
  summary: "The official November 26 notice lists Whisperwake Isles entry requirements, Fantasy Resonance, Return to Idyll, Annual Carnival and RV upgrades to Level 16. Season 2 is announced for December 10; confirm actual availability in your server's client.",
  maintenance: "Scheduled November 26: Europe 06:00–11:00 UTC+0; Americas 02:00–07:00 UTC−4; APAC 14:00–19:00 UTC+8. Notice published November 23; maintenance completion has not been checked in the client.",
  events: [
    { name: "Annual Carnival", startDate: "2026-11-27", endDate: "2026-12-01", serverSchedule: "November 27 14:00–December 1 12:00 in Europe UTC+0, Americas UTC−4 and APAC UTC+8 respectively.", requirements: "Student I; Shop > Pack for the free gift.", detail: "Free gift: Collectible Blind Box ×1, Wonder Sugar Crystal ×100, Vein Essence ×5. Event-page daily claims are separate from special bundles.", source: officialLinks.novemberTwentySixUpdate, checked: "2026-11-28" },
    { name: "Starlight Echoes", startDate: "2026-11-27", endDate: "2026-12-01", serverSchedule: "November 27 14:00–December 1 12:00 in Europe UTC+0, Americas UTC−4 and APAC UTC+8 respectively.", requirements: "Student I; cumulative Lumin Crystal spending.", detail: "Claim tiers on the event page after meeting spending thresholds. This is distinct from the free Carnival gift and redeem codes.", source: officialLinks.novemberTwentySixUpdate, checked: "2026-11-28" },
    { name: "Fantasy Resonance: Jaguaraun", startDate: "2026-11-26", endDate: "2026-12-17", serverSchedule: "After the November 26 update–December 17 03:59 in Europe UTC+0, Americas UTC−4 and APAC UTC+8 respectively; daily appearance at 04:00.", requirements: "Student I.", detail: "Complete Fantasy Investigation for the featured Offering Recipe. Designated round tasks give Fantasy Tokens; one token buys one past recipe, subject to vendor stock. Friends' Companion Mode catches count toward relevant catching tasks.", source: officialLinks.novemberTwentySixUpdate, checked: "2026-11-28" },
    { name: "Return to Idyll", personalWindow: true, serverSchedule: "Personal window: eligible login until 04:00 on the fifteenth day after activation. Read the account's displayed deadline.", requirements: "Student I, 14 consecutive days offline and 42 days since previous activation.", detail: "Seven-day login track and Return Journey tasks. Collect 1,350 Reunion Tokens for one Prismana Egg of Choice; returning-player party benefits do not stack.", source: officialLinks.novemberTwentySixUpdate, checked: "2026-11-28" },
    { name: "Home Shop Resource Exchange", startDate: "2026-11-27", endDate: "2026-12-02", serverSchedule: "November 27 04:00–December 2 03:59 in Europe UTC+0, Americas UTC−4 and APAC UTC+8 respectively.", requirements: "Check Home Shop eligibility, stock and exchange limits.", detail: "Limited Resource Exchange stock is added for this window. RV Level 16 skins and rain watering are separate update features.", source: officialLinks.novemberTwentySixUpdate, checked: "2026-11-28" },
    { name: "Gracewing reset", startDate: "2026-11-26", endDate: "2026-12-11", serverSchedule: "Ends Europe December 10 20:00 UTC+0 / Americas December 10 16:00 UTC−4 / APAC December 11 04:00 UTC+8 (one shared instant).", requirements: "Gracewing obtained before the balance update: Basic, Sea of Flowers, Nighttime or Mountain Woods.", detail: "Refunds specified EXP, Star Up, Awakening and Capafruit development while removing the corresponding progression. Inspect the individual refund preview.", source: officialLinks.novemberTwentySixUpdate, checked: "2026-11-28" },
    { name: "Egg Heist Team Mode collectible bonus", startDate: "2026-11-26", endDate: "2026-12-09", serverSchedule: "After the November 26 update–December 9 23:59 in Europe UTC+0, Americas UTC−4 and APAC UTC+8 respectively.", requirements: "Team Mode, all difficulties; current mode entry requirements apply.", detail: "Common and prized collectible drop rates from treasure chests and Umbral Aniimo increase by 100%. This is not a guaranteed drop or doubled egg odds.", source: officialLinks.novemberTwentySixUpdate, checked: "2026-11-28" },
    { name: "Season 2 reservation", startDate: "2026-11-27", endDate: "2026-12-10", serverSchedule: "Reservation November 27–December 10 14:00 UTC+8. Distribution December 10 19:00–January 21, 2027 14:00 UTC+8; delivered mail expires after seven days.", requirements: "Use the official version-reservation page and chosen character.", detail: "Season 2 is announced for December 10. Reward distribution time is not a universal server unlock hour. New Aniimo, regions and winter events are previews as of November 28.", source: "https://www.aniimo.com/en/version-reservation?activity_entry_source=official", checked: "2026-11-28" },
    { name: "An Aniimo Is Born Co-Dev Contest", startDate: "2026-11-26", endDate: "2027-02-14", serverSchedule: "November 26, 2026–February 14, 2027 23:59 UTC+8; winners scheduled March 8, 2027.", requirements: "Original template design, process records, public post and official form; see eligibility and licensing terms.", detail: "PNG/JPG up to 10 MB, at least two process records. No AI-generated work or third-party IP. Posting hashtags alone does not complete entry.", source: "https://www.aniimo.com/newslist/detail/100323", checked: "2026-11-28" },
    { name: "Season 1 Part 2: Whisperwake Isles", startsAt: "2026-10-29T15:00:00+08:00", endsAt: "2026-12-10T03:59:00+08:00", requirements: "Level 50, Wayfarer III and completion of A New Journey per November 26 notice.", detail: "The October season added island regions, 51 Aniimo and story content. These are historical release additions; check the current entry rules and December transition in the client.", source: officialLinks.novemberTwentySixUpdate, checked: "2026-11-28" },
    { name: "Aniimo Dash", startDate: "2026-11-12", endDate: "2026-12-10", serverSchedule: "Ends Europe December 9 23:59 UTC+0; Americas December 9 19:59 UTC−4; APAC December 10 07:59 UTC+8. Solo all day; group 18:00–24:00 daily (daily zone not explicit; check client).", requirements: "Pathfinder Level 40.", detail: "Greenfield Shallows, Gullcove Cliffs and Redrock Trail. November 26 adds four weekly quests and Prismana Eggs to shop rewards; group best-placement records begin after that update.", source: officialLinks.novemberTwelveUpdate, checked: "2026-11-28" },
    ...[1, 2, 3].map((phase) => ({ name: `Prismana Snapshots: Phase ${phase}`, startDate: ["2026-11-12", "2026-11-16", "2026-11-23"][phase - 1], endDate: ["2026-11-16", "2026-11-23", "2026-11-30"][phase - 1], serverSchedule: `${phase === 1 ? "After November 12 update" : phase === 2 ? "November 16 04:00" : "November 23 04:00"}–November ${[16, 23, 30][phase - 1]} 03:59 in Europe UTC+0, Americas UTC−4 and APAC UTC+8 respectively.`, requirements: "Student II; in-game camera and current phase target.", detail: "First five different regular Sparkling types count; duplicates and a sixth regular type give no extra progress. First Dazzling and Shadow photos have separate rewards and do not count toward the regular five.", source: officialLinks.novemberTwelveUpdate, checked: "2026-11-28" })),
    { name: "Real-time 1v1 Spar", startsAt: "2026-10-29T15:00:00+08:00", endsAt: "2026-12-10T03:59:00+08:00", requirements: "Check the current Spar mode for rank, lineup and matchmaking requirements.", detail: "Season 1 Part 2 adds real-time 1v1 competition. Detailed balance and matchmaking advice is not established here yet.", source: officialLinks.octoberPartTwoLaunch, checked: "2026-10-30" },
    { name: "Prismana Inferlupa: Nimbus Fields", startDate: "2026-10-12", endDate: "2026-10-19", checked: octoberReviewDate, requirements: "Confirm entry requirements in your server's client; the post does not list a level.", detail: "Nurture the bloom in Nimbus Fields and trigger a Prismana Flow to attract special Prismana Inferlupa. Limited-time availability, not a permanent spawn. Exact closing hour and time zone are unspecified.", source: inferlupaEventSource },
    { name: "Legendary Journey: Windchaser's Departure", startsAt: "2026-09-25T04:00:00+08:00", endsAt: "2026-12-10T03:59:00+08:00", requirements: "Follow the current Legendary Journey progression in the client.", detail: "The Version 1.1 update introduces Irisalis and related Aniipod progression through this journey. Exact progression steps and weekly limits should be confirmed in the current client.", source: officialLinks.versionOneOne },
    { name: "Holo-Battle Interlink", startsAt: "2026-09-24T04:00:00+08:00", endsAt: null, recurrence: { period: "weekly", opens: 4 * 1440 + 240, closes: 1 * 1440 + 240 }, requirements: "Reach Trailblazer I.", detail: "Open Thursday 04:00 through Monday 03:59 UTC+8 for co-op or AI play, with three replayable routes. Star and Support rewards reset weekly; confirm current-client changes.", source: officialLinks.versionOneOne },
    { name: "Egg Heist PvP Test", startsAt: "2026-10-29T00:00:00+08:00", endsAt: "2026-12-10T03:59:00+08:00", recurrence: { period: "daily", opens: 18 * 60, closes: 24 * 60 }, requirements: "Reach the published character and Egg Heist rank requirements; verify eligibility in the current mode screen.", detail: "Three teams compete for one Legendary Giga-Egg in a fair mode with adjusted Aniimo stats and no carried equipment or items. The official notice describes this as a test; confirm the daily opening window in the client.", source: officialLinks.octoberPartTwoLaunch, checked: "2026-10-30" },
    { name: "Egg Heist Team Mode: Chaos Mode", startsAt: "2026-09-24T04:00:00+08:00", endsAt: null, requirements: "Reach Tier IV: Elite Egg Seeker and use a Chaos Ticket.", detail: "Higher Prismana Aniimo Egg and Prismatic Collectible drop rates are listed; strict escape conditions apply and team play is recommended.", source: officialLinks.versionOneOne },
    { name: "Glamour Star", startsAt: "2026-09-25T04:00:00+08:00", endsAt: "2026-10-02T03:59:00+08:00", requirements: "Reach Student II.", detail: "Submit a Floral Soiree-themed Aniimo entry for score-milestone rewards.", source: officialLinks.versionOneOne },
    { name: "Aniimo Discovery", startsAt: "2026-09-25T04:00:00+08:00", endsAt: "2026-10-09T03:59:00+08:00", requirements: "Reach Student II.", detail: "Free Search Attempts replenish periodically and do not stack; use Search Buffs as research progresses.", source: officialLinks.versionOneOne },
    { name: "Vein Abundance: Rosetower Woods", startsAt: "2026-09-28T04:00:00+08:00", endsAt: "2026-10-05T03:59:00+08:00", requirements: "Reach Student II.", detail: "Prismana Form Melloblum is listed for Rosetower Woods. This is event availability, not a permanent spawn route.", source: officialLinks.versionOneOne },
    { name: "Vein Abundance: Berylline Vale", startsAt: "2026-10-05T04:00:00+08:00", endsAt: "2026-10-12T03:59:00+08:00", requirements: "Reach Student II.", detail: "Prismana Form Waleetle is listed for Berylline Vale. This is event availability, not a permanent spawn route.", source: officialLinks.versionOneOne },
    { name: "Journey Chronicles", startsAt: "2026-10-01T04:00:00+08:00", endsAt: "2026-10-29T03:59:00+08:00", requirements: "Reach Student I.", detail: "Log in for the designated days during the event to claim travel gifts.", source: officialLinks.versionOneOne },
    { name: "Home Season: Harvest Gathering", startsAt: "2026-10-20T04:00:00+08:00", endsAt: null, requirements: "Check the Home Season stage and current client eligibility.", detail: "Stage 3 opens at 20:00 UTC on Aniimo-Europe, 16:00 UTC-4 on Aniimo-Americas and 04:00 UTC+8 on Aniimo-Apac. Host or join a Harvest Gathering to earn rewards; confirm the current client for the closing time.", source: officialLinks.octoberWeeklyUpdate, checked: "2026-10-20" },
  ],
};

export const currentPatch = {
  title: "November 26 update",
  date: "2026-11-26", published: "2026-11-23", checked: "2026-11-28",
  source: officialLinks.novemberTwentySixUpdate,
  summary: "The scheduled November 26 update covers Whisperwake Isles entry, Fantasy Resonance, Return to Idyll and RV upgrades. This summary follows the official notice; current-client availability has not been tested.",
  eligibility: "The notice lists Glimmer ×500 for Pathfinders registered before Season 2; check your in-game mailbox and server eligibility.",
  highlights: [
    ["Whisperwake Isles", "Level 50, Wayfarer III and completion of Breezy Plains: A New Journey are required. Rainbow of the Ground requires Level 45 and Wayfarer II."],
    ["Fantasy Resonance", "Student I; from the update to December 17 03:59 on the server schedule. Jaguaraun appears daily at 04:00."],
    ["Return to Idyll", "Student I, at least 14 days offline and at least 42 days since the previous activation. The return period ends at 04:00 on its fifteenth day."],
    ["Homeland", "The largest model and skins unlock at RV Level 16; rain automatically waters crops."],
  ],
};

// Published server windows; an omitted start means “after update”, not a guessed unlock.
const serverOffsets = { Europe: "+00:00", Americas: "-04:00", APAC: "+08:00" };
const localWindows = {
  "Annual Carnival": ["2026-11-27T14:00", "2026-12-01T12:00"],
  "Starlight Echoes": ["2026-11-27T14:00", "2026-12-01T12:00"],
  "Home Shop Resource Exchange": ["2026-11-27T04:00", "2026-12-02T03:59"],
  "Fantasy Resonance: Jaguaraun": [null, "2026-12-17T03:59"],
  "Egg Heist Team Mode collectible bonus": [null, "2026-12-09T23:59"],
  "Prismana Snapshots: Phase 1": [null, "2026-11-16T03:59"],
  "Prismana Snapshots: Phase 2": ["2026-11-16T04:00", "2026-11-23T03:59"],
  "Prismana Snapshots: Phase 3": ["2026-11-23T04:00", "2026-11-30T03:59"],
};
for (const event of liveUpdate.events) {
  const window = localWindows[event.name];
  if (window) event.serverWindows = Object.entries(serverOffsets).map(([server, offset]) => ({
    server, startsAt: window[0] ? `${window[0]}:00${offset}` : null,
    // A published HH:MM closing minute is inclusive; next minute is excluded.
    endsBefore: new Date(Date.parse(`${window[1]}:00${offset}`) + 60000).toISOString(),
  }));
  if (event.name === "Gracewing reset" || event.name === "Aniimo Dash") {
    const end = event.name === "Gracewing reset" ? "2026-12-10T20:00:00Z" : "2026-12-10T00:00:00Z";
    event.serverWindows = Object.keys(serverOffsets).map(server => ({ server, startsAt: null, endsBefore: end }));
  }
}

export function eventServerStates(event, now = new Date()) {
  if (event.personalWindow || !Number.isFinite(now.getTime())) return [];
  return (event.serverWindows || []).map(window => {
    const end = Date.parse(window.endsBefore);
    const start = window.startsAt ? Date.parse(window.startsAt) : NaN;
    const status = !Number.isFinite(end) ? "Check in client"
      : now.getTime() >= end ? "Ended"
      : Number.isFinite(start) ? (now.getTime() < start ? "Upcoming" : "Within published window")
      : "Check in client";
    return { server: window.server, status };
  });
}

export function eventStatus(event, now = new Date()) {
  if (!Number.isFinite(now.getTime()) || event.personalWindow) return "Check in client";
  const serverStates = eventServerStates(event, now);
  if (serverStates.length) {
    if (serverStates.every(item => item.status === "Ended")) return "Ended";
    if (serverStates.every(item => item.status === "Upcoming")) return "Upcoming";
    return "Check in client";
  }
  if (event.startDate) {
    // Unknown source time zone: UTC±14 guard band, never assert Active.
    const earliestStart = Date.parse(`${event.startDate}T00:00:00+14:00`);
    const latestEnd = Date.parse(`${event.endDate}T23:59:59.999-12:00`);
    if (now.getTime() < earliestStart) return "Upcoming";
    if (now.getTime() > latestEnd) return "Ended";
    return "Check in client";
  }
  const start = new Date(event.startsAt);
  const end = event.endsAt ? new Date(event.endsAt) : null;
  if (!Number.isFinite(start.getTime()) || (end && !Number.isFinite(end.getTime()))) return "Check in client";
  if (now < start) return "Upcoming";
  if (end && now > end) return "Ended";
  if (event.recurrence) {
    const local = new Date(now.getTime() + 8 * 60 * 60 * 1000);
    const minute = (event.recurrence.period === "daily" ? 0 : local.getUTCDay() * 1440) + local.getUTCHours() * 60 + local.getUTCMinutes();
    const { opens, closes } = event.recurrence;
    const open = opens > closes ? minute >= opens || minute < closes : minute >= opens && minute < closes;
    return open ? "Active" : event.recurrence.period === "daily" ? "Closed today" : "Closed this week";
  }
  return "Active";
}

export function eventSchedule(event) {
  if (event.serverSchedule) return event.serverSchedule;
  if (event.startDate) return `${event.startDate} to ${event.endDate} — dates only; exact closing hour and time zone not specified. Check your server's client.`;
  if (event.recurrence) {
    const { period, opens, closes } = event.recurrence;
    const format = (minute) => `${String(Math.floor((minute % 1440) / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
    if (period === "daily") return `Daily ${format(opens)} to ${closes === 1440 ? "24:00" : format(closes)} UTC+8; closing boundary excluded. Check current-client changes.`;
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    return `Every ${days[Math.floor(opens / 1440)]} ${format(opens)} to ${days[Math.floor(closes / 1440)]} ${format(closes)} UTC+8; closing boundary excluded. Check current-client changes.`;
  }
  const start = new Date(event.startsAt).toLocaleString("en-GB", { timeZone: "Asia/Shanghai", dateStyle: "medium", timeStyle: "short" });
  const end = event.endsAt ? new Date(event.endsAt).toLocaleString("en-GB", { timeZone: "Asia/Shanghai", dateStyle: "medium", timeStyle: "short" }) : "No end time listed";
  return `${start} to ${end} UTC+8`;
}

export const postLaunchEvidence = {
  monetization: {
    title: "Economy and Monetization: Evidence Status",
    rows: [
      ["Confirmed", "Aniimo is free to play. Official storefronts disclose in-app purchases."],
      ["Not a conclusion", "A store disclosure does not establish pay-to-win, gacha, a progression wall or competitive advantage by itself."],
      ["Evidence needed", "Capture the purchase screen, price and currency, earnable alternative, affected system, platform, region, version and a reproducible impact."],
      ["Community input", "Player reports can identify questions to test, but cannot be promoted to a product-wide economy claim without direct evidence."],
    ],
  },
  firstWeek: [
    ["Secure account and server", "Use the account and server you intend to keep before creating extra characters or claiming account-bound rewards."],
    ["Finish current update prerequisites", "Check the official event page for Student I, Student II or Egg Heist tier requirements before planning an event route."],
    ["Use resources with a purpose", "Do not copy unverified resource-hoarding or purchase advice. Record version, resource name and repeatable outcome before publishing a recommendation."],
    ["Record useful evidence", "When a route, event, shop or issue is tested, keep platform, server, region, time, screenshots and the current client version."],
  ],
  mobileTroubleshooting: [
    ["Store page not visible", "Confirm country, store account, device compatibility and official listing URL; do not install an APK mirror."],
    ["Install or update fails", "Check free storage, current client version, official maintenance notice and platform-store error message before reinstalling."],
    ["Wrong progress or character", "Sign in with the intended Aniimo account and confirm the server. Different servers keep independent data."],
    ["Performance or controls", "Capture device model, operating-system version, client version, graphics setting, network state and repeatable steps before reporting it as a known issue."],
  ],
  eventAniimo: {
    melloblum: {
      title: "Prismana Form Melloblum event availability",
      eventName: "Vein Abundance: Rosetower Woods",
      detail: "The September update lists Prismana Form Melloblum in Vein Abundance at Rosetower Woods.",
      source: officialLinks.septemberUpdate,
    },
    waleetle: {
      title: "Prismana Form Waleetle event availability",
      eventName: "Vein Abundance: Berylline Vale",
      detail: "The September update lists Prismana Form Waleetle at Berylline Vale.",
      source: officialLinks.septemberUpdate,
    },
  },
};

export const freshnessWatchlist = [
  ["Official news", "Check launch posts, rewards posts, feature pages and official Wiki changes.", "Update news tracker, source archive and affected guide pages."],
  ["Platform changes", "Check Steam, Epic Games Store, Xbox, PlayStation, App Store and Google Play.", "Update download, platform and launch tracker pages."],
  ["Redeem code changes", "Check only official channels or in-game redemption screens for redeemable strings.", "Update codes, active codes, expired codes and IndexNow after deployment."],
  ["Map verification", "Check live route screenshots, weather windows and time-of-day conditions after launch.", "Update map, region, location and Aniimo detail pages."],
  ["Search Console data", "Review GSC queries after pages receive impressions.", "Refresh titles, FAQs and internal links where queries show clear intent."],
];

export const updateWorkflowMatrix = [
  ["Launch date change", "Release date, download, launch tracker, platform pages", "Official news or storefront date field"],
  ["New platform state", "Platform page, download hub, safe-download guide, launch tracker", "Storefront listing and action label"],
  ["New Aniimo entry", "Database, detail page, element, role, stage, region and site index", "Official Wiki entry plus image or source status"],
  ["New redeem code", "Codes, active codes, rewards, launch tracker and changelog", "Official channel or in-game redemption screen"],
  ["New region or route proof", "Map, region, location page and related Aniimo detail pages", "Official map source or in-game screenshot evidence"],
  ["Search query movement", "Target page, FAQ block, title, meta description and internal links", "Google Search Console query data"],
];

export const recentResearchNotes = [
  ["Official update", "The September 3 developer letter re-confirmed PC, console and Xbox Cloud Gaming for September 16, 2026, followed by mobile on September 23, 2026."],
  ["Social discussion", "Current community questions center on mobile timing, account and server boundaries, code claims, launch performance, shop value and whether optional purchases feel gacha-like."],
  ["Search demand", "Search results are clustering around release date, download, Steam, PS5, Xbox, mobile, codes, launch rewards, gameplay, map, multiplayer and PAX East."],
];

export const socialDiscussionResearch = [
  {
    topic: "Pokemon and Palworld comparisons",
    signals: "Creature-catching comparisons appear naturally in community comments, Reddit-style discussion and video reactions.",
    contentOpportunity: "Strengthen comparison pages with careful framing around collecting, open-world exploration, Twine and official differences.",
    sourcePolicy: "Use as search-intent evidence only; do not claim Aniimo is equivalent to another game.",
  },
  {
    topic: "Platform availability and download timing",
    signals: "Players repeatedly ask whether Aniimo is on Steam, Xbox, PlayStation, iOS, Android, Epic Games Store and Switch.",
    contentOpportunity: "Keep platform pages fresh, add store visibility notes and expand troubleshooting for unavailable pages by region.",
    sourcePolicy: "Confirm final availability through official storefronts or official Aniimo posts.",
  },
  {
    topic: "Mobile release delay and regional access",
    signals: "Mobile players focus on why iOS and Android timing differs from PC and console, and whether store pages appear in their country.",
    contentOpportunity: "Add FAQ coverage around mobile timing, region visibility and safe download behavior.",
    sourcePolicy: "Use official date and storefront visibility checks before updating download guidance.",
  },
  {
    topic: "Codes, rewards and free gifts",
    signals: "Code and reward searches cluster around pre-registration bonuses, Susuta egg, milestone rewards and future redeemable strings.",
    contentOpportunity: "Keep code pages split between active, expired, rewards and claim guidance so speculative code posts do not pollute confirmed rewards.",
    sourcePolicy: "Only mark a code active after an official channel or in-game redemption screen confirms it.",
  },
  {
    topic: "Twine and transformation mechanics",
    signals: "Players discuss what Twine means, whether it affects traversal, combat, puzzles and creature utility.",
    contentOpportunity: "Expand Twine guides with launch-safe examples, then add tested use cases after the game is playable.",
    sourcePolicy: "Keep cooldowns, damage values and route requirements as watchlist data until verified.",
  },
  {
    topic: "Map, regions and spawn routes",
    signals: "Community interest clusters around where specific Aniimo appear, which regions are public and whether weather or time matters.",
    contentOpportunity: "Prepare region pages for post-launch screenshots, route notes and weather/time filters.",
    sourcePolicy: "Treat preview footage as context, not exact coordinate proof.",
  },
  {
    topic: "Beta access and launch readiness",
    signals: "Players ask about closed beta history, future test access, server opening time and launch countdown details.",
    contentOpportunity: "Maintain beta, launch countdown and launch tracker pages with clear past-versus-upcoming date labels.",
    sourcePolicy: "Separate past beta milestones from current global launch dates.",
  },
  {
    topic: "Monetization and pay-to-win concerns",
    signals: "Post-launch discussion centers on shop density, paid packs, gacha-like expectations and competitive fairness.",
    contentOpportunity: "Separate official free-to-play and in-app-purchase disclosures from player sentiment, then add purchase-effect evidence as it is verified.",
    sourcePolicy: "Do not turn a store label or social-media opinion into a pay-to-win verdict; require official detail and reproducible impact evidence.",
  },
];
