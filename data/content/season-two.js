import { officialLinks } from "./sources.js";

// Source reviews apply only to these records, not older Wiki taxonomy or routes.
export const seasonTwoReviewed = "2026-12-12";
const note = (title, source, points) => ({ title, source, points, checked: seasonTwoReviewed });

export const seasonTwoOverview = note("Season 2: Echoes of the Singing Sea, Part I", officialLinks.seasonTwoUpdate, [
  ["December 10 update", "Four new Whisperwake Isles areas and 69 new Aniimo arrive with three main-story chapters and two Elite Training chapters. Complete the prerequisite story quests to unlock the new content."],
  ["Start here", "Check your current client, choose one story or collection goal, then review the new Egg Heist rules, Home season or event schedule. Starfrost Wishes and Tempestra begin December 18; they are not launch-day events."],
  ["Compensation", "The official notice lists Glimmer ×500 for Pathfinders registered before the Season 3 update. Check the same account and server's mailbox; this is not a redeem-code string."],
]);
export const seasonTwoEggHeist = note("Season 2 Egg Heist: ranks, tides and rewards", officialLinks.seasonTwoUpdate, [
  ["Rank transition", "Your final Season 1 rank determines your Season 2 starting rank. Regular rank rewards reset; Promotion Gift Boxes can only be claimed the first time you reach their rank. Eligible unclaimed Season 1 rank rewards are sent by in-game mail."],
  ["Crystal Mine Cavern", "The Sanctum starts flooded. Offering Tidal Pearls at altars or defeating specific guards speeds up the receding tide. Terrain and passageways change as the water drops: reassess the extraction path before collecting newly exposed treasures."],
  ["Guards", "Umbral Turbo summons Nimbi below 50% HP. Umbral Malevsera burns its own HP near a Pathfinder and cannot be damaged by your attacks; other guards and traps can defeat it. Keep it on-screen to stop it moving."],
  ["Talents and challenges", "The new Ability Tree needs Season 2 upgrade materials. Season Challenges reset with new Elemental Challenges and Elite Showdowns. Co-op Challenges are described as a future update, not as already available."],
  ["Equipment and chips", "Only newly obtained Season 2 gear gets a random core attribute for a playstyle such as DPS, BREAK or Heal. Existing gear remains usable. Chips now fall into Skill, DPS and Survival categories, with Season 1 chips compatible with both gear seasons."],
  ["Shop and eggs", "The shop switches to Low-Level Damage Chips and Basic Capacity Expansion Chips. You can sell Ruins Aniimo Eggs from the inventory for the same Prismana Shell Shards as hatching them. Exact drop odds, optimal builds and income per run still need testing."],
]);
export const seasonTwoGrowth = note("Before spending Season 2 growth materials", officialLinks.seasonTwoUpdate, [
  ["Prismana Mark", "Each upgrade costs 4 Marks and adds 1 point to the starting Innate Potential of each recommended attribute, up to 9. Capafruit bonuses do not count toward that cap. Marks come from Aniilog or repeated Prismana catches."],
  ["At the cap", "If one recommended attribute is capped, its point goes to the attribute with the lowest Innate Potential. If both recommended attributes are capped, Prismana Marks cannot be used."],
  ["Build around a role", "Check your gear's core attribute, current Aniimo role and new Talent material costs before spending. Compare the same level, skills, target and buffs when testing DPS, BREAK or healing; an equipment category is not proof of a best build."],
]);
export const seasonTwoCatching = note("Aniipod Ultra: updated catch guarantee", officialLinks.seasonTwoKnownIssues, [
  ["Updated guarantee", "The December 10 update guarantees a successful catch with at least 7 points of Innate Potential in the captured Aniimo's recommended attributes. The earlier description guaranteed at least Elite Potential."],
  ["Perfect Potential", "The notice also increases the affected Aniimo's chance of Perfect Potential through catching or hatching. It does not give a percentage or guarantee a Perfect catch from every Aniipod Ultra."],
  ["Quick Twine", "Quick Twine puts assisting Aniimo in a separate temporary Party. It clears when teleporting to another scene, changing Parties or stopping Twine. Check the field Party before entering a mode."],
]);
export const seasonTwoHome = note("A lower-maintenance Season 2 Homeland", officialLinks.seasonTwoUpdate, [
  ["Choose a useful output", "Start with one item you need for progression or an order. Check its current Formula, ingredient supply and facility before assigning workers. Avoid adding production chains you cannot keep supplied; this is an editorial planning method, not a tested maximum-profit recipe."],
  ["Keep a worker at its facility", "Season 2 lets you lock an Aniimo to a specific facility so it keeps working there. Set up the jobs you need first, check storage and input supplies, then use spare capacity for optional goals."],
  ["New progression", "RV levels 23–25 add Formulas and orders. Processed-goods requirements and rewards change for some daily orders. Agave Syrup now uses Natural Mineral Spring instead of Plain Fresh Water; check existing production plans against the new Formula."],
  ["Build and share", "Home Load doubles. Separate Building Materials, Furniture and All modes make selection easier, and doors/windows create wall openings. New Home Plot Layouts can be shared using a Plot Code; verify the layout's requirements before spending."],
  ["Starfrost Ode", "The Home season requires RV Lv. 10 and Act Seven: Festivals of Astra. It includes Frostpine and Baby Ginger, themed furniture, a vehicle and three phases. Use Events for the server-specific end time; Starfrost Wishes has a separate December 18 start."],
]);
export const seasonTwoHomeBuffs = note("Check the buffs you already have", officialLinks.seasonTwoKnownIssues, [
  ["Park Details", "The updated Park buff display lets you select Details to see buffs already received. Inspect this before crafting again; a decoration or shared layout does not by itself establish a bonus."],
  ["Low upkeep checklist", "Check active facilities, input stocks, storage, feeding and the next RV objective during a visit. Record actual feeding intervals, recipes and production rates in your current client before relying on an optimizer's predicted output."],
]);
export const seasonTwoMap = note("Four new areas in the Whisperwake Isles", officialLinks.seasonTwoUpdate, [
  ["New destinations", "Sunset Shoals, Tidehaze Isle, Icewind Coast and Frostbound Reaches open in Part I. Complete prerequisite story quests to unlock the continuing Whisperwake Isles story."],
  ["Regional Prismana", "Prismana Eklue, Squashel, Streap and Wavwal appear in their respective Whisperwake areas. The announcement does not assign every form an exact coordinate; confirm the habitat and conditions in the current client."],
  ["Seasonal appearances", "Scrubbit, Jartillary, Stashix and Stromp have separate Vein Abundance windows. Read the Events page for dates and designated areas. Temporary event locations are not permanent spawn claims."],
  ["Map coverage", "The six existing detailed region guides cover earlier areas. The new areas are listed here at announcement level until route evidence is available; community map markers still need live-client checks."],
]);
export const seasonTwoPlatforms = note("December 10 platform and controller changes", officialLinks.seasonTwoKnownIssues, [
  ["Steam macOS and Steam Deck", "The official update says the Steam version runs natively on macOS and has passed Steam Deck compatibility verification. Check the current Steam listing for device requirements and per-device settings; this does not guarantee a frame rate."],
  ["Controller improvements", "The update improves precise item quantities, Home interaction priorities and navigation, button layout responsiveness, radial shortcuts and Party management. Steam Input troubleshooting remains specific to Steam PC."],
  ["DualSense", "Motion-Control Flight has Steering Wheel and Flight modes, sensitivity and inversion settings, and a neutral-position reset. Existing stick and button controls remain available."],
  ["Mobile", "Downloads, verification and extraction are faster, the mobile package is smaller and rendering/shader loading is optimized. Device compatibility and Bluetooth controller behavior still need platform-specific checks."],
]);
export const seasonTwoIssues = note("December 10: official known issues", officialLinks.seasonTwoLaunchIssues, [
  ["Prawn Punch Hat", "The accessory may not unlock after purchase from the Curio Corner Shop. The official notice says affected Pathfinders will receive it later; do not buy repeatedly to force an unlock."],
  ["Quest tracker", "The left-hand quest tracker may rarely get stuck or disappear. Record the quest, platform, client build and screenshot for support; no universal workaround is given in the notice."],
  ["High-wind areas", "On Android and PC, ground-level wind effects in Icewind Coast and Frostbound Reaches may render at a low frame rate. This is a scene-specific issue, not evidence of a server outage."],
  ["PC stutter", "The notice suggests restarting the client for rare PC stutter. Recheck later official notices before treating an older issue as still unresolved."],
]);
export const seasonTwoCommunity = {
  title: "This week's community questions", checked: seasonTwoReviewed, sourceLabel: "Public community sample reviewed", linkLabel: "Read the Reddit discussion", source: "https://www.reddit.com/r/Aniimo/top/?t=week",
  points: [
    ["Quick Twine", "The temporary NPC Twine Party drew positive replies about avoiding repeated Party changes. Use the official update for its clearing rules; a popular post does not prove every interaction works identically."],
    ["Prismana collection", "Players are sharing Season 2 Sparkling colour galleries and asking about missing Eklue previews. Galleries can help visual comparisons, but do not verify encounter probabilities or permanent habitats."],
    ["Home upkeep", "The RV management discussion contains both fatigue with repeated tasks and players who enjoy the Home loop. Try a small production plan and facility locking before adding optional chains. This is a discussion sample, not a community-wide sentiment survey."],
  ],
};

