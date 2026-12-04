// Focused official-source review, 2026-11-28. Advice below interprets the
// published skills; it is not a tested build, speed ranking or capture route.
const patch = "https://www.aniimo.com/newslist/detail/100312";
const season = "https://aniimo.com/newslist/detail/100244";
export const playerGuideDate = "2026-11-28";
export { detailPlayerGuides } from "./detail-player-guides.js";
import { detailPlayerGuides } from "./detail-player-guides.js";

export function enrichPlayerDetail(item) {
  const guide = detailPlayerGuides[item.id];
  if (!guide) return item;
  const pathfinding = { bubbeep: "Swim Lv. 1", coraliz: "Swim Lv. 1", somniwing: "Fly Lv. 2" }[item.id] || guide.pathfinding;
  const result = { ...item, playerGuide: guide, pathfinding,
    ...(item.id === 'scorchhowl' ? {review: {...item.review, unverified: 'Evolution and transformation steps, exact capture conditions, Home Ability labels and current-client balance; selected displayed form comparisons are in the player guide'}} : {}),
    ...(item.id === 'scrubbit' ? {review: {...item.review, unverified: 'Evolution and transformation steps, exact capture conditions, Prismana combat data, asset identity and current-client balance; Basic/Rainfall displayed comparison is in the player guide'}} : {}),
    ...(item.id === 'sparkelf' ? {acquisition: 'The December 3 settlement notice preserves the Basic route for existing Flame Cookie Formula owners and a chance of Prismana from RV dispatches; prerequisites and limits are explained below. Exact odds and a new post-event Formula source are not published.'} : {}),
    sourceNote: (['scorchhowl', 'nimbi', 'scrubbit'].includes(item.id) ? item.sourceNote.replace('their individual combat data was not audited.', `selected variant comparisons were subsequently reviewed ${guide.checked}; see the player guide for exact scope.`) : item.sourceNote) + ` Focused skill, pathfinding and player-answer supplement reviewed ${guide.checked || playerGuideDate}; see the linked form-specific sources above.`,
    faq: [...item.faq, ...(guide.faq || [])] };
  if (guide.loadBody) {
    let pending;
    Object.defineProperty(result, 'loadBody', { value: () => pending ||= guide.loadBody().then(() => {
      result.faq = [...item.faq, ...guide.faq];
    }) });
  }
  return result;
}

export const habitatGuide = {
  title: "Crescent Bay: Bubbeep, Coraliz and the Glameep event",
  points: [
    ["Permanent habitat listings", "Bubbeep Basic and Coraliz Basic / Rainfall list Crescent Bay in the official Wiki. These are habitat records; they do not establish a precise spawn pin, time or capture recipe."],
    ["Prismana Glameep event", "The October 27 notice lists Prismana Glameep in Crescent Bay / Echoback Landing for November 23 04:00–November 30 03:59, then again November 30 04:00–December 7 03:59 with the other returning forms. Vein Abundance requires Student II. Times use each server zone: Europe UTC+0, Americas UTC−4, APAC UTC+8. This is limited event availability, not a permanent Basic-form spawn."],
    ["Before traveling", "Choose the exact Aniimo and form in your Aniilog or event list. Check server time and current encounter conditions, then verify the encounter in the client. A missing community-map layer does not mean a habitat is absent."],
  ],
  links: [["Bubbeep guide", "/aniimo/bubbeep/"], ["Coraliz form comparison", "/aniimo/coraliz/"], ["Glameep entry", "/aniimo/glameep/"], ["Official Vein Abundance schedule", season]],
};

