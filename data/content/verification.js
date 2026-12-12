import { gscObservationDate, sourceLastChecked } from "./site-meta.js";
import { officialLinks, releaseInfo } from "./sources.js";
import { seasonTwoReviewed } from "./season-two.js";

export const verificationStatus = {
  Ready: "Template is ready for verified launch data.",
  Watchlist: "Waiting for official source or in-game confirmation.",
  Verified: "Confirmed by official source or direct in-game verification.",
};

export const launchStatusEntries = [
  {
    id: "server",
    label: "Server status",
    value: "Check dated official notices; this page has no live server telemetry",
    status: "Verified",
    source: officialLinks.seasonTwoLaunchIssues,
    lastChecked: seasonTwoReviewed,
    note: "The reviewed December 10 notice reports scoped issues, not an Aniimo-wide outage. Check newer official notices before retrying login; this is not a live monitor.",
  },
  {
    id: "pc-console",
    label: "PC and console availability",
    value: "Live on Windows PC, Steam, Epic, PS5 and Xbox",
    status: "Verified",
    source: officialLinks.liveLaunch,
    lastChecked: sourceLastChecked,
    note: "Use the official platform listing for country-specific storefront availability.",
  },
  {
    id: "mobile",
    label: "Mobile availability",
    value: "Live on iOS and Android; check storefront by country and device",
    status: "Verified",
    source: officialLinks.website,
    lastChecked: sourceLastChecked,
    note: "Official news lists iOS and Android availability from September 23. Check App Store and Google Play by country and device before diagnosing a missing install button.",
  },
  {
    id: "codes",
    label: "Active redeem codes",
    value: "Official code list not yet published",
    status: "Watchlist",
    source: officialLinks.main,
    lastChecked: sourceLastChecked,
    note: "Community-reported code strings remain separately labeled until an official channel or direct in-game redemption test confirms them.",
  },
  {
    id: "known-issues",
    label: "Known post-update issues",
    value: "December 10 issues include a shop claim, quest tracker and platform-specific frame-rate reports",
    status: "Watchlist",
    source: officialLinks.seasonTwoLaunchIssues,
    lastChecked: seasonTwoReviewed,
    note: "The December 10 notice lists the Prawn Punch Hat claim issue, rare stuck or missing quest tracker, and low frame rates from high-wind area effects on Android and PC. Check later notices before treating an item as still active.",
  },
  {
    id: "discord",
    label: "Official community updates",
    value: "Verify Discord announcements against official Aniimo channels",
    status: "Watchlist",
    source: officialLinks.main,
    lastChecked: sourceLastChecked,
    note: "Community discussion can identify questions but does not confirm codes, downtime, or release changes.",
  },
];

export const liveSupportStatus = {
  state: "No outage announced in the reviewed December 10 issue notice",
  status: "Verified",
  lastChecked: seasonTwoReviewed,
  source: officialLinks.seasonTwoLaunchIssues,
  sourceType: "Dated official issue notice; not a live service monitor",
  summary: "Aniimo.games does not receive live server telemetry. Check official notices for scheduled maintenance or a confirmed incident, then compare the current client and platform. The December 10 issue notice includes several scoped issues but does not report an Aniimo-wide outage.",
  platformScope: "The December 10 official issue notice lists Android/PC wind-effect frame-rate problems in two high-wind areas and rare PC stutter. Other platforms can still have account, region or client-specific problems.",
  nextAction: "Check the official incident and issue notices, current client build and matching platform store. Treat community reports as signals until an official notice or reproducible evidence confirms a wider incident.",
  incidentHistory: [
    {
      date: "2026-12-10",
      state: "Season 2 scheduled maintenance",
      scope: "APAC scheduled window; historical after December 10",
      detail: "The Season 2 notice listed APAC maintenance from 07:00 to 15:00 UTC+8 and advised restarting the client after maintenance. This historical notice is not evidence of a current outage.",
      source: officialLinks.seasonTwoUpdate,
    },
  ],
};