export function seasonTwoNotesForPath(path) {
  if (["/", "/events/", "/weekly-plan/", "/updates/", "/updates/official-news/", "/updates/site-changelog/"].includes(path)) return [seasonTwoOverview];
  if (["/mechanics/egg-heist-rules/", "/mechanics/egg-heist-rewards/", "/guides/aniimo-egg-heist-guide/"].includes(path)) return [seasonTwoEggHeist];
  if (path === "/guides/aniimo-homeland-guide/") return [seasonTwoHome, seasonTwoHomeBuffs];
  if (["/troubleshooting/aniimo-known-issues/", "/troubleshooting/aniimo-server-status/", "/troubleshooting/", "/launch-day/"].includes(path)) return [seasonTwoIssues];
  if (["/map/", "/regions/nimbus-fields/"].includes(path)) return [seasonTwoMap];
  if (["/team-builder/", "/aniimo-roles/", "/topics/aniimo-carried-items/"].includes(path)) return [seasonTwoGrowth];
  if (["/aniipod-guide/", "/beginner-guide/", "/guides/aniimo-twine-guide/"].includes(path)) return [seasonTwoCatching];
  if (["/topics/aniimo-controller-support/", "/topics/aniimo-steam-deck/", "/platforms/steam/", "/platforms/mobile/", "/updates/platform-changes/", "/download/"].includes(path)) return [seasonTwoPlatforms];
  if (path === "/topics/aniimo-reddit/") return [seasonTwoCommunity];
  return [];
}

