// Season 2 Egg Heist map mechanics. "Live" rows come from the December 8
// update notice (100386); "planned" rows come from the December 18 official
// AMA summary (100407) and carry no release date. Player reports about the
// maps are feedback, not published mechanics.
export const eggHeistMapReviewed = "2026-12-19";
const seasonTwoNotice = "https://www.aniimo.com/newslist/detail/100386";
const amaSummary = "https://www.aniimo.com/newslist/detail/100407";
const redditAma = "https://www.reddit.com/r/Aniimo/comments/1yl60un/aniimo_ama_egg_heist/";

export const eggHeistMapTopic = {
  slug: "egg-heist-s2-map-mechanics",
  title: "Egg Heist Season 2 New Maps: Tide, Guards and Planned Changes",
  description: "How the Crystal Mine Cavern receding-tide mechanic and new guards work in Season 2, and which map improvements the developers only planned in the December 18 AMA — live mechanics separated from undated plans.",
  intro: "Season 2 added the Crystal Mine Cavern Sanctum with a receding-tide mechanic, new guards, a new Ability Tree and simplified chips. The December 18 official AMA then addressed community frustration with the new maps' size and backtracking, announcing changes that are plans without release dates. This page keeps the two apart: what the December 8 update notice says is live, and what the AMA says it intends to change. Player complaints about corridors, respawns and timing are feedback — they are not published rules.",
  checked: eggHeistMapReviewed,
  updated: eggHeistMapReviewed,
  playerWorkflow: true,
  source: seasonTwoNotice,
  sourceType: "Official December 8 Season 2 update notice (live mechanics) and December 18 AMA summary (plans, no date)",
  decision: {
    title: "Live mechanics vs. official plans",
    headers: ["Topic", "What is stated", "Status"],
    rows: [
      ["Crystal Mine Cavern receding tide", "The Sanctum starts flooded. Find altars where Tidal Pearls are offered, or defeat specific guards, to make the water recede faster. Terrain and passageways change as the tide goes out; adapt exploration and extraction routes to reach treasures that were underwater.", "Live · Dec 10 update"],
      ["Umbral Turbo guard", "When the Umbral Turbo boss drops below 50% HP it summons Nimbi that slow Pathfinders.", "Live · Dec 10 update"],
      ["Umbral Malevsera guard", "Within 5 meters of a Pathfinder it burns its own HP to deal damage. Your attacks cannot damage it; other Umbral guards and traps can defeat it. Keep it on-screen to stop it moving.", "Live · Dec 10 update"],
      ["Ability Tree and chips", "A new Ability Tree needs Season 2 upgrade materials. Chips are simplified to Skill, DPS and Survival; Season 1 chips work with both old and new gear.", "Live · Dec 10 update"],
      ["Fewer stone doors", "The number of stone doors in Sanctum corridors has been greatly reduced.", "Live · Dec 10 update"],
      ["Remove crystal walls that block progress", "The developers say they noticed the backtracking problem and are removing crystal walls so players can search for loot and move through the new Sanctums faster.", "Planned · no date"],
      ["Add more chests", "A few more chests are being added so looting pace roughly matches the Season 1 Sanctums.", "Planned · no date"],
      ["Smaller Sanctums in the second half", "More Sanctums are planned for the second half of the season, kept smaller so there is less ground to cover.", "Planned · no date"],
      ["Overlay map and route-to-exit hotkey", "An overlay map is under consideration. A hotkey showing the route to the Sanctum exit is planned; on Beginner difficulty the game already guides players back to the Egg Boat on leaving the Sanctum, and extending that to higher difficulties is under consideration.", "Planned + under consideration"],
      ["Newcomer markers", "A small icon on the team screen to spot Egg Heist newcomers at a glance is being looked into.", "Under consideration"],
    ],
    note: "Live rows are transcribed from the December 8 Season 2 update notice. Planned and under-consideration rows are official statements from the December 18 AMA with no announced release date. Do not treat a plan as shipped, or a player complaint as a confirmed mechanic.",
  },
  points: [
    ["Plan a route around the tide", "The Sanctum starts flooded and the tide recedes faster when you offer Tidal Pearls at altars or defeat specific guards. Because terrain and passages change as the water drops, reassess the extraction route before detouring to newly exposed treasures. The notice does not publish tide timings or how much each altar or guard reduces the water."],
    ["Handling the two named guards", "Umbral Turbo summons slowing Nimbi below half health. Umbral Malevsera cannot be hurt by your own attacks — use other Umbral guards or traps to defeat it, and keep it on-screen to stop it moving. These are the exact mechanics stated in the notice; no weakness table or damage numbers are published."],
    ["Keep Season 1 gear and chips usable", "Only gear newly obtained in Season 2 gets a random core attribute (DPS, BREAK or Heal). Existing Season 1 gear keeps working without one. Chips are now Skill, DPS and Survival, and Season 1 chips work in both old and new gear. The Ability Tree needs new Season 2 materials to unlock and upgrade."],
    ["Why the maps felt slow", "In the AMA the developers acknowledged that backtracking as the tide recedes leaves little time to explore and extract, with long winding corridors and respawns. Their stated fixes — removing crystal walls, adding chests, smaller later Sanctums — are plans without dates. Until they ship, treat the current layouts as the live rules."],
    ["What is not published", "No exact tide duration, no numerical drop or respawn rates, no guaranteed collectible timings and no release dates for the planned map changes. Optimiser numbers and community route timings need current-client testing; this page does not supply them."],
  ],
  faq: [
    ["How do I lower the water in Crystal Mine Cavern?", "Offer Tidal Pearls at altars or defeat specific guards to make the tide recede faster, then adapt your route as terrain and passages change. The notice gives no exact timings or reduction amounts."],
    ["Can I damage Umbral Malevsera directly?", "No. Your attacks cannot damage it. Other Umbral Aniimo guards and traps can defeat it, and keeping it on-screen stops it moving. It burns its own HP to hurt Pathfinders within 5 meters."],
    ["Are the crystal walls removed already?", "No. Removing the walls that block progress is a December 18 AMA plan with no release date. The live December 10 rules still describe the tide and the current Sanctum layout."],
    ["Will the new maps get smaller?", "The developers plan to add more Sanctums in the second half of the season and keep them smaller. That is a stated plan without a date; no Sanctum names or sizes are published."],
    ["Do my Season 1 chips still work?", "Yes. Chips are now grouped as Skill, DPS and Survival, and Season 1 chips work with both Season 1 gear and new Season 2 gear. Only newly obtained Season 2 gear has a random core attribute."],
  ],
  quickLinks: [
    ["Official Season 2 notice (100386)", seasonTwoNotice],
    ["Official Egg Heist AMA (100407)", amaSummary],
  ],
  links: [
    ["Official Season 2 update notice · December 8 (100386)", seasonTwoNotice],
    ["Official Egg Heist AMA summary · December 18 (100407)", amaSummary],
    ["Full AMA thread on r/Aniimo", redditAma],
    ["Egg Heist rules and modes", "/mechanics/egg-heist-rules/"],
    ["Egg Heist rewards and rank reset", "/mechanics/egg-heist-rewards/"],
    ["AMA responses to feedback", "/mechanics/egg-heist-ama-review/"],
    ["Season 2 overview", "/guides/aniimo-season-2/"],
  ],
};