export const liveIssueRegistry = [
  {
    issue: "December 10 Season 2 update and feature changes",
    category: "Version",
    platforms: "All platforms; check the current client after maintenance",
    status: "Verified",
    workaround: "Restart the client after maintenance. Review the new Egg Heist season, lower-tide Sanctum routes, RV levels 23–25, new gear cores, three chip categories and Season 2 story prerequisites.",
    source: officialLinks.seasonTwoUpdate,
    checked: seasonTwoReviewed,
  },
  {
    issue: "Prawn Punch Hat may not unlock after Curio Corner Shop purchase",
    category: "Reward claim",
    platforms: "Check the current platform; official notice does not narrow the affected platform",
    status: "Watchlist",
    workaround: "Do not purchase repeatedly. The official notice says the accessory will be sent later to affected Pathfinders. Record account, server and purchase result if it remains missing.",
    source: officialLinks.seasonTwoLaunchIssues,
    checked: seasonTwoReviewed,
  },
  {
    issue: "Quest tracker may get stuck or disappear",
    category: "Quest UI",
    platforms: "All platforms; official notice describes a rare main-screen issue",
    status: "Watchlist",
    workaround: "Record quest name, platform, client build and a screenshot. Check the next official notice for status; the current notice gives no universal workaround.",
    source: officialLinks.seasonTwoLaunchIssues,
    checked: seasonTwoReviewed,
  },
  {
    issue: "Ground-level wind effects may lower frame rate in high-wind areas",
    category: "Performance",
    platforms: "Android and PC in Icewind Coast and Frostbound Reaches",
    status: "Watchlist",
    workaround: "The official notice scopes this to wind effects in the named areas. Record the device, graphics settings, area and client build before reporting it; this symptom alone does not confirm a server outage.",
    source: officialLinks.seasonTwoLaunchIssues,
    checked: seasonTwoReviewed,
  },
  {
    issue: "Rare PC stutter",
    category: "Performance",
    platforms: "PC",
    status: "Watchlist",
    workaround: "The official notice suggests restarting the client. Check a later notice before treating this as still unresolved.",
    source: officialLinks.seasonTwoLaunchIssues,
    checked: seasonTwoReviewed,
  },
  {
    issue: "November patch and post-update fixes",
    category: "Version",
    platforms: "All platforms; exact client build should be checked in-game",
    status: "Watchlist",
    workaround: "Confirm the installed build and compare the official November fix notices before treating an older issue as unresolved.",
    source: officialLinks.octoberPostLaunchIssues,
    checked: sourceLastChecked,
  },
  {
    issue: "Network request failed or parameter error",
    category: "Login and network",
    platforms: "PC, console and mobile",
    status: "Watchlist",
    workaround: "Record the exact error, platform, region, server, client build and time; check server status before reinstalling or changing accounts.",
    source: officialLinks.main,
    checked: sourceLastChecked,
  },
  {
    issue: "Loading screen or area fails after the season update",
    category: "Loading",
    platforms: "All platforms; mobile and PC reports need separate checks",
    status: "Watchlist",
    workaround: "Restart the updated client, capture the stuck percentage or area, and record whether the issue reproduces after changing server or character.",
    source: officialLinks.octoberPostLaunchIssues,
    checked: sourceLastChecked,
  },
  {
    issue: "Egg Heist PvP, Giga-Egg or extraction problem",
    category: "Egg Heist",
    platforms: "Operation: Egg Heist and its PvP modes",
    status: "Watchlist",
    workaround: "Record mode, difficulty, team state, objective state and exact failure. Do not assume a Chaos Mode fix applies to PvP.",
    source: officialLinks.octoberPostLaunchIssues,
    checked: sourceLastChecked,
  },
  {
    issue: "Controller, PS5 invitation or input problem",
    category: "Controls",
    platforms: "Steam, Epic, PS5, Xbox and mobile controllers",
    status: "Watchlist",
    workaround: "Record platform, controller model, connection type, prompt mismatch and client build; keep Steam Input steps separate from console and mobile paths.",
    source: officialLinks.octoberPostLaunchIssues,
    checked: sourceLastChecked,
  },
  {
    issue: "Login queue or slower loading",
    platforms: "All platforms during high traffic",
    status: "Watchlist",
    workaround: "Wait briefly, confirm the current client version and check server status before retrying repeated sign-ins.",
    source: officialLinks.liveLaunch,
    checked: sourceLastChecked,
  },
  {
    issue: "Server not ready or sign-in failure",
    platforms: "Platform, account, or region dependent",
    status: "Watchlist",
    workaround: "Check for a confirmed outage first. Then verify account, storefront region, connection, and current game update before reinstalling.",
    source: officialLinks.main,
    checked: sourceLastChecked,
  },
  {
    issue: "Code or reward claim does not appear",
    category: "Rewards and codes",
    platforms: "All platforms; account and campaign eligibility can differ",
    status: "Watchlist",
    workaround: "Verify the official source, exact code case, expiry, region and account eligibility; then restart the current client and check in-game mail.",
    source: officialLinks.main,
    checked: sourceLastChecked,
  },
  {
    issue: "Download, update or store page is unavailable",
    category: "Download and store",
    platforms: "PC, console and mobile storefronts",
    status: "Watchlist",
    workaround: "Check the matching official storefront, country, account region, free storage and client version. Do not use APK mirrors or modified installers.",
    source: officialLinks.main,
    checked: sourceLastChecked,
  },
  {
    issue: "Android Stars and the Knight Journey freeze",
    platforms: "Android devices",
    status: "Watchlist",
    workaround: "Try Performance Mode, disable Shadows, or use the upper-right skip button as described in the official notice.",
    source: officialLinks.octoberKnownIssues,
    checked: sourceLastChecked,
  },
  {
    issue: "Mobile reward claim after PC login",
    platforms: "Mobile after switching from PC",
    status: "Watchlist",
    workaround: "Log in again and confirm the current client before reporting the reward as missing.",
    source: officialLinks.octoberKnownIssues,
    checked: sourceLastChecked,
  },
  {
    issue: "Irisalis Ultimate damage or clone failure",
    platforms: "Rare cases under poor network conditions",
    status: "Watchlist",
    workaround: "Confirm the client is current and record network conditions, platform and the affected skill before reporting it.",
    source: officialLinks.octoberKnownIssues,
    checked: sourceLastChecked,
  },
  {
    issue: "Alpha capture status error",
    platforms: "All platforms; rare capture cases",
    status: "Watchlist",
    workaround: "Retry only after confirming the current client; record the Alpha, platform, server and exact error message.",
    source: officialLinks.octoberKnownIssues,
    checked: sourceLastChecked,
  },
  {
    issue: "Forest of Butterfly Dreams event page display issue",
    platforms: "Indoor locations such as ChillBeanz",
    status: "Watchlist",
    workaround: "Leave the current area and reopen the event page as described in the official notice.",
    source: officialLinks.octoberKnownIssues,
    checked: sourceLastChecked,
  },
  {
    issue: "Monthly Pass or Companion Handbook gifting failure",
    platforms: "Some mobile accounts",
    status: "Watchlist",
    workaround: "Avoid repeated purchases; record the account, character, platform and purchase result for official support.",
    source: officialLinks.octoberKnownIssues,
    checked: sourceLastChecked,
  },
  {
    issue: "Store page or install button missing",
    platforms: "Steam, Epic, PlayStation, Xbox, App Store, Google Play",
    status: "Watchlist",
    workaround: "Open the official store for the same country and account. Confirm device support and regional availability; do not use mirrors or unofficial installers.",
    source: officialLinks.website,
    checked: sourceLastChecked,
  },
  {
    issue: "Code or reward claim does not complete",
    platforms: "Platform and campaign dependent",
    status: "Watchlist",
    workaround: "Confirm that the code or reward is official, current, and eligible for the account, platform, and region before retrying.",
    source: officialLinks.main,
    checked: sourceLastChecked,
  },
];