const zones = "Europe UTC+0, Americas UTC−4 and APAC UTC+8";
const collectibleBonus = `From the November 26 update through December 9, 2026 at 23:59 in each server zone (${zones}), common and prized collectible drop rates from Team Mode chests or Umbral Aniimo increase by 100% at all difficulties. This doubles the base rate; it is not a guaranteed drop or a bonus to egg odds. The base percentage is not supplied.`;
const pvpRules = "The October 27 fair PvP test uses three teams competing for one Legendary Giga-Egg. Maintaining Twine increases activation. At 100% activation or match end, the team currently in Twine with it wins. No equipment loadouts or carried items are allowed; deployed Aniimo stats are balanced for the mode.";
const pvpRewards = "Every member of the winning team receives one Giga-Egg: it guarantees an Umbral Egg and has a small, unspecified chance of a Prismana Egg. Teams reaching a qualifying activation value can receive an end-of-match chest with a chance at season Collectibles; the notice gives no numeric activation threshold or exact odds.";
export const playerTopicReviews = {
  "aniimo-egg-heist-guide": {
    title: "Aniimo Egg Heist Guide: Choose a Mode, Prepare and Claim Rewards",
    description: "Separate Team Mode and fair PvP, check the Giga-Egg objective, prepare for a run and claim rewards with the November collectible bonus explained.",
    intro: "Choose the mode before preparing your run. Team Mode has its own difficulty and inventory rules; the fair PvP test uses a contested Giga-Egg, balanced stats and no carried equipment. Their rewards are different.",
    points: [
      ["1. Choose your mode", "Open the mode screen and confirm Team Mode difficulty or the fair PvP test. Check the displayed entry requirements and opening window before forming a party. Older Chaos requirements are not a substitute for the current mode screen."],
      ["2. Prepare for the objective", "For Team Mode, check inventory space, equipment durability and the displayed extraction conditions before entering. For fair PvP, plan how to protect or retake Twine ownership of the Giga-Egg; carried equipment and items cannot be used."],
      ["3. Play the fair PvP win condition", pvpRules],
      ["4. Collect and check settlement", "The October 27 update says gameplay eggs appear on the settlement screen and go directly to Inventory Warehouse, without mail claiming. Check that warehouse before reporting an egg as missing. Newly obtained Mysterious Prismana, Umbral Aniimo and Ruins Aniimo eggs after that update can also hatch Whisperwake Isles Aniimo."],
      ["5. Use the current Team Mode bonus", collectibleBonus],
      ["6. Know the fair PvP reward", pvpRewards],
    ],
    faq: [["What should I check before an Egg Heist run?", "Confirm mode, difficulty, entry gate, server opening window, inventory space and extraction rules. Fair PvP bans carried equipment and items."], ["How do you win the fair PvP test?", "Be the team currently in Twine with the Giga-Egg when activation reaches 100% or the match ends."], ["Where are my Egg Heist eggs?", "The October 27 update places gameplay eggs directly in Inventory Warehouse and shows them on settlement; check there before looking for mail."]],
  },
  "egg-heist-rules": {
    title: "Aniimo Egg Heist Rules: Giga-Egg, Twine and Mode Differences",
    description: "Learn the published fair PvP win condition, loadout restrictions and Team Mode distinctions without mixing entry gates or rewards.",
    intro: "The fair PvP test and Team Mode share Egg Heist branding, but their objectives and preparation differ. Use these published rules as a starting point and confirm the live mode screen before entering.",
    points: [
      ["Fair PvP objective and restrictions", pvpRules],
      ["Entry and hours: dated notice", "The October 27 notice lists character Level 50 and Rising Egg Scout rank for the fair PvP test, with daily 18:00–24:00 availability. That line does not label a timezone. Confirm the current server's mode screen for hours and eligibility; do not infer a UTC conversion or apply this gate to Team Mode."],
      ["Practical team plan", "Agree who will maintain Twine and who will protect or contest the holder. Watch activation and remaining match time: possession at the endpoint determines the winner, so early ownership alone is insufficient. This is advice derived from the published win condition, not a tested strategy ranking."],
      ["Team Mode checks", "Select the intended difficulty and inspect its current entry and extraction rules. The November 26 update improves item pickup and swapping with a full inventory. The separate fair PvP loadout ban does not establish Team Mode inventory rules."],
      ["Current Team Mode reward modifier", collectibleBonus],
    ],
    faq: [["Can I bring equipment into fair PvP?", "No. The October 27 test rules prohibit configured equipment loadouts and carried items, and balance deployed Aniimo stats."], ["Does the first team to hold the Giga-Egg win?", "No. The winner is the team currently in Twine at 100% activation or match end."], ["When does the fair PvP test open?", "The October 27 notice says daily 18:00–24:00 without a timezone on that line. Confirm the live server mode screen before planning a session."]],
  },
  "egg-heist-rewards": {
    title: "Aniimo Egg Heist Rewards: Giga-Egg, Collectibles and Warehouse",
    description: "Compare fair PvP Giga-Egg rewards with Team Mode collectible bonuses, Chaos additions and direct-to-warehouse egg delivery.",
    intro: "Start with the mode that awarded the item. A fair PvP Giga-Egg, a Team Mode collectible drop and a season challenge reward follow different rules.",
    points: [
      ["Fair PvP winning and participation rewards", pvpRewards],
      ["Timed Team Mode collectible bonus", collectibleBonus],
      ["Chaos collectible addition", "November 26 adds Prismatic Iris · Dark to Team Mode Chaos. The notice does not publish its exact chance or give the addition an independent expiry; the December 9 deadline belongs to the rate bonus."],
      ["Season challenge reward", "The October 27 notice says completing the Golden Egg challenge awards the Departure with the Wind: Collectible Blind Box, which guarantees a season Collectible. This is a challenge reward, not proof that every chest guarantees a collectible."],
      ["Find eggs after settlement", "Gameplay eggs are displayed on settlement and placed directly in Inventory Warehouse after the October 27 update; no mail claim is needed. Check item name, mode and settlement result before filing a missing-reward report."],
    ],
    faq: [["Does the bonus guarantee a collectible?", "No. A 100% increase doubles the base drop rate; the official notice supplies no base probability. It applies to common and prized collectibles from Team Mode chests and Umbral Aniimo, not every reward."], ["Does winning fair PvP guarantee a Prismana Egg?", "No. One Giga-Egg per winning-team member guarantees an Umbral Egg and has a small, unspecified chance of a Prismana Egg."], ["Does the collectible bonus double egg odds?", "The November 26 notice does not say that. Its bonus applies to specified collectible drops."]],
  },
  "aniimo-homeland-guide": {
    title: "Aniimo Homeland Guide: RV Levels, Daily Layout and Seasonal Crops",
    description: "Plan a useful Homeland daily loop, check RV 10, 16 and 20 unlocks, use rain watering and find seasonal Home rewards.",
    intro: "Build around the jobs and season tasks you can use today. Check RV progression first, keep a short route between frequent interactions, then add decoration and shared blueprints once the functional layout works.",
    points: [
      ["1. Check the right level", "The current Magical Wonder Night Home season requires RV Level 10 and the Home tutorial quest Act Seven: Festivals of Astra. November 26 lowers the largest RV model and RV skin changing to RV Level 16. The October 27 update lists Glow Scooter at RV Level 20, claimed as a level reward and used through Social Panel → Vehicles. These are RV levels, not character levels."],
      ["2. Build a repeatable daily loop", "Check season tasks, inspect crops and available recipes, collect finished output, then review storage and the shop. Place frequently used interactions close together. This is a suggested workflow; exact production rates and the best worker mix depend on your current unlocks."],
      ["3. Use rain and placement improvements", "Rain waters crops automatically after the November 26 update, without player or Aniimo actions. Furniture placed over flooring snaps to floor height. Check weather before scheduling watering work, and preview floor height before committing a layout."],
      ["4. Work on the current crop Index", "The October 27 season adds Magic Pumpkin and Memory Lanternfruit, with mutated forms to collect for the Index. Magical Wonder Night ends December 10 at 03:59 in each server zone: " + zones + ". Check the current event stage for Wonder Dailies, Nighttime Gathering and Pumpkin God's Thank-You Gift."],
      ["5. Check rewards and limited stock", "Furniture-set collection rewards are available in the Index after November 12. Home Shop Resource Exchange has limited stock November 27 04:00–December 2 03:59 in each server zone (" + zones + "). Inspect the actual item list and purchase limits before spending resources."],
      ["6. Share a layout after checking its requirements", "The October 27 update supports full Home blueprint plans, sharing blueprint codes and quick furniture acquisition. Check what furniture the plan needs before applying it. November 12 adds HUD buttons to return from someone else's Park or Home to your own."],
      ["If a task or layout misbehaves", "November 26 records fixes for Nighttime Gathering tasks failing to switch or being unavailable, Park Set load-limit errors, furniture search filtering and Home Index reward red dots. If a symptom persists after updating, save the exact task, RV level, platform and client build for support."],
    ],
    faq: [["When does the largest RV unlock?", "The November 26 update lists RV Level 16, also for changing RV skins. This is not character Level 16."], ["Does rain water crops automatically?", "Yes. The November 26 notice says rain waters crops without a player or Aniimo action."], ["How do I get the Glow Scooter?", "The October 27 update lists an RV Level 20 reward, then Social Panel → Vehicles to use it."], ["What is the best Homeland layout?", "Start with a short daily route for the facilities and season tasks you have unlocked. No universal production layout or Home Coin rate has been tested here; compare changes using the same recipes, staffing and play time."]],
  },
};
export function applyPlayerTopicReview(topic) {
  const review = playerTopicReviews[topic.slug];
  if (!review) return;
  Object.assign(topic, review, { playerWorkflow: true, checked: playerGuideDate, updated: playerGuideDate, source: patch, sourceType: "Official October 27, November 12 and November 26 notices; reviewed November 28", links: [["Official October 27 mode and Home rules", season], ["Official November 26 update", patch], ["Official November 12 update", "https://www.aniimo.com/newslist/detail/100298"], ["Egg Heist preparation", "/guides/aniimo-egg-heist-guide/"], ["Egg Heist rules", "/mechanics/egg-heist-rules/"], ["Egg Heist rewards", "/mechanics/egg-heist-rewards/"], ["Homeland guide", "/guides/aniimo-homeland-guide/"], ["Known issues and fixes", "/troubleshooting/aniimo-known-issues/"]].filter(([, href]) => !href.endsWith(`/${topic.slug}/`)) });
}