// Applied after earlier dated reviews so a preview cannot override the release notice.
const seasonTopicNotes = {
  'aniimo-season-2': [seasonTwoOverview, seasonTwoMap, seasonTwoEggHeist, seasonTwoHome],
  'aniimo-egg-heist-guide': [seasonTwoEggHeist],
  'egg-heist-rules': [seasonTwoEggHeist],
  'egg-heist-rewards': [seasonTwoEggHeist],
  'aniimo-homeland-guide': [seasonTwoHome, seasonTwoHomeBuffs],
  'aniimo-prismatic-energy': [seasonTwoGrowth],
  'aniipod-guide': [seasonTwoCatching],
  'aniimo-steam-deck': [seasonTwoPlatforms],
  'aniimo-controller-support': [seasonTwoPlatforms],
  'aniimo-twine-guide': [seasonTwoCatching],
  'aniimo-known-issues': [seasonTwoIssues],
  'aniimo-reddit': [seasonTwoCommunity],
  'aniimo-server-status': [seasonTwoIssues],
  'aniimo-news': [seasonTwoOverview, seasonTwoIssues],
};
export function applySeasonTwoReview(topic) {
  const notes = seasonTopicNotes[topic.slug];
  if (!notes) return;
  const previewPhrases = /preview|before the season|before Season|claim these before|keep reservation|prepare for|reserve before|stop planning runs|bonus window|December 1:|November 27:/i;
  topic.points = [...notes.flatMap(item => item.points), ...(topic.points || []).filter(([title, body]) => !previewPhrases.test(title) && !/not currently playable|no precise hours, timezone|December 3 preview|in the preview|December 18–March 3|no weekly reset hour/i.test(body))];
  Object.assign(topic, {checked: seasonTwoReviewed, updated: seasonTwoReviewed, playerWorkflow: true, source: notes[0].source,
    sourceType: topic.slug === 'aniimo-reddit' ? 'Public community sample; official rules linked separately' : 'Official December Season 2 notices; historical mechanics keep their source links'});
  topic.links = [...notes.map(item => [item.title, item.source]), ...(topic.links || [])].filter((item, index, all) => all.findIndex(([, href]) => href === item[1]) === index);
  if (topic.slug === 'aniimo-season-2') {
    topic.title = 'Aniimo Season 2: Events, Egg Heist, Home and Progression';
    topic.description = 'Plan Season 2 with server-specific event windows, December 18 Starfrost and Tempestra, new Egg Heist rules and lower-maintenance Home facilities.';
    topic.intro = 'Season 2: Echoes of the Singing Sea, Part I launched December 10. Choose your server in Events, check permanent Field Research and Legendary Reunion, then plan the December 18 Starfrost Wishes and Tempestra openings.';
    topic.points.push(['Permanent activities', 'Field Research and A Legendary Reunion are permanently available after the update at Student I. Field Research locks the selected area until Monday 04:00. Check the current client for additional area gates.']);
    topic.links.unshift(['Choose a server and event window', '/events/']);
    delete topic.decision;
  }
  if (topic.slug === 'aniimo-egg-heist-guide') {topic.intro = 'Season 2 Egg Heist introduces Crystal Mine Cavern, receding tides, new gear cores and a new Ability Tree. Season 1 final rank determines your new starting rank; the historical PvP test closure does not announce closure of Spar.'; delete topic.decision;}
  if (topic.slug === 'egg-heist-rules') {topic.intro = 'Use the Season 2 tide, guard and Talent rules below for your next run. The older fair PvP test rules are historical and do not confirm a new Season 2 PvP opening schedule.';delete topic.decision;}
  if (topic.slug === 'aniimo-prismatic-energy') {
    topic.intro = 'Match your server and active Vein Abundance phase before choosing an area. Regional Energy and already spawned uncaught Prismana carry into Season 2; event locations remain separate from permanent habitats.';
    topic.decision = {title: 'Season 2 Vein Abundance: server-local cycles', headers: ['Window', 'Prismana target', 'Paired areas'], rows: [
      ['Dec 14 04:00–Dec 21 03:59', 'Scrubbit', 'Rosy Mirelands / Nimbus Fields'],
      ['Dec 21 04:00–Dec 28 03:59', 'Jartillary', 'Tidehaze Isle / Zephyrus Landbridge'],
      ['Dec 28 04:00–Jan 4 03:59', 'Stashix', 'Sunset Shoals / Argent Strait'],
      ['Jan 4 04:00–Jan 11 03:59', 'Stromp', 'Frostbound Reaches / Beast Fang Ridge'],
      ['Jan 11 04:00–Jan 18 03:59', 'All four', 'Their respective event areas'],
    ], note: 'Use each server’s own UTC+8, UTC+0 or UTC−4 clock. Open Events for the complete regional schedule. These are event areas, not surveyed capture coordinates.'};
    topic.points = topic.points.filter(([title]) => !/plan the December|calendar crosses|later January target|Scrubbit:|Keep historical/.test(title));
    topic.links.unshift(['Choose a server and event window', '/events/']);
  }
  if (topic.slug === 'aniimo-homeland-guide') {
    topic.title = 'Aniimo Homeland Guide: Season 2 RV and Facility Planning';
    topic.description = 'Plan Season 2 Home production with facility worker locks, RV levels 23–25, revised Formulas, Park buff Details and Starfrost Ode requirements.';
    topic.intro = 'Choose one production goal, supply its facility and lock the Aniimo you need to that job. Season 2 adds RV levels 23–25, doubles Home Load and updates daily orders, Formulas and building controls.';
    topic.decision = {title: 'Choose a current Home task', headers: ['Goal', 'Check', 'Next step'], rows: [
      ['Enter Starfrost Ode', 'RV Lv. 10 and Act Seven: Festivals of Astra', 'Open Events for your server’s closing time and inspect the current phase'],
      ['Keep production running', 'Formula, input stock, storage and assigned Aniimo', 'Lock the worker to the facility; check supply before adding another chain'],
      ['Continue RV progression', 'Levels 23–25 and current order requirements', 'Read the new Formulas and upgrade requirements in the client'],
      ['Make Agave Syrup', 'Natural Mineral Spring', 'Update plans that used Plain Fresh Water'],
      ['Inspect received Park buffs', 'Park buff Details', 'Check active effects before crafting again'],
    ], note: 'December Season 2 notices reviewed December 12. Earlier season settlement and expired exchanges below are historical records.'};
    topic.points = topic.points.filter(([title]) => !/short Resource Exchange|Magical Wonder Night closes/.test(title));
  }
  if (topic.slug === 'aniipod-guide') {
    topic.title = 'Aniipod Guide: Ultra Guarantee and Season 2 Catching';
    topic.intro = 'The December update says Aniipod Ultra guarantees a successful catch with at least 7 Innate Potential in the captured Aniimo’s recommended attributes. Keep exact item and creature-specific restrictions separate from historical reward campaigns.';
    topic.faq = [['What does Aniipod Ultra guarantee?', 'The December update guarantees a successful catch with at least 7 Innate Potential in the captured Aniimo’s recommended attributes. It does not guarantee Perfect Potential.'], ...(topic.faq || []).filter(([q]) => !/guaranteed catch/i.test(q))];
  }
  if (topic.slug === 'aniimo-steam-deck') {
    topic.title = 'Aniimo Steam Deck: December Compatibility and Controls';
    topic.description = 'The December update confirms Steam Deck compatibility verification and native Steam macOS support. Check controls, current build and device-specific performance.';
    topic.intro = 'The December update states that Aniimo passed Steam Deck compatibility verification and that the Steam version runs natively on macOS. No tested frame-rate preset or battery-life result is supplied here.';
    topic.points = [...notes.flatMap(item => item.points), ['Preserve your character', 'Use the same linked Aniimo account and original server. Different servers keep independent progress; check account linking before changing devices.']];
    topic.decision.rows[0] = ['Installing under SteamOS', 'Check the current Steam compatibility panel', 'Official December verification is not a tested FPS preset'];
    topic.faq = [['Is Aniimo Steam Deck verified?', 'The official December update states that Aniimo passed Steam Deck compatibility verification. Check the current Steam panel and client build for device-specific details.'], ...(topic.faq || []).filter(([q]) => !/Verified/i.test(q))];
  }
  if (topic.slug === 'aniimo-server-status') {topic.intro = 'Use the dated December 10 issue notice and current official news before troubleshooting login. This site has no live server telemetry; a mode timer is not a published server maintenance duration.';}
  if (topic.slug === 'aniimo-known-issues') {
    topic.title = 'Aniimo Known Issues: December 10 Season 2 Reports';
    topic.description = 'Check the Prawn Punch Hat claim, quest tracker, Android/PC wind effects and rare PC stutter against the dated official Season 2 issue notice.';
    topic.intro = 'The December 10 official notice lists a shop unlock issue, rare quest-tracker failures and specific Android/PC performance symptoms. Earlier fixes remain dated historical records; check newer official notices before treating a symptom as unresolved.';
  }
  if (topic.slug === 'aniimo-reddit') topic.intro = 'Open r/Aniimo for Season 2 Quick Twine, Prismana colour and Homeland upkeep discussions. The recent sample below identifies questions to investigate; use dated official notices for confirmed mechanics and event windows.';
  if (topic.slug === 'aniimo-news') {topic.title = 'Aniimo News: Season 2 December Update and Known Issues';topic.intro = seasonTwoOverview.points[0][1];topic.description = topic.intro;topic.points = notes.flatMap(n=>n.points);topic.faq = [['Where are current Aniimo updates?', 'Use the December Season 2 notices linked here and check their server-specific timing and scope.'], ['Are game and site updates the same?', 'No. Official notices describe game changes; the site changelog records changes published by Aniimo.games.']]}
}