export const tierListSnapshots = [
  {
    id: "pre-launch-watchlist",
    label: "Live-data watchlist",
    status: "Watchlist",
    updated: gscObservationDate,
    context: "No complete balance, ability values, team synergy or progression data has been verified here yet.",
    evidence: "Official Aniimo names, public roles, elements, stages, descriptions, and release materials.",
    nextCheck: "Replace this snapshot with dated PVE, PVP, support and early-game notes after direct current-client testing.",
  },
];

export const searchIntentStatus = {
  "aniimo-discord": { statusId: "discord", action: "Verify invite from the official website before publishing it as official." },
  "aniimo-demo": { statusId: "pc-console", action: "Keep demo, playtest, beta history, and full launch availability separate." },
  "aniimo-official-website": { statusId: "discord", action: "Use this page as a safe navigation hub for official site, Wiki, and storefront links." },
  "aniimo-reddit": { statusId: "discord", action: "Treat community posts as research signals and link back to verified sources." },
  "aniimo-logo": { statusId: "discord", action: "Keep image source and usage notes tied to official brand materials." },
};

export const wikiProbeGaps = {
  status: "Watchlist",
  lastChecked: sourceLastChecked,
  note: "A missing individual Wiki route is a retrieval gap, not proof that a local Aniimo was removed. Keep the local name-only record until a stable official source or correction confirms a change.",
  numbers: ["083", "084", "085", "086", "087", "088", "089", "090", "091", "092", "093"],
};

