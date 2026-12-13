import { rolloverSource } from './season-deadlines.js';
import { officialLinks, releaseInfo } from "./sources.js";
import { inferlupaEventSource, octoberReviewDate } from "./october-field-notes.js";

export const freshnessPages = [
  {
    slug: "official-news",
    title: "Aniimo Official News Tracker",
    description: "Track official Aniimo Season 2 news, patch notes, platform updates, regional event deadlines and verified source-dated guide refreshes in one place.",
    intro: "Read the latest official update requirements, event windows and season announcements. Publication dates and scheduled release dates are recorded separately; check your server client for actual availability.",
    checked: "2026-11-28",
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
    "slug": "platform-changes",
    "title": "Aniimo Platform Updates: PC, Console and Mobile Timeline",
    "description": "Read Aniimo’s dated platform support and November fix history: PS5 and Xbox issues, Android downloads, iOS storage and same-server account rules.",
    "intro": "Use this timeline to match a platform symptom to a published update. Announcement dates and scheduled update dates are separate; a published fix is not an independent test of your current device or client.",
    "checked": "2026-11-29",
    "updated": "2026-11-29",
    "sourceType": "Official platform FAQ and dated patch notices",
    "source": "https://www.aniimo.com/newslist/detail/100312",
    "points": [
      [
        "November 26 update — notice published November 23",
        "The notice lists faster Android downloads and a fix for unexpected restarts during background downloads on some Android devices. Console fixes include a prolonged RV-interface black screen on PS5 and Xbox, PS5 video freezing after returning to login, and stuttering in several Home and Aniimo Management actions. These are published fix claims, not results from our own device testing."
      ],
      [
        "November 12 update — notice published November 9",
        "Mobile changes include repositionable control areas, improved iOS storage checks and Catch Mode camera behavior. Console fixes address friends or mail not displaying for some players, PS5 retry-login and rejoin-party problems, and occasional PS5 crashes. A similar symptom in a newer build still needs a new report."
      ],
      [
        "September 14 support FAQ — historical launch baseline",
        "The FAQ names Windows PC, PS5 and Xbox, gives September 16 launch timing and describes Xbox Cloud Gaming. It states that PS4 play is unsupported. Its pre-download packs and storage figures are historical instructions; use current store and client requirements when installing today."
      ],
      [
        "Cross-platform progress has a server boundary",
        "The support FAQ says progress is fully shared across platforms within the same server, with independent data on different servers. On PS5, server assignment follows the PSN account’s registered region. Check server compatibility and the first-login linking instructions before creating a new console account connection."
      ],
      [
        "Current store visibility is a separate check",
        "Open the official store for your account’s country and device. A missing install button can involve region, device, account or store rollout; it does not by itself show a game-wide outage. This timeline does not certify a current build number, availability in every country or Steam Deck performance."
      ],
      [
        "If a listed fix did not resolve your issue",
        "Update and restart, then record platform, device, client build, server, time and exact symptom. Compare the current known-issue and maintenance notices before contacting official support. Do not reinstall repeatedly without checking whether the failure is account- or server-specific."
      ]
    ],
    "faq": [
      [
        "Does a listed console fix mean my issue is resolved?",
        "It means the official notice lists that fix for the scheduled update. Aniimo.games has not independently retested every device and build; a continuing symptom needs a current report."
      ],
      [
        "Is the platform timeline a live outage monitor?",
        "No. It records published support rules and update history. Use the dated server-status page and current official notices for an incident check."
      ],
      [
        "Can a mobile patch fix establish Steam Deck compatibility?",
        "No. Android, iOS and console fixes do not establish Steam Deck compatibility, performance or controller behavior."
      ]
    ],
    "links": [
      [
        "November 26 patch — published November 23",
        "https://www.aniimo.com/newslist/detail/100312",
        "Android and console changes."
      ],
      [
        "November 12 patch — published November 9",
        "https://aniimo.com/newslist/detail/100298",
        "Mobile controls, iOS storage and console fixes."
      ],
      [
        "Platform support FAQ — September 14",
        "https://aniimo.com/newslist/detail/100089",
        "Account, console and server rules."
      ],
      [
        "Download guide",
        "/download/",
        "Choose an official storefront for your platform."
      ],
      [
        "Known issues",
        "/troubleshooting/aniimo-known-issues/",
        "Match your symptom to a support path."
      ],
      [
        "Server status",
        "/troubleshooting/aniimo-server-status/",
        "Check dated maintenance information."
      ]
    ]
  },
  {
    "slug": "site-changelog",
    "title": "Aniimo.games Changelog: Published Guide and Site Updates",
    "description": "See the November 28–29 Aniimo.games releases: source-linked creature guides, event schedules, comparison tools, galleries, language fixes and deferred article loading.",
    "intro": "These entries record changes published on Aniimo.games. They describe this independent guide site, not updates released by the game developer. Follow the links to read the affected guides.",
    "checked": "2026-11-29",
    "updated": "2026-11-29",
    "sourceType": "Aniimo.games published releases and guide revisions",
    "source": "https://github.com/aieasygames-alt/aniimo-games/commits/main/",
    "points": [
      [
        "November 29 — platform timeline and AI source review",
        "Replaced the platform watchlist with dated console and mobile update history. Rewrote the AI guide to separate gameplay AI, contest submission rules and the unanswered production-disclosure question. Expanded the MMO guide with published activity and server boundaries. The Steam disclosure could not be verified during this review."
      ],
      [
        "November 29 — language labels and article loading",
        "Corrected French, German, Spanish and Brazilian Portuguese article language tags and corresponding-language links. Deferred 144 article bodies until needed. Build measurements show initial JavaScript gzip size down about 22%; this is not a measured page-speed or search-ranking gain. Release fca7a88."
      ],
      [
        "November 29 — five game-comparison guides",
        "Rewrote comparisons with Pokémon Legends: Z-A, Palworld, Genshin Impact and the original Temtem, plus the similar-games guide. Added sourced feature tables and practical selection advice. These are published-feature comparisons, not independent performance tests or review scores. Release 1adafa1."
      ],
      [
        "November 29 — downloads, reservation and media",
        "Replaced old download and review placeholders, added official video destinations, clarified logo-use boundaries and updated Portuguese Season 2 reservation guidance. Added browsable screenshot and region galleries; archive captions explicitly retain unresolved original image provenance. Releases 22022b7 and 3c6d369."
      ],
      [
        "November 29 — multiplayer, terms and regional event windows",
        "Reworked multiplayer and PvP guidance, eight terminology entries and download-safety information. Event labels now use published Europe, Americas and APAC clock windows; personal windows still need a client check. Release 15acb64."
      ],
      [
        "November 29 — element, role and creature guides",
        "Expanded eight element and five role collections using source-matched forms and conditional skills, with five additional creature guide reviews. Classification and form counts are not competitive strength rankings. Release 4fa3ead."
      ],
      [
        "November 28 — selection tools and combat guidance",
        "Expanded recommended-creature and team-selection advice, added healing/REGEN and BREAK/control guides, and repaired the team-to-comparison flow so selected forms stay in the URL. Added exploration and combat workflows. Releases d354009 and 598f1c7."
      ],
      [
        "November 28 — November activity catch-up",
        "Added eleven source-reviewed guides covering Affinity, Dash, Snapshots, island entry, returning-player rewards, Jaguaraun, Carnival, pigment, Gracewing reset, Season 2 and the Co-Dev Contest. Published notices supply game facts; community questions help identify useful topics."
      ],
      [
        "November 28 — Home and core systems",
        "Expanded Home and Egg Heist guides, source-linked creature explanations and core system pages including forms, Sparkling Hue and Carried Items. The database retains explicit uncertainty where a name, form or acquisition condition could not be verified."
      ]
    ],
    "faq": [
      [
        "Are these official Aniimo patch notes?",
        "No. This is the changelog for the independent Aniimo.games guide site. The official-news and platform-update pages link the developer’s announcements separately."
      ],
      [
        "Were the new guides tested in the game?",
        "The listed guide revisions are source reviews unless explicitly labeled otherwise. Site rendering, links and automated checks do not substitute for gameplay or device testing."
      ],
      [
        "Where can I find the release history?",
        "The public repository commit history records the site releases; the guide links below show the player-facing results."
      ]
    ],
    "links": [
      [
        "Published site releases",
        "https://github.com/aieasygames-alt/aniimo-games/commits/main/",
        "Review the site’s commit history."
      ],
      [
        "Database",
        "/aniimo/",
        "Browse source-linked creatures and forms."
      ],
      [
        "Selection and comparison tool",
        "/compare/aniimo/",
        "Compare form data."
      ],
      [
        "Guide hub",
        "/guides/",
        "Find activity and progression guides."
      ],
      [
        "Game comparison: Legends: Z-A",
        "/compare/aniimo-vs-pokemon/",
        "Read the revised comparison."
      ],
      [
        "Platform update history",
        "/updates/platform-changes/",
        "Read dated developer platform changes."
      ],
      [
        "Official news",
        "/updates/official-news/",
        "Keep game announcements separate from site releases."
      ]
    ]
  },
];

