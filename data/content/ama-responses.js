// Official developer responses to community feedback. Every status here is
// transcribed from the dated first-party AMA summary; plans carry no date.
export const eggHeistAmaReviewed = "2026-12-19";
const amaSource = "https://www.aniimo.com/newslist/detail/100407";
const redditAma = "https://www.reddit.com/r/Aniimo/comments/1yl60un/aniimo_ama_egg_heist/";

export const eggHeistAmaTopic = {
  slug: "egg-heist-ama-review",
  title: "Aniimo Egg Heist AMA Review: Official Responses to Feedback",
  description: "See the official December 18 Egg Heist AMA responses to player feedback on loot sharing, map size, drop rates and loss recovery — with plans clearly separated from live changes.",
  intro: "On December 18, 2026 the developers published an official summary of the Egg Heist AMA held on r/Aniimo, answering the community's most concentrated feedback. The table below pairs each player concern with the official response and its status. Almost every change is a plan without an announced release date; only items explicitly tied to a dated notice are marked live. This page records what the developers said publicly — it does not present plans as shipped features or player claims as confirmed mechanics.",
  checked: eggHeistAmaReviewed,
  updated: eggHeistAmaReviewed,
  playerWorkflow: true,
  source: amaSource,
  sourceType: "Official December 18 AMA summary with a linked Reddit thread; planned changes have no announced release date",
  decision: {
    title: "Player feedback → official response → current status",
    headers: ["Player feedback", "Official response", "Status"],
    rows: [
      ["High-value loot (Conch / alpha materials) is not shared in a co-op mode", "The developers plan to make high-value loot in limited supply shareable across the team, including boss drops and some rarer limited-availability chests introduced in the future.", "Planned · no date"],
      ["Open the map too often; no marker back to the Egg Boat or Sanctum exit", "An overlay map is under consideration. A hotkey showing the route to the Sanctum exit is planned. On Beginner difficulty the game already guides players back to the Egg Boat on leaving the Sanctum; extending that to higher difficulties is under consideration.", "Planned + under consideration"],
      ["New maps are too large for the receding-tide mechanic (backtracking, respawns, winding corridors)", "The team says it noticed the same problem. Crystal walls that block progress are being removed and a few more chests added so looting roughly matches the Season 1 pace. Smaller Sanctums are planned for the second half of the season.", "Planned · no date"],
      ["Collectible appearance rates feel unfair; egg heist feels like a collectible grind", "Bad-luck protection will be strengthened. The developers explicitly reject a fixed-hours guarantee, saying it would remove the fun of unexpected finds. Events toward specific Collectibles begin with the Starfrost Festival, plus more ways to fill collection gaps including Collectibles from previous seasons.", "Planned · no date"],
      ["Newcomer markers so experienced players can be more lenient", "A small icon on the team screen to spot Egg Heist newcomers at a glance is being looked into.", "Under consideration"],
      ["Pressure from toxicity and fear of losing a limited backpack, chips or a whole run's loot", "Three features are in development: Weekly Rescue (once a week, call a rescue team to recover everything lost in a run), Teammate Rescue (a teammate picks up your belongings and returns all lost gear and backpack items — they cannot keep any of it), and Quick Appeals (one-button appeal to recover losses when a bug causes a failed run).", "Planned · no date"],
      ["Why is Egg Heist competitive rather than fully cooperative with shared loot?", "A Luck bonus shareable with teammates was added in the latest update, and Talent upgrades can add extra loot. Planned: a screen breakdown of exactly how Luck improves drop rates, plus team-wide shared boss drops and high-value chests.", "Partly live + planned"],
      ["The Luck stat is shown but its effect on drop rates is unknown", "An update to the Egg Heist Talents screen is planned so you can see exactly what a boost to Luck does for your drop rates.", "Planned · no date"],
      ["Frostwingel's core skill goes underground and large Aniimo get stuck on spikes", "A fix for the underground core skill is planned, along with easier trap navigation for larger Aniimo. The December 14 notice already reduced collision volumes for Frostwingel, Malevsera and their Prismana forms on certain terrain.", "Collision fix live Dec 14 · rest planned"],
      ["A permanent, cross-season Aniimo card album with duplicate merging and display", "Collectible cards and a dedicated Display Case are planned for a future update.", "Planned · no date"],
    ],
    note: "All responses are transcribed from the official December 18 AMA summary. 'Planned' and 'under consideration' are official statements without a release date; only items explicitly tied to a dated notice are marked live. The summary does not cover every community question — read the full Reddit thread linked below.",
  },
  points: [
    ["How to read the status column", "Planned means the developers stated an intention without a release date. Under consideration means they are still evaluating the idea. Only the December 14 collision-volume change and the Luck bonus described as already added are treated as live. Do not plan a route or spend resources around a feature that is still only planned."],
    ["What the AMA does not answer", "The summary gives no exact drop-rate percentages, no fixed-hours guarantee, and no dates for the rescue, map or collection changes. It also does not address every community question, and the full Reddit thread is a community discussion rather than an official promise. Silence on a topic is not a decision."],
    ["Keep official plans separate from player reports", "Player claims about drop rates, hidden account-based odds or teammate behaviour are community feedback, not confirmed mechanics. The responses above are the official position; for an in-game symptom that still occurs, use the dated Known Issues page and record the exact platform, build and server."],
  ],
  faq: [
    ["Are the Egg Heist AMA changes live now?", "Most are not. The December 18 AMA describes plans without release dates. Only the shareable Luck bonus (described as added in the latest update) and the collision-volume reduction dated December 14 are treated as already implemented."],
    ["Is there a fixed number of runs that guarantees a collectible?", "No. The developers explicitly say they do not want collecting to become a predictable grind where every reward is guaranteed after a fixed number of hours. They plan to strengthen bad-luck protection instead, but publish no numbers."],
    ["Will teammates be able to keep my lost loot?", "No. Under the planned Teammate Rescue, a teammate who picks up your belongings cannot keep them — your lost gear and backpack items are returned to you. This feature is planned without a date."],
    ["Where can I read the full AMA?", "The official summary links to the full r/Aniimo AMA thread. That thread is community discussion; the official summary is the source for the responses listed on this page."],
  ],
  quickLinks: [
    ["Read the official AMA", amaSource],
    ["Full AMA thread on Reddit", redditAma],
  ],
  links: [
    ["Official AMA: Egg Heist Review · December 18", amaSource],
    ["Full AMA thread on r/Aniimo", redditAma],
    ["Egg Heist rules and current maps", "/mechanics/egg-heist-rules/"],
    ["Egg Heist rewards and carry-over", "/mechanics/egg-heist-rewards/"],
    ["Known issues and dated fixes", "/troubleshooting/aniimo-known-issues/"],
  ],
};