export const launchPriorityPages = [
  ["/aniimo-tier-list/", "Tier list", "aniimo tier list", "Refresh with dated PVE/PVP evidence after live testing."],
  ["/rewards/junior-wayfarer/", "Junior Wayfarer rewards", "aniimo junior wayfarer", "Verify eligibility and delivery after launch."],
  ["/troubleshooting/aniimo-server-status/", "Server status", "aniimo servers", "Update online, maintenance, degraded, or outage state."],
  ["/aniimo/", "Aniimo database", "aniimo wiki", "Improve character snippets and verified fields."],
  ["/rewards/", "Rewards hub", "aniimo pre register rewards", "Keep claim status and official reward details current."],
  ["/compare/aniimo-ai/", "AI source check", "does aniimo use ai", "Keep developer and official-source wording current."],
  ["/topics/aniimo-discord/", "Official Discord", "aniimo discord", "Verify invite and announcement freshness."],
  ["/download/", "Download hub", "aniimo download", "Update platform availability and safe-download paths."],
  ["/rewards/milestones/", "Milestone rewards", "aniimo milestone rewards", "Confirm reward delivery and campaign status."],
];

export const verificationTemplates = {
  spawnPoint: {
    requiredFields: ["aniimo", "region", "route", "condition", "verifiedAt", "source"],
    optionalFields: ["coordinates", "weather", "timeOfDay", "screenshot", "notes"],
  },
  redeemCode: {
    requiredFields: ["code", "reward", "status", "verifiedAt", "source"],
    optionalFields: ["expiresAt", "platforms", "regions", "redemptionSteps", "lastTestedAt"],
  },
  platformUnlock: {
    requiredFields: ["platform", "releaseDate", "status", "source"],
    optionalFields: ["unlockTime", "timezone", "regions", "storefrontNote"],
  },
  gscObservation: {
    requiredFields: ["date", "page", "observation", "action"],
    optionalFields: ["query", "clicks", "impressions", "position", "indexStatus"],
  },
  launchExperience: {
    requiredFields: ["topic", "platform", "verifiedAt", "source", "status"],
    optionalFields: ["region", "accountType", "reproductionSteps", "screenshot", "notes"],
  },
};

