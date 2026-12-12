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