export const liveUpdate = {
  title: "Season 2: Echoes of the Singing Sea, Part I",
  date: "2026-12-10",
  published: "2026-12-08", checked: "2026-12-12",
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
    { name: "Holo-Battle Interlink", archived: true, startsAt: "2026-09-24T04:00:00+08:00", endsAt: null, recurrence: { period: "weekly", opens: 4 * 1440 + 240, closes: 1 * 1440 + 240 }, requirements: "Reach Trailblazer I.", detail: "Open Thursday 04:00 through Monday 03:59 UTC+8 for co-op or AI play, with three replayable routes. Star and Support rewards reset weekly; confirm current-client changes.", source: officialLinks.versionOneOne },
    { name: "Egg Heist PvP Test", startsAt: "2026-10-29T00:00:00+08:00", endsAt: "2026-12-10T03:59:00+08:00", recurrence: { period: "daily", opens: 18 * 60, closes: 24 * 60 }, requirements: "Reach the published character and Egg Heist rank requirements; verify eligibility in the current mode screen.", detail: "Three teams compete for one Legendary Giga-Egg in a fair mode with adjusted Aniimo stats and no carried equipment or items. The official notice describes this as a test; confirm the daily opening window in the client.", source: officialLinks.octoberPartTwoLaunch, checked: "2026-10-30" },
    { name: "Egg Heist Team Mode: Chaos Mode", archived: true, startsAt: "2026-09-24T04:00:00+08:00", endsAt: null, requirements: "Reach Tier IV: Elite Egg Seeker and use a Chaos Ticket.", detail: "Higher Prismana Aniimo Egg and Prismatic Collectible drop rates are listed; strict escape conditions apply and team play is recommended.", source: officialLinks.versionOneOne },
    { name: "Glamour Star", startsAt: "2026-09-25T04:00:00+08:00", endsAt: "2026-10-02T03:59:00+08:00", requirements: "Reach Student II.", detail: "Submit a Floral Soiree-themed Aniimo entry for score-milestone rewards.", source: officialLinks.versionOneOne },
    { name: "Aniimo Discovery", startsAt: "2026-09-25T04:00:00+08:00", endsAt: "2026-10-09T03:59:00+08:00", requirements: "Reach Student II.", detail: "Free Search Attempts replenish periodically and do not stack; use Search Buffs as research progresses.", source: officialLinks.versionOneOne },
    { name: "Vein Abundance: Rosetower Woods", startsAt: "2026-09-28T04:00:00+08:00", endsAt: "2026-10-05T03:59:00+08:00", requirements: "Reach Student II.", detail: "Prismana Form Melloblum is listed for Rosetower Woods. This is event availability, not a permanent spawn route.", source: officialLinks.versionOneOne },
    { name: "Vein Abundance: Berylline Vale", startsAt: "2026-10-05T04:00:00+08:00", endsAt: "2026-10-12T03:59:00+08:00", requirements: "Reach Student II.", detail: "Prismana Form Waleetle is listed for Berylline Vale. This is event availability, not a permanent spawn route.", source: officialLinks.versionOneOne },
    { name: "Journey Chronicles", startsAt: "2026-10-01T04:00:00+08:00", endsAt: "2026-10-29T03:59:00+08:00", requirements: "Reach Student I.", detail: "Log in for the designated days during the event to claim travel gifts.", source: officialLinks.versionOneOne },
    { name: "Home Season: Harvest Gathering", archived: true, startsAt: "2026-10-20T04:00:00+08:00", endsAt: null, requirements: "Check the Home Season stage and current client eligibility.", detail: "Stage 3 opens at 20:00 UTC on Aniimo-Europe, 16:00 UTC-4 on Aniimo-Americas and 04:00 UTC+8 on Aniimo-Apac. Host or join a Harvest Gathering to earn rewards; confirm the current client for the closing time.", source: officialLinks.octoberWeeklyUpdate, checked: "2026-10-20" },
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

// December 2 settlement supersedes older season calendar placeholders.
for (const event of liveUpdate.events) {
  const seasonEnd = '2026-12-09T23:00:00Z';
  const heistEnd = '2026-12-09T22:30:00Z';
  const seasonEntries = ["Legendary Journey: Windchaser's Departure", "Holo-Battle Interlink"];
  if (seasonEntries.includes(event.name) || event.name === 'Egg Heist PvP Test') {
    const egg = event.name === 'Egg Heist PvP Test';
    event.endsAt = egg ? heistEnd : seasonEnd;
    event.serverWindows = Object.keys(serverOffsets).map(server => ({ server, startsAt: null, endsBefore: event.endsAt }));
    event.serverSchedule = egg ? 'Season 1 closes: Europe December 9 22:30 UTC+0 / Americas December 9 18:30 UTC−4 / APAC December 10 06:30 UTC+8. Check the client for daily availability before closing.' : 'Season 1 closes: Europe December 9 23:00 UTC+0 / Americas December 9 19:00 UTC−4 / APAC December 10 07:00 UTC+8. Check current activity windows before then.';
    event.source = rolloverSource;
    event.checked = '2026-12-03';
    if (egg) event.detail += ' The December 2 wrap-up closes this PvP test for map, rules and balance rework; no full-release date is given. This is separate from Spar.';
    else if (event.name === 'Holo-Battle Interlink') event.detail = 'The screen closes after Season 1 and reopens in Season 2. Unclaimed previous-period Interlink rewards are mailed. Sim rewards are different: claim them before the season ends.';
    else event.detail = 'Walking with Irisalis and Gift of Blessings participation and crafting close with Season 1. Vow of Reunion continues Irisalis Petals, crafting and unlocked-Rift progress in Season 2; see the season guide.';
  }
  if (event.name === 'Egg Heist Team Mode collectible bonus') {
    event.detail += ' The December 2 wrap-up temporarily closes Egg Heist at December 9 22:30 UTC, before this older bonus calendar ends. Do not plan runs after the mode cutoff.';
    event.serverWindows.forEach(window => { if (Date.parse(window.endsBefore) > Date.parse(heistEnd)) window.endsBefore = heistEnd; });
  }
}
liveUpdate.events.push({ name: 'Magical Wonder Night season settlement', source: rolloverSource, checked: '2026-12-03', endsAt: '2026-12-09T23:00:00Z', serverWindows: Object.keys(serverOffsets).map(server => ({server, startsAt:null, endsBefore:'2026-12-09T23:00:00Z'})), serverSchedule: 'Ends Europe December 9 23:00 UTC+0 / Americas December 9 19:00 UTC−4 / APAC December 10 07:00 UTC+8.', requirements: 'Check current Home season access and exchange stock.', detail: 'Redeem wanted seasonal furniture before closing. Owned furniture, crops and mutated crops remain. Sugar Crystals convert to items exchangeable for Mutated Crops next season; specified seeds and Weird Jelly Beans convert to Home Coin at an unpublished rate.' });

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

export function eventStatus(record, now = new Date(), server) {
  const event = eventForServer(record, server || "Apac");
  if (!Number.isFinite(now.getTime()) || event.personalWindow) return "Check in client";
  if (event.archived && !event.endsAt && now >= new Date("2026-12-10T07:00:00Z")) return "Check in client";
  let serverStates = eventServerStates(event, now);
  if (server) serverStates = serverStates.filter(item => item.server === (server === "Apac" ? "APAC" : server));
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
  if (event.checkInClient) return "Check in client";
  if (event.recurrence) {
    const local = new Date(now.getTime() + 8 * 60 * 60 * 1000);
    const minute = (event.recurrence.period === "daily" ? 0 : local.getUTCDay() * 1440) + local.getUTCHours() * 60 + local.getUTCMinutes();
    const { opens, closes } = event.recurrence;
    const open = opens > closes ? minute >= opens || minute < closes : minute >= opens && minute < closes;
    return open ? "Active" : event.recurrence.period === "daily" ? "Closed today" : "Closed this week";
  }
  return "Active";
}

export function eventSchedule(record, server = "Apac") {
  const event = eventForServer(record, server);
  const zone = server === "Europe" ? "Etc/UTC" : server === "Americas" ? "Etc/GMT+4" : "Asia/Shanghai";
  const label = server === "Europe" ? "UTC+0" : server === "Americas" ? "UTC-4" : "UTC+8";
  if (event.serverSchedule) return event.serverSchedule;
  if (event.startDate && !event.endDate) return `Starts ${event.startDate} — end date and reset hour not announced; exact opening hour and time zone not specified. Check your server's client.`;
  if (event.startDate) return `${event.startDate} to ${event.endDate} — dates only; exact closing hour and time zone not specified. Check your server's client.`;
  if (event.recurrence) return event.recurrence.period === "daily" ? "Daily 18:00 to 24:00 UTC+8 (historical season schedule)" : "Every Thursday 04:00 to Monday 03:59 UTC+8; check current-client changes.";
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

for (const page of freshnessPages) {
  if (page.slug === "official-news" || page.slug === "platform-changes") {
    page.checked = "2026-12-12"; page.updated = "2026-12-12";
    page.title = page.slug === "official-news" ? "Aniimo Official News: December Season 2 Update" : "Aniimo Platforms: December Controller and Device Changes";
    page.intro = page.slug === "official-news" ? liveUpdate.summary : "The December update confirms Steam macOS and Steam Deck compatibility, controller improvements and mobile package changes. Device-specific performance still requires testing.";
    page.points = page.slug === "official-news" ? currentPatch.highlights : [["Steam macOS and Deck", "The official update states native Steam macOS support and Steam Deck compatibility verification. No FPS preset or battery-life result is supplied."], ["Controller", "Updated quantity controls, Home navigation, radial shortcuts and Party management; DualSense adds motion-control flight."], ["Mobile", "Smaller package, faster download/verification/extraction and optimized rendering. Check the current device and storefront requirements."]];
    page.source = page.slug === "official-news" ? officialLinks.seasonTwoUpdate : officialLinks.seasonTwoKnownIssues;
    page.sourceType = "Official December Season 2 notice; reviewed December 12";
    page.links = [["Season 2 release notice", officialLinks.seasonTwoUpdate], ["Improvements and fixes", officialLinks.seasonTwoKnownIssues], ["December 10 known issues", officialLinks.seasonTwoLaunchIssues], ...(page.links || [])];
  }
  if (page.slug === "site-changelog") {
    page.checked = "2026-12-12"; page.updated = "2026-12-12";
    page.description = "Published Aniimo.games updates, including December Season 2 guides, regional event schedules and known issues, with earlier releases retained.";
    page.points.unshift(["December 12 — Season 2 release guides and regional calendar", "Updated Season 2 mechanics, Home facility locking, Aniipod Ultra and Quick Twine, Steam Deck/macOS support, public community questions and December 10 issue records. Events and Weekly Plan now support APAC, Europe and Americas. Preserved the remotely published 125-entry roster, page-specific revision history and complete prerendering."]);
  }
}