export const spawnVerificationQueue = [
  ["Mistwoods", "Emberpup, Flameruff, Hummin, Tuckin", "Add route screenshots, weather notes and time-of-day checks after launch."],
  ["Echoback Landing", "Chirpi, Tromber, Cornet, Shelly, Reefish", "Verify beach routes, sound cues and Twine traversal notes."],
  ["Sea of Flowers", "Iris, Irisal, Leafy, Flutternym, Bubbeep", "Verify collection paths, perfume village routes and environmental encounter notes."],
  ["Blitzwood", "Bolty, Blazen, Sparki, Eko, Eklue", "Verify electric phenomena, weather timing and charged route behavior."],
  ["Nimbus Fields", "Glacy, Fentuft, Cubbo, Grizbo", "Verify open-field traversal, cold routes and sky-adjacent travel notes."],
  ["Forest of Falling Stars", "Celestis, Stellarys, Susuta, Popota", "Verify story route timing, rare encounter cues and special discoveries."],
  ["Whisperwake Isles", "Season 2 adds 69 Aniimo; four new areas are officially named", "Sunset Shoals, Tidehaze Isle, Icewind Coast and Frostbound Reaches are announced. Verify exact routes, encounter conditions and current-client availability before publishing individual location pages."],
].map(([region, aniimo, task]) => ({
  region,
  aniimo,
  task,
  status: "Watchlist",
  source: officialLinks.main,
}));

export const codeVerificationTemplate = {
  currentStatus: "No public redeem code confirmed",
  status: "Watchlist",
  source: officialLinks.main,
  fieldsToCapture: verificationTemplates.redeemCode.requiredFields.concat(verificationTemplates.redeemCode.optionalFields),
};

export const platformUnlockQueue = [
  ["Steam", releaseInfo.pcConsole, officialLinks.steam, "Live", "Verified"],
  ["Epic Games Store", releaseInfo.pcConsole, officialLinks.epic, "Live", "Verified"],
  ["Xbox", releaseInfo.pcConsole, officialLinks.xbox, "Live", "Verified"],
  ["PlayStation 5", releaseInfo.pcConsole, officialLinks.playstation, "Live", "Verified"],
  ["App Store", releaseInfo.mobile, officialLinks.appStore, "Live; check by country and device", "Verified"],
  ["Google Play", releaseInfo.mobile, officialLinks.googlePlay, "Live; check by country and device", "Verified"],
].map(([platform, releaseDate, source, unlockTime, status]) => ({
  platform,
  releaseDate,
  unlockTime,
  timezone: "Watchlist",
  status,
  source,
}));

export const platformStatusByName = Object.fromEntries(platformUnlockQueue.map((item) => [item.platform, item]));

export const gscObservationTemplate = {
  firstReviewWindow: "Review after Google Search Console starts showing impressions for submitted sitemap pages.",
  status: "Watchlist",
  fieldsToCapture: verificationTemplates.gscObservation.requiredFields.concat(verificationTemplates.gscObservation.optionalFields),
};

