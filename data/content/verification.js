import { regions as reviewedRegions } from "./regions.js";
import { gscObservationDate, sourceLastChecked } from "./site-meta.js";
import { officialLinks, releaseInfo } from "./sources.js";

export const verificationStatus = {
  Ready: "Template is ready for verified launch data.",
  Watchlist: "Waiting for official source or in-game confirmation.",
  Verified: "Confirmed by official source or direct in-game verification.",
};

const supportReviewDate = "2026-11-28";

export const launchStatusEntries = [
  {
    id: "server",
    label: "Server status",
    value: "Live server availability has not been independently tested",
    status: "Watchlist",
    source: officialLinks.novemberTwentySixUpdate,
    lastChecked: supportReviewDate,
    note: "Official notices were reviewed November 28. The November 26 scheduled window is historical; it does not establish current availability or maintenance completion.",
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
    value: "November fixes and platform-specific troubleshooting are tracked",
    status: "Watchlist",
    source: officialLinks.octoberPostLaunchIssues,
    lastChecked: supportReviewDate,
    note: "The October 29 page includes later dated fixes. November 12 and 26 patch claims are separated from unresolved symptoms; fixes have not been retested on every device.",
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
  state: "Live server availability has not been independently tested",
  status: "Watchlist",
  lastChecked: supportReviewDate,
  source: officialLinks.novemberTwentySixUpdate,
  sourceType: "Official news review on November 28; no live login test",
  summary: "The latest reviewed maintenance notice scheduled an update for November 26. That window has passed. A scheduled end time or the absence of a newer notice does not confirm that every server is online, and no live server probe is operated here.",
  platformScope: "The notice lists Europe, Americas and APAC schedules. Platform, account and local network failures require separate checks.",
  nextAction: "Open official news and the current in-game notice. Restart the updated client, then record the server, platform, error and time if login still fails.",
  incidentHistory: [
    {
      date: "2026-11-26",
      state: "Past scheduled window; completion not independently verified",
      scope: "Europe / Americas / APAC",
      detail: "Europe 06:00–11:00 UTC+0; Americas 02:00–07:00 UTC−4; APAC 14:00–19:00 UTC+8. These are the same 06:00–11:00 UTC window. The November 23 notice says duration may vary and to restart the client afterward.",
      source: officialLinks.novemberTwentySixUpdate,
    },
    {
      date: "2026-11-12",
      state: "Historical scheduled maintenance",
      scope: "Europe / Americas / APAC",
      detail: "Europe 06:00–11:00 UTC+0; Americas 02:00–07:00 UTC−4; APAC 14:00–19:00 UTC+8. This earlier notice is not a current outage alert.",
      source: officialLinks.novemberTwelveUpdate,
    },
  ],
};

// Evidence labels describe the source claim, not a reproduction test or global live state.
export const liveIssueRegistry = [
  {
    issue: "RV interface prolonged black screen; PS5 video freeze after returning to login",
    category: "Official fix record", evidence: "Fix listed · Nov 26", platforms: "RV: PS5 / Xbox; return-to-login video: PS5", status: "Verified",
    workaround: "Update and restart first. If it persists, record whether the black screen occurs in the RV or after returning to login; this notice does not cover every black-screen symptom.",
    source: officialLinks.novemberTwentySixUpdate, checked: supportReviewDate,
  },
  {
    issue: "Home batch-action, sorting/releasing and Dash frame drops",
    category: "Official fix record", evidence: "Fix listed · Nov 26", platforms: "PS5 / Xbox for Home batch actions; see the notice for each optimization", status: "Verified",
    workaround: "Retest the same menu or race in the updated client. Note the exact action and platform if performance remains poor.",
    source: officialLinks.novemberTwentySixUpdate, checked: supportReviewDate,
  },
  {
    issue: "Galaxy S25 Ultra stutter; restart during background download",
    category: "Official fix record", evidence: "Fix listed · Nov 26", platforms: "Galaxy S25 Ultra performance; Android background download", status: "Verified",
    workaround: "Install the official update and capture device model, OS, client build and whether the restart happens while downloading in the background.",
    source: officialLinks.novemberTwentySixUpdate, checked: supportReviewDate,
  },
  {
    issue: "PS5 invitation rejoin, login retry and occasional crash",
    category: "Official fix record", evidence: "Fix listed · Nov 12", platforms: "PS5", status: "Verified",
    workaround: "The notice lists separate fixes for rejoining after leaving a party, retrying login after verification timeout, and occasional crashes. A recurrence needs its own error and reproduction steps.",
    source: officialLinks.novemberTwelveUpdate, checked: supportReviewDate,
  },
  {
    issue: "Thundercloud movement and crowded Astra display",
    category: "Official fix record", evidence: "Fixes dated Nov 13 / Nov 12", platforms: "Aniimo Dash / crowded Astra scenes", status: "Verified",
    workaround: "The October 29 page contains later dated fix entries for these symptoms. Do not read its opening list as proof they remain active today.",
    source: officialLinks.octoberPostLaunchIssues, checked: supportReviewDate,
  },
  {
    issue: "Network request failed, parameter error or login queue",
    category: "Troubleshooting", evidence: "Cause unconfirmed", platforms: "PC, console and mobile", status: "Watchlist",
    workaround: "Check the current official notice and client version. If the Function Menu is accessible, record its network status. Save the exact error, server, platform and time; a single failed login does not establish a global outage.",
    source: officialLinks.novemberTwentySixUpdate, checked: supportReviewDate,
  },
  {
    issue: "Loading freeze or controller/input problem",
    category: "Troubleshooting", evidence: "Cause unconfirmed", platforms: "Separate PC, console and mobile reports", status: "Watchlist",
    workaround: "Record the stuck screen or percentage, controller model, connection type and client build. Keep Steam settings separate from PS5 invitations and mobile input; no universal controller workaround is established here.",
    source: officialLinks.novemberTwelveUpdate, checked: supportReviewDate,
  },
  {
    issue: "iOS storage warning or missing store/install button",
    category: "Troubleshooting", evidence: "Current requirement needs client check", platforms: "iOS; other storefronts depend on country and device", status: "Watchlist",
    workaround: "Check the official store and the current client storage message. November 12 improved iOS storage checks; the October temporary-space figure is historical and should not be treated as a universal current requirement.",
    source: officialLinks.novemberTwelveUpdate, checked: supportReviewDate,
  },
  {
    issue: "Missing reward, code claim or purchase delivery",
    category: "Troubleshooting", evidence: "Eligibility / delivery needs checking", platforms: "Account and campaign dependent", status: "Watchlist",
    workaround: "Check campaign dates, eligibility and mail expiry. Keep the receipt and contact official support for a purchase delivery failure; avoid repeated purchases. Do not share account credentials in a public report.",
    source: officialLinks.main, checked: supportReviewDate,
  },
  {
    issue: "Quest progress, Egg Heist objective or reward mismatch",
    category: "Troubleshooting", evidence: "Cause unconfirmed", platforms: "Record mode, difficulty, quest and server", status: "Watchlist",
    workaround: "Compare the relevant dated fix entry, then record the exact quest or objective state, match mode, time and client version. An Egg Heist Team Mode fix does not automatically apply to every PvP symptom.",
    source: officialLinks.octoberPostLaunchIssues, checked: supportReviewDate,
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
  lastChecked: "2026-11-27",
  note: "A missing individual Wiki route is a retrieval gap, not proof that a local Aniimo was removed. The five unresolved names are Witchin, Cheekie, Wavwal, Malangel and Malevsera. Numbers below are legacy site references, not current official IDs. Keep these records until a matching primary source confirms their identities.",
  numbers: ["legacy-022", "legacy-086", "legacy-087", "legacy-092", "legacy-093"],
  identities: ["Witchin", "Cheekie", "Wavwal", "Malangel", "Malevsera"],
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
  ...reviewedRegions.map((region) => [region.name, region.aniimo.join(", "), "Verify exact coordinates and current-client encounter conditions for the Wiki-listed habitats; do not infer variant requirements."]),
  ["Whisperwake Isles", "51 new Aniimo and new Prismana forms", "Verify the four new area names, unlock path, route screenshots, encounter conditions and current-client availability before publishing individual location pages."],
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
  range: "2026-10-17 to 2026-11-15; 30 daily rows from the attached 2026-11-18 export",
  summary: "The attached Webmaster export shows 290 clicks and 9,539 impressions across device and country rows, with a 3.04% device-weighted CTR. Server status and known issues remain the main demand hubs; Homeland, Reddit, codes, download, mobile loading and controller queries provide the next refresh opportunities.",
  metrics: [
    ["Clicks", "290"],
    ["Impressions", "9,539"],
    ["Device-weighted CTR", "3.04%"],
    ["Top recent day", "2026-11-11: 20 clicks / 357 impressions"],
    ["Desktop vs mobile", "Desktop 261/8,882 (2.94%); mobile 29/657 (4.41%)"],
    ["Largest country rows", "US 4,256 impressions; WW 2,766; FR 668"],
  ],
  actions: [
    ["Server and issues", "Server status and known-issues pages remain the two largest page hubs. Keep maintenance timing, current client checks, error routing and next actions above the fold."],
    ["Homeland", "The Homeland guide generated 446 impressions and 11 clicks at 2.47% CTR. Improve the first-screen layout answer, goal-based planning and links to the optimizer guidance."],
    ["Reddit", "The Reddit topic generated 202 impressions and 1 click, while the query `aniimo reddit` generated 161 impressions and 1 click. Make the official-answer path more prominent without treating Reddit as proof."],
    ["Codes and download", "Codes generated 123 impressions and no clicks; download generated 98 impressions and no clicks. Put official-store status, reward/code separation and a clear first action at the top."],
    ["Mobile audience", "Mobile generated 657 impressions and 29 clicks at 4.41% CTR versus desktop 2.94%. Prioritize mobile loading, storage, login, update and controller troubleshooting."],
    ["Map and Egg Heist", "Map generated 207 impressions and 4 clicks; Egg Heist guide generated 157 impressions and 3 clicks. Add direct answers and verification boundaries before expanding into thin subpages."],
    ["Data limitation", "The file is dated November 18, but the supplied daily export ends on November 15. Treat it as a historical snapshot and do not infer November 16–18 trend performance."],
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
