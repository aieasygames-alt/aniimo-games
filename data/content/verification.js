import { regions as reviewedRegions } from "./regions.js";
import { gscObservationDate, sourceLastChecked } from "./site-meta.js";
import { officialLinks, releaseInfo } from "./sources.js";
import { seasonTwoReviewed } from "./season-two.js";
import { decemberEighteenOpenIssues } from "./december-eighteen-review.js";
import { decemberTwentySixOpenIssues } from "./december-twenty-six-review.js";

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

// Evidence labels describe the source claim, not a reproduction test or global live state.
// The December 18 entries are the newest dated open issues; older entries stay
// as historical records and are separated by their checked date in the UI.
export const liveIssueRegistry = [
  ...decemberTwentySixOpenIssues,
  ...decemberEighteenOpenIssues,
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

export const tierListSnapshots = [{
 id: "role-form-comparison", label: "Official-source role comparison", status: "Watchlist", updated: "2026-11-28",
 context: "Reviewed form-specific skills support selection by job; no current-client performance ranking was tested.",
 evidence: "Exact form, elements, role, listed habitat, trait and displayed skill conditions from linked official Wiki pages.",
 nextCheck: "A future strength ranking needs reproducible mode, build, loadout and encounter comparisons.",
}];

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
  ["/troubleshooting/aniimo-server-status/", "Server status", "aniimo servers", "Update online, maintenance, degraded, or outage state."],
  ["/aniimo/", "Aniimo database", "aniimo wiki", "Improve character snippets and verified fields."],
  ["/rewards/", "Rewards hub", "aniimo pre register rewards", "Keep claim status and official reward details current."],
  ["/compare/aniimo-ai/", "AI source check", "does aniimo use ai", "Keep developer and official-source wording current."],
  ["/topics/aniimo-discord/", "Official Discord", "aniimo discord", "Verify invite and announcement freshness."],
  ["/download/", "Download hub", "aniimo download", "Update platform availability and safe-download paths."],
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
  ["Whisperwake Isles", "Season 2 adds 69 Aniimo; four new areas are officially named", "Sunset Shoals, Tidehaze Isle, Icewind Coast and Frostbound Reaches are announced. Verify routes, encounter conditions and current-client availability before publishing individual location pages."],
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
  range: "GSC: December 11–17 (7 days, Web text search); Bing: December 12–17 (6 days). GSC coverage aggregate updated through December 14.",
  summary: "Read directly from Search Console and Bing Webmaster on December 19. In the 7-day GSC window Google recorded 1 click and 122 impressions; Bing's 6-day window recorded 24 clicks and 972 impressions. These windows and engines differ from the December 12 baseline (GSC 28 days, Bing 30 days) and must not be compared as equal totals. Egg Heist Season 2 collectible queries and the rewards page carry the strongest intent; Reddit guidance remains the clearest low-CTR target. Coverage grew from 583 to 663 not-indexed, led by newly discovered pages awaiting crawl, not by routing defects.",
  metrics: [
    ["GSC clicks / impressions (7 days)", "1 / 122"],
    ["GSC CTR / average position (7 days)", "0.82% / 26.5 (impression-weighted)"],
    ["Bing clicks / impressions (6 days)", "24 / 972"],
    ["Bing CTR (6 days)", "2.47%"],
    ["Bing devices", "Mobile 3.47% CTR (5/144); Desktop 2.29% (19/828)"],
    ["GSC coverage, updated December 14", "222 indexed; 663 not indexed (was 241/583 on December 12)"],
  ],
  actions: [
    ["Bing Egg Heist", "Season 2 collectible queries totaled 24 impressions and 10 clicks across 18 queries; the rewards page had 109 impressions and 10 clicks at 9.17% CTR. Link the new-map guide and AMA response from the rewards page and keep rank/reward answers first-screen."],
    ["Reddit low CTR", "Bing's aniimo reddit query had 91 impressions and zero clicks; the community page had 134 impressions and zero clicks. Put the official community destination and a fresh answer in the first screen."],
    ["High-impression zero-click pages", "System requirements (49/0) and server status (39/0) draw impressions without clicks. Lead with the direct answer plus source and checked date."],
    ["Google new regions", "tidehaze isle aniimo location took the window's only GSC click at position 10. Surface new Season 2 zones on the map hub while keeping coordinates verification-gated."],
    ["Google detail pages", "Bubbeep location queries ranked around 5 and the detail page held 11 impressions at position 7.09; Twine mechanics pages ranked near 1–3. Keep these answers and internal links intact."],
    ["Coverage growth", "Not-indexed rose 583 to 663 with discovered-not-indexed up 58 and 404s only up 3. This matches newly published pages awaiting crawl; do not add redirects or thin pages, and keep correct canonical and intentional noindex."],
    ["URL diagnostics closed", "All 96 redirects now resolve to the canonical non-www host and 125 of 141 historical 404s are fixed; the remaining 16 are intentional real 404s with no equivalent content. The homepage URL Inspection confirms the URL is indexed on Google. No new redirects or thin pages are needed."],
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
    ["aniimo season 2", "Keep Season 2 (Echoes of the Singing Sea) launch summary, 69 new Aniimo and mailbox claim deadlines above the fold."],
    ["aniimoseason2 code", "List reported December 2026 codes with explicit verification status and the Chasing the Clouds in-game redemption path."],
    ["aniimo tempestra", "Track Season 2 Legendary Tempestra, Legendary Aniipod crafting and Echoes of the Singing Sea journey rules."],
    ["aniimo frostwingel", "Cover Frostwingel Battle Pass availability and its Ice/Light Malangel evolution line once official Wiki entries publish."],
    ["aniimo sunset shoals", "Surface the four new Season 2 Whisperwake Isles zones (Sunset Shoals, Tidehaze Isle, Frostwind Coast, Chilling Gale Realm) on the map hub."],
    ["aniimo christmas home season", "Highlight Season 2 Christmas Home Season cooperative tree decorating, multiplayer social hubs and outdoor cooking."],
    ["legendary aniipod", "Document the December 10 Aniipod Ultra 7-point Innate Potential rework and Season 2 Legendary Aniipod rules."],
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