export const gscLatestObservations = {
  date: gscObservationDate,
  range: "GSC: 2026-11-13 to 2026-12-10 (28 days); Bing: selected 30-day report 2026-11-12 to 2026-12-11, daily rows available through December 10",
  summary: "Read directly from Search Console and Bing Webmaster on December 12. Google recorded 16 clicks and 1,658 impressions, while Bing's selected 30-day report recorded 96 clicks and about 4.6K impressions. Different periods and dimensions must not be combined. Server status, known issues and Egg Heist rewards remain useful Bing entry pages; Google homepage visibility and excluded URLs need separate review.",
  metrics: [
    ["GSC clicks / impressions", "16 / 1,658"],
    ["GSC CTR / average position", "1.0% (UI rounding) / 54.3"],
    ["Bing 30-day report clicks / impressions", "96 / about 4.6K"],
    ["Bing 30-day report CTR", "2.1%"],
    ["Bing selected 7 days, December 5–11", "34 clicks / about 1.2K impressions / 2.72% CTR; daily rows through December 10"],
    ["GSC index report updated December 7", "241 indexed; 583 not indexed"],
  ],
  actions: [
    ["Google homepage", "1,077 impressions, 3 clicks and average position 66.2. Review canonical, fetched HTML, internal discovery and query intent; do not assume changing the title alone resolves visibility."],
    ["Google detail pages", "Bubbeep had 57 impressions at position 3.3; Coraliz had 41 at 1.7. Keep useful creature location answers and strengthen relevant internal links."],
    ["Bing support", "The server-status page had 789 impressions and 36 clicks; known issues had 361 and 12. Maintain dated official incident boundaries and current next steps."],
    ["Bing low CTR", "Reddit guidance had 385 impressions and one click; the map had 100 and two. Put the community destination or map coverage answer before editorial process text."],
    ["Bing Egg Heist", "Rewards had 87 impressions and 8 clicks (9.20% CTR). Explain Season 2 rank rewards, unclaimed mail and Promotion Gift Box exceptions."],
    ["Excluded URLs", "138 404s, 71 crawled-not-indexed and 7 discovered-not-indexed need URL-level review. Correct canonical alternatives, noindex and redirect records may be intentional; do not treat all exclusions as defects."],
    ["Bing recommendations", "The UI reports 26 pages with short descriptions and an IndexNow batch-mode recommendation. Review individual URLs and submit material changes rather than the entire sitemap repeatedly."],
  ],
  queryWatchlist: [
    ["aniimo server status", "Keep server status, maintenance timing and issue routing above the fold."],
    ["aniimo maintenance", "Show region-specific maintenance times and distinguish scheduled downtime from local errors."],
    ["aniimo network request failed", "Add the exact-error report checklist without claiming a universal fix."],
    ["aniimo parameter error", "Add a source-labeled login/error troubleshooting path."],
    ["somniwing aniimo", "Rewrite the Somniwing first-screen answer around acquisition verification and avoid a false wild-route implication."],
    ["aniimo infergon", "Add a direct acquisition/location answer only after official or live-client verification."],
    ["aniimo report bug", "Expose the local copyable bug-report template on the known-issues page."],
    ["aniimo controller support", "Keep device-specific controller paths and current post-update fixes visible."],
    ["aniimo junior wayfarer", "Keep eligibility, delivery status and official reward links current."],
    ["blitzwood aniimo", "Strengthen Blitzwood and linked Electric Aniimo routes without publishing unverified coordinates."],
    ["aniimo mistwoods", "Strengthen Mistwoods links and source-labeled encounter notes."],
    ["aniimo eko location", "Improve Eko's location answer while retaining the coordinate verification boundary."],
    ["aniimo server down", "Keep server-status and known-issues guidance source-dated."],
    ["aniimo reroll guide", "Link the beginner hub to the verification-labeled reroll guide."],
    ["aniimo geschenkcode", "Maintain a German code safety path and separate codes from campaign rewards."],
    ["aniimo wiki", "Keep the database entry point explicit about the full public list, numbers, roles and source status."],
    ["aniimo pre register rewards", "Keep claim eligibility, reward status, official source and delivery guidance current."],
    ["aniimo milestone rewards", "Keep milestone thresholds, delivery state, and official campaign source current."],
    ["aniimo tier list", "Publish dated, mode-specific rankings only after live ability and balance evidence is recorded."],
    ["aniimo servers", "Update server state and incident guidance immediately after official or reproducible evidence appears."],
    ["aniimo demo", "Clarify demo, playtest, beta history, and live availability without implying an unannounced test."],
    ["aniimo discord", "Place the official community path and freshness context above discussion links."],
    ["aniimo logo png", "Keep official logo source and usage guidance clear on the media page."],
    ["aniimo celestis", "Refresh the character detail page when forms, abilities, locations, or evolution evidence is confirmed."],
    ["does aniimo use ai", "Keep trust claims limited to named official sources and current publisher information."],
    ["aniimo download", "Route installation intent to official stores, platform availability, and safe-download guidance."],
    ["pre registro aniimo", "Keep the Portuguese pre-registration page focused on reward eligibility, account matching and launch delivery."],
    ["aniimo reddit", "Use Reddit as a research signal and improve the community page's first-screen answer and source boundary."],
    ["aniimo homeland layout", "Put a goal-based layout answer and a clear test checklist above decorative suggestions."],
    ["aniimo homeland guide", "Improve the Homeland guide title, first-screen answer and internal links to RV, crops, facilities and optimizer sections."],
    ["aniimo codes", "Make the no-active-code status and official-source check visible before the reward list."],
    ["aniimo download", "Route installation intent directly to the device selector and official storefront cards."],
    ["aniimo characters", "Make the database's count, filters, status labels and current source boundary explicit."],
    ["aniimo map", "Put region selection and the unverified-coordinate boundary in the first screen."],
    ["aniimo network request failed", "Connect the exact error to the server, login, platform and timestamp report flow."],
    ["aniimo loading after update", "Add a mobile/PC split for update-resource, loading-screen and storage symptoms."],
    ["aniimo controller support", "Keep the device matrix and current post-update controller path prominent."],
  ],
};

