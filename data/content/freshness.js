import { officialLinks, releaseInfo } from "./sources.js";
import { inferlupaEventSource, octoberReviewDate } from "./october-field-notes.js";

export const freshnessPages = [
  {
    slug: "official-news",
    title: "Aniimo Official News Tracker",
    description: "Track official Aniimo news, launch announcements, platform posts, reward updates and source-aware page refreshes.",
    intro: "This tracker turns official Aniimo updates into a repeatable publishing workflow. Each item records the source, the site pages affected and the next action before claims are expanded.",
    sourceType: "Official news",
    source: officialLinks.seasonTwoUpdate,
    points: [
      ["December 10 Season 2 update", "Echoes of the Singing Sea, Part I opens four Whisperwake Isles areas and adds 69 Aniimo, a new Egg Heist season and Sanctum, revised Homeland and combat systems, equipment cores, chips, season events and progression. Restart the updated client after maintenance."],
      ["December 8 improvements and fixes", "The separate official update notice changes Aniipod Ultra guarantees, Party and Quick Twine behavior, Park buff details, controller navigation, platform support and specific bug fixes. The December 10 launch-day notice lists outstanding issues separately."],
      ["December 10 launch-day known issues", "The official notice reports the Prawn Punch Hat claim issue, a rare stuck or missing quest tracker, low frame rates from ground-level wind in two high-wind areas on Android and PC, and rare PC stutter. Check the dated issue status before attributing new reports to an outage."],
      ["November 12 update", "The official notice adds Aniimo Affinity, two Crescent Bay Journey Quests, Aniimo Dash, Prismana Snapshots, Whirlbite reset support and mobile, console and Egg Heist fixes. Restart the client after maintenance."],
      ["Season 1 Part 2 launch", "The October 29 update adds Whisperwake Isles, 51 new Aniimo, new Prismana forms, a level cap increase to 70, real-time 1v1 and an Egg Heist PvP test. Restart the client after maintenance."],
      ["iOS update storage issue", "The official notice says some iOS updates require more than 40 GB of free storage during the update process; the expected installed size is approximately 20 GB. Compensation is listed separately."],
      ["Post-launch known issues", "The older post-launch issue reference is a rolling official page. Use the dated December 10 issue entries for the latest reviewed symptoms; do not attach historical October labels to its changed contents."],
      ["Earlier known issues", "October notices remain in source history. The reviewed current references are the December 8 update fixes and December 10 known issues."],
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
  title: "Season 2: Echoes of the Singing Sea, Part I",
  date: "2026-12-10",
  source: officialLinks.seasonTwoUpdate,
  summary: "Season 2 opens four Whisperwake Isles areas, adds 69 Aniimo and starts a new cycle for Egg Heist, Homeland, Holo-Battle and progression. The December 10 launch notice records outstanding issues separately.",
  maintenance: "The APAC maintenance window was scheduled for December 10, 2026, 07:00–15:00 UTC+8. The official notice lists Glimmer ×500 for Pathfinders registered before the Season 3 update. Restart the client after maintenance and check the current notice for regional timing.",
  events: [
    { name: "Operation: Egg Heist — Season 2", startsAt: "2026-12-10T15:00:00+08:00", endsAt: null, checkInClient: true, requirements: "Check the current mode screen for difficulty, entry and opening requirements.", detail: "Crystal Mine Cavern has a receding tide mechanic. Ranks reset from Season 1 final rank; eligible unclaimed rewards are mailed, and Promotion Gift Boxes remain first-time claims. New Talents require Season 2 materials. Mode availability and entry gates must be checked in-client.", source: officialLinks.seasonTwoUpdate, checked: "2026-12-12" },
    { name: "Home Season: Starfrost Ode", startsAt: "2026-12-10T15:00:00+08:00", endsAt: "2027-01-21T07:59:00+08:00", regionalWindows: { Europe: { startsAt: "2026-12-10T07:00:00+00:00", endsAt: "2027-01-20T23:59:00+00:00" }, Americas: { startsAt: "2026-12-10T03:00:00-04:00", endsAt: "2027-01-20T19:59:00-04:00" } }, requirements: "Reach RV Lv. 10 and complete the Home tutorial Act Seven: Festivals of Astra.", detail: "The Home season includes Gifts of Starfrost Season, Frostpine and Baby Ginger crops, themed furniture and a vehicle. Starwish Vote, Starfrost Trimming and Gifts of Joy are separate phases: check the current phase in-client. This Home season is separate from Starfrost Wishes, which starts December 18.", source: officialLinks.seasonTwoUpdate, checked: "2026-12-12" },
    { name: "Overture of Singing Sea", startsAt: "2026-12-10T15:00:00+08:00", endsAt: "2027-01-21T07:59:00+08:00", regionalWindows: { Europe: { startsAt: "2026-12-10T07:00:00+00:00", endsAt: "2027-01-20T23:59:00+00:00" }, Americas: { startsAt: "2026-12-10T03:00:00-04:00", endsAt: "2027-01-20T19:59:00-04:00" } }, requirements: "Reach Student I.", detail: "Log in on the required number of days for Sparkling Cubes, Sparkling Crystals, Sparkling Eggs and Aniipod Ultras. Check the event screen for milestone quantities.", source: officialLinks.seasonTwoUpdate, checked: "2026-12-12" },
    { name: "Starfrost Wishes", startsAt: "2026-12-18T10:00:00+08:00", endsAt: "2027-01-21T07:59:00+08:00", regionalWindows: { Europe: { startsAt: "2026-12-18T10:00:00+00:00", endsAt: "2027-01-20T23:59:00+00:00" }, Americas: { startsAt: "2026-12-18T10:00:00-04:00", endsAt: "2027-01-20T19:59:00-04:00" } }, requirements: "Reach Student I.", detail: "The festival has rotating capture locations, Chronicle milestones, personal and server-wide tasks, nine friendly-match stages, a quiz, a login gift and a limited shop. Follow the location displayed by the event screen each day. APAC ends January 21 at 07:59 UTC+8; EU and Americas use their published server clocks.", source: officialLinks.seasonTwoUpdate, checked: "2026-12-12" },
    { name: "Legendary Journey: Tempestra", startsAt: "2026-12-18T10:00:00+08:00", endsAt: "2027-03-04T07:59:00+08:00", regionalWindows: { Europe: { startsAt: "2026-12-18T10:00:00+00:00", endsAt: "2027-03-04T07:59:00+00:00" }, Americas: { startsAt: "2026-12-18T10:00:00-04:00", endsAt: "2027-03-04T07:59:00-04:00" } }, requirements: "Reach Student I.", detail: "Craft the required Legendary Aniipod: Tempestra with Echoes of the Sea, open Tempestra's Rift Realm, then Twine with Tempestra to unlock related rewards. APAC runs December 18, 10:00 through March 4, 07:59 UTC+8; EU and Americas use separately published server clocks.", source: officialLinks.seasonTwoUpdate, checked: "2026-12-12" },
    { name: "Field Research: Investigate the Anomaly", startsAt: "2026-12-10T15:00:00+08:00", endsAt: null, permanent: true, requirements: "Reach Student I. Some areas have additional unlock requirements.", detail: "Permanently available after the update. Choose one area each week and complete assignments for Legendary Tokens. The selected area cannot be changed before the Monday 04:00 weekly reset; caught Abnormal Aniimo have at least Elite Potential with an increased chance of Perfect Potential.", source: officialLinks.seasonTwoUpdate, checked: "2026-12-12" },
    { name: "Legendary Journey: A Legendary Reunion", startsAt: "2026-12-10T15:00:00+08:00", endsAt: null, permanent: true, requirements: "Reach Student I.", detail: "Permanently available after the update. Some content from past Legendary Journey events returns so eligible past Legendary Aniimo can follow you; check the current client for specific requirements.", source: officialLinks.seasonTwoUpdate, checked: "2026-12-12" },
    { name: "Vein Abundance: Scrubbit", startsAt: "2026-12-14T04:00:00+08:00", endsAt: "2026-12-21T03:59:00+08:00", regionalWindows: { Europe: { startsAt: "2026-12-14T04:00:00+00:00", endsAt: "2026-12-21T03:59:00+00:00" }, Americas: { startsAt: "2026-12-14T04:00:00-04:00", endsAt: "2026-12-21T03:59:00-04:00" } }, requirements: "Reach Student II.", detail: "Prismana Scrubbit is listed at Rosy Mirelands and Nimbus Fields for this phase. This is temporary event availability, not a permanent spawn. The notice gives matching 04:00 cycle times in each server's own timezone.", source: officialLinks.seasonTwoUpdate, checked: "2026-12-12" },
    { name: "Vein Abundance: Jartillary", startsAt: "2026-12-21T04:00:00+08:00", endsAt: "2026-12-28T03:59:00+08:00", regionalWindows: { Europe: { startsAt: "2026-12-21T04:00:00+00:00", endsAt: "2026-12-28T03:59:00+00:00" }, Americas: { startsAt: "2026-12-21T04:00:00-04:00", endsAt: "2026-12-28T03:59:00-04:00" } }, requirements: "Reach Student II.", detail: "Prismana Jartillary is listed at Tidehaze Isle and Zephyrus Landbridge for this phase. Check the event screen for the relevant server cycle and current route conditions.", source: officialLinks.seasonTwoUpdate, checked: "2026-12-12" },
    { name: "Vein Abundance: Stashix", startsAt: "2026-12-28T04:00:00+08:00", endsAt: "2027-01-04T03:59:00+08:00", regionalWindows: { Europe: { startsAt: "2026-12-28T04:00:00+00:00", endsAt: "2027-01-04T03:59:00+00:00" }, Americas: { startsAt: "2026-12-28T04:00:00-04:00", endsAt: "2027-01-04T03:59:00-04:00" } }, requirements: "Reach Student II.", detail: "Prismana Stashix is listed at Sunset Shoals and Argent Strait for this phase. Check the event screen for the relevant server cycle and current route conditions.", source: officialLinks.seasonTwoUpdate, checked: "2026-12-12" },
    { name: "Vein Abundance: Stromp", startsAt: "2027-01-04T04:00:00+08:00", endsAt: "2027-01-11T03:59:00+08:00", regionalWindows: { Europe: { startsAt: "2027-01-04T04:00:00+00:00", endsAt: "2027-01-11T03:59:00+00:00" }, Americas: { startsAt: "2027-01-04T04:00:00-04:00", endsAt: "2027-01-11T03:59:00-04:00" } }, requirements: "Reach Student II.", detail: "Prismana Stromp is listed at Frostbound Reaches and Beast Fang Ridge for this phase. Check the event screen for the relevant server cycle and current route conditions.", source: officialLinks.seasonTwoUpdate, checked: "2026-12-12" },
    { name: "Vein Abundance: all four seasonal Prismana", startsAt: "2027-01-11T04:00:00+08:00", endsAt: "2027-01-18T03:59:00+08:00", regionalWindows: { Europe: { startsAt: "2027-01-11T04:00:00+00:00", endsAt: "2027-01-18T03:59:00+00:00" }, Americas: { startsAt: "2027-01-11T04:00:00-04:00", endsAt: "2027-01-18T03:59:00-04:00" } }, requirements: "Reach Student II.", detail: "Scrubbit, Jartillary, Stashix and Stromp return to their respective event areas for the final published period. Verify area and event-screen availability before using route advice.", source: officialLinks.seasonTwoUpdate, checked: "2026-12-12" },
    { name: "Companion Handbook: Frostwingel", startsAt: "2026-12-10T15:00:00+08:00", endsAt: "2027-01-21T07:59:00+08:00", regionalWindows: { Europe: { startsAt: "2026-12-10T07:00:00+00:00", endsAt: "2027-01-20T23:59:00+00:00" }, Americas: { startsAt: "2026-12-10T03:00:00-04:00", endsAt: "2027-01-20T19:59:00-04:00" } }, requirements: "Follow current season and Handbook progression in the client.", detail: "The Season 2 Handbook features Frostwingel and its Prismana form. The official notice says the Handbook Prismana Egg returns through Home gameplay in Season 4; do not imply it is a permanent open-world spawn.", source: officialLinks.seasonTwoUpdate, checked: "2026-12-12" },
    { name: "Legendary Journey: Windchaser's Departure", startsAt: "2026-09-25T04:00:00+08:00", endsAt: "2026-12-10T03:59:00+08:00", requirements: "Follow the current Legendary Journey progression in the client.", detail: "The Version 1.1 update introduces Irisalis and related Aniipod progression through this journey. Exact progression steps and weekly limits should be confirmed in the current client.", source: officialLinks.versionOneOne },
    { name: "Season 1 Part 2: Whisperwake Isles", startsAt: "2026-10-29T15:00:00+08:00", endsAt: "2026-12-10T03:59:00+08:00", requirements: "Complete the current story and client unlock requirements; exact progression should be checked in-game.", detail: "Explore four new island regions, discover 51 new Aniimo and follow the new season story. The update window ends with the December 10 season transition listed by the official notice.", source: officialLinks.octoberPartTwoLaunch, checked: "2026-10-30" },
    { name: "Aniimo Go!", startsAt: "2026-11-12T10:00:00+08:00", endsAt: "2026-12-10T07:59:00+08:00", requirements: "Reach Pathfinder Level 40.", detail: "An open-world racing event with three tracks. Full Throttle is solo and open all day; Speed Showdown is multiplayer, open daily 18:00–24:00 UTC+8, with up to eight Pathfinders.", source: officialLinks.novemberTwelveUpdate, checked: "2026-11-14" },
    { name: "Prismana Photo: Phase 1", startDate: "2026-11-12", endDate: "2026-11-16", requirements: "Reach Student II and use the in-game camera.", detail: "Capture different Sparkling types of the phase target Aniimo. The official notice limits regular progress to the first five different types and adds a separate reward for the first Dazzling or Shadow Sparkling capture.", source: officialLinks.novemberTwelveUpdate, checked: "2026-11-14" },
    { name: "Prismana Photo: Phase 2", startDate: "2026-11-16", endDate: "2026-11-23", requirements: "Reach Student II and use the in-game camera.", detail: "The second Prismana Photo phase opens on the published server schedule. Confirm the target form and rewards in the current client.", source: officialLinks.novemberTwelveUpdate, checked: "2026-11-14" },
    { name: "Prismana Photo: Phase 3", startDate: "2026-11-23", endDate: "2026-11-30", requirements: "Reach Student II and use the in-game camera.", detail: "The third Prismana Photo phase opens on the published server schedule. Confirm the target form and rewards in the current client.", source: officialLinks.novemberTwelveUpdate, checked: "2026-11-14" },
    { name: "Real-time 1v1 Spar", startsAt: "2026-10-29T15:00:00+08:00", endsAt: "2026-12-10T03:59:00+08:00", requirements: "Check the current Spar mode for rank, lineup and matchmaking requirements.", detail: "Season 1 Part 2 adds real-time 1v1 competition. Detailed balance and matchmaking advice is not established here yet.", source: officialLinks.octoberPartTwoLaunch, checked: "2026-10-30" },
    { name: "Prismana Inferlupa: Nimbus Fields", startDate: "2026-10-12", endDate: "2026-10-19", checked: octoberReviewDate, requirements: "Confirm entry requirements in your server's client; the post does not list a level.", detail: "Nurture the bloom in Nimbus Fields and trigger a Prismana Flow to attract special Prismana Inferlupa. Limited-time availability, not a permanent spawn. Exact closing hour and time zone are unspecified.", source: inferlupaEventSource },
    { name: "Holo-Battle Interlink", startsAt: "2026-09-24T04:00:00+08:00", endsAt: null, archived: true, recurrence: { opens: 4 * 1440 + 240, closes: 1 * 1440 + 240 }, requirements: "Reach Trailblazer I.", detail: "Open Thursday 04:00 through Monday 03:59 UTC+8 for co-op or AI play, with three replayable routes. Star and Support rewards reset weekly; confirm current-client changes.", source: officialLinks.versionOneOne },
    { name: "Egg Heist PvP Test", startsAt: "2026-10-29T00:00:00+08:00", endsAt: "2026-12-10T03:59:00+08:00", recurrence: { period: "daily", opens: 18 * 60, closes: 24 * 60 }, requirements: "Reach the published character and Egg Heist rank requirements; verify eligibility in the current mode screen.", detail: "Three teams compete for one Legendary Giga-Egg in a fair mode with adjusted Aniimo stats and no carried equipment or items. The official notice describes this as a test; confirm the daily opening window in the client.", source: officialLinks.octoberPartTwoLaunch, checked: "2026-10-30" },
    { name: "Egg Heist Team Mode: Chaos Mode", startsAt: "2026-09-24T04:00:00+08:00", endsAt: null, archived: true, requirements: "Reach Tier IV: Elite Egg Seeker and use a Chaos Ticket.", detail: "Higher Prismana Aniimo Egg and Prismatic Collectible drop rates are listed; strict escape conditions apply and team play is recommended.", source: officialLinks.versionOneOne },
    { name: "Glamour Star", startsAt: "2026-09-25T04:00:00+08:00", endsAt: "2026-10-02T03:59:00+08:00", requirements: "Reach Student II.", detail: "Submit a Floral Soiree-themed Aniimo entry for score-milestone rewards.", source: officialLinks.versionOneOne },
    { name: "Aniimo Discovery", startsAt: "2026-09-25T04:00:00+08:00", endsAt: "2026-10-09T03:59:00+08:00", requirements: "Reach Student II.", detail: "Free Search Attempts replenish periodically and do not stack; use Search Buffs as research progresses.", source: officialLinks.versionOneOne },
    { name: "Vein Abundance: Rosetower Woods", startsAt: "2026-09-28T04:00:00+08:00", endsAt: "2026-10-05T03:59:00+08:00", requirements: "Reach Student II.", detail: "Prismana Form Melloblum is listed for Rosetower Woods. This is event availability, not a permanent spawn route.", source: officialLinks.versionOneOne },
    { name: "Vein Abundance: Berylline Vale", startsAt: "2026-10-05T04:00:00+08:00", endsAt: "2026-10-12T03:59:00+08:00", requirements: "Reach Student II.", detail: "Prismana Form Waleetle is listed for Berylline Vale. This is event availability, not a permanent spawn route.", source: officialLinks.versionOneOne },
    { name: "Journey Chronicles", startsAt: "2026-10-01T04:00:00+08:00", endsAt: "2026-10-29T03:59:00+08:00", requirements: "Reach Student I.", detail: "Log in for the designated days during the event to claim travel gifts.", source: officialLinks.versionOneOne },
    { name: "Home Season: Harvest Gathering", startsAt: "2026-10-20T04:00:00+08:00", endsAt: null, archived: true, requirements: "Check the Home Season stage and current client eligibility.", detail: "Stage 3 opens at 20:00 UTC on Aniimo-Europe, 16:00 UTC-4 on Aniimo-Americas and 04:00 UTC+8 on Aniimo-Apac. Host or join a Harvest Gathering to earn rewards; confirm the current client for the closing time.", source: officialLinks.octoberWeeklyUpdate, checked: "2026-10-20" },
  ],
};

export const currentPatch = {
  title: "Season 2: Echoes of the Singing Sea, Part I",
  date: "2026-12-10",
  source: officialLinks.seasonTwoUpdate,
  summary: "Season 2 adds four Whisperwake Isles areas and 69 Aniimo, resets Egg Heist, and updates Homeland, equipment, chips, growth, Holo-Battle and Companion Handbook progression.",
  eligibility: "The official update lists Glimmer ×500 for Pathfinders registered before the Season 3 update. Eligible unclaimed Season 1 rank rewards are sent by in-game mail after reset; the Egg Heist Promotion Gift Box can be claimed only the first time you reach its rank.",
  highlights: [
    ["Whisperwake Isles", "Four areas open with three main-story chapters, a Journey Quest and two Elite Training chapters. Complete prerequisite story quests to unlock the content."],
    ["69 Aniimo and Prismana", "The update adds four seasonal Prismana forms, four regional Prismana forms, Frostwingel and Prismana Malevsera among its new content. Check the current client for encounter locations and requirements."],
    ["Operation: Egg Heist", "Ranks reset, Crystal Mine Cavern opens and Season 2 adds a new Ability Tree, Display Cases and Collectibles. Low tide changes terrain and passages; Season 1 routes may no longer apply."],
    ["Equipment, chips and growth", "Only newly obtained Season 2 gear receives a random core attribute; Season 1 gear remains usable without cores. Chips now use Skill, DPS and Survival categories. Prismana Mark has source-published costs and recommended-attribute limits."],
    ["Homeland and platforms", "RV levels 23–25, increased Home Load, facility Aniimo locking, new building modes and placement refinements arrive with mobile, Steam Deck, controller, console and performance improvements."],
  ],
};

export const eventServers = ["Apac", "Europe", "Americas"];

export function eventForServer(event, server = "Apac") {
  return { ...event, ...(event.regionalWindows?.[server] || {}) };
}

export function eventStatus(record, now = new Date(), server = "Apac") {
  const event = eventForServer(record, server);
  if (!Number.isFinite(now.getTime())) return "Check in client";
  if (event.archived && now >= new Date("2026-12-10T07:00:00Z")) return "Check in client";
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
  if (event.checkInClient) return "Check in client";
  if (event.recurrence) {
    const local = new Date(now.getTime() + 8 * 60 * 60 * 1000);
    const minute = (event.recurrence.period === "daily" ? 0 : local.getUTCDay() * 1440) + local.getUTCHours() * 60 + local.getUTCMinutes();
    const { opens, closes } = event.recurrence;
    const open = opens > closes ? minute >= opens || minute < closes : minute >= opens && minute < closes;
    return open ? "Active" : "Closed this week";
  }
  return "Active";
}

export function eventSchedule(record, server = "Apac") {
  const event = eventForServer(record, server);
  const zone = server === "Europe" ? "Etc/UTC" : server === "Americas" ? "Etc/GMT+4" : "Asia/Shanghai";
  const label = server === "Europe" ? "UTC+0" : server === "Americas" ? "UTC-4" : "UTC+8";
  if (event.startDate) return `${event.startDate} to ${event.endDate} — dates only; exact closing hour and time zone not specified. Check your server's client.`;
  if (event.recurrence) return event.recurrence.period === "daily" ? "Daily 18:00–24:00 UTC+8 (historical season schedule)" : "Every Thursday 04:00 to Monday 03:59 UTC+8; check current-client changes.";
  if (event.permanent) return "Permanently available after the December 10 update";
  if (event.checkInClient) return "Available after the December 10 update; check mode hours and eligibility in the client";
  const start = new Date(event.startsAt).toLocaleString("en-GB", { timeZone: zone, dateStyle: "medium", timeStyle: "short" });
  const end = event.endsAt ? new Date(event.endsAt).toLocaleString("en-GB", { timeZone: zone, dateStyle: "medium", timeStyle: "short" }) : "No end time listed";
  return `${start} to ${end} ${label}${event.regionalWindows ? ` (${server})` : " (recorded schedule)"}`;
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