export const launchEvidenceQueues = {
  codes: {
    title: "Redeem Code Evidence Queue",
    rows: [
      ["Code string", "Exact uppercase/lowercase string as shown in official source or in-game UI.", "Watchlist"],
      ["Reward and quantity", "Item name, currency amount, Aniipod tier, outfit, frame or creature reward.", "Watchlist"],
      ["Expiration and region", "End date, timezone, platform or country restrictions when visible.", "Watchlist"],
      ["Last tested", "Timestamp, platform and result from a direct redemption attempt after launch.", "Watchlist"],
    ],
  },
  launchExperience: {
    title: "Launch Experience Evidence Queue",
    rows: [
      ["Mobile store availability", "App Store and Google Play install or pre-registration state, region, device, timestamp and official listing URL.", "Watchlist"],
      ["Account and cross-platform flow", "Official account guidance plus direct sign-in or account-link verification by platform.", "Watchlist"],
      ["Co-op and PVP rules", "In-game mode screen, official rules or reproducible session evidence; separate Egg Heist wording from unverified open-world claims.", "Watchlist"],
      ["Economy and monetization", "Official purchase screens, published terms or repeatable live-game evidence; distinguish optional purchases from progression requirements.", "Watchlist"],
      ["Localization and known issues", "Reproducible language, login, loading or display issue with platform, region, timestamp and official response when available.", "Watchlist"],
    ],
  },
  download: {
    title: "Download Evidence Queue",
    rows: [
      ["Store availability", "Visible install, wishlist, pre-order or pre-register state on each official storefront.", "Watchlist"],
      ["Publisher identity", "Developer and publisher text visible on the store page before linking users onward.", "Watchlist"],
      ["File and device notes", "Client size, device requirements, region limits and account requirements after launch.", "Watchlist"],
      ["Mirror risk", "Any unsafe APK, torrent or fake client claim should route to safety pages, not downloads.", "Watchlist"],
    ],
  },
  gameplay: {
    title: "Gameplay Evidence Queue",
    rows: [
      ["Core loop", "Screenshots or footage for catching, Aniipods, Twine, exploration and Homeland.", "Watchlist"],
      ["Mode rules", "Egg Heist team size, scoring, rewards, matchmaking and Lost Isles access.", "Watchlist"],
      ["Performance notes", "Platform, device, graphics setting, frame pacing and connection quality.", "Watchlist"],
      ["Review boundary", "Do not publish verdicts until live playtime, platform and test date are recorded.", "Watchlist"],
    ],
  },
  events: {
    title: "Event And Reveal Evidence Queue",
    rows: [
      ["Event source", "Official Aniimo post, platform channel, event page or verified video upload.", "Watchlist"],
      ["Material shown", "Trailer, playable demo, interview, booth footage, platform news or release update.", "Watchlist"],
      ["Pages to refresh", "Trailers, gameplay, demo status, media gallery, news tracker and source archive.", "Watchlist"],
      ["Claim boundary", "Show-floor comments should remain research leads until official material supports them.", "Watchlist"],
    ],
  },
  variants: {
    title: "Variant And Item Evidence Queue",
    rows: [
      ["Rare forms", "Name, appearance, screenshot, odds or trigger before confirming shiny-style variants.", "Watchlist"],
      ["Carried items", "Item name, source, affected Aniimo, restrictions, reward table and screenshot.", "Watchlist"],
      ["Aniilog term", "Menu location, official wording, progression use and related reward or collection impact.", "Watchlist"],
      ["Database updates", "Verified details should update database pages, glossary, map notes and launch verification.", "Watchlist"],
    ],
  },
};
