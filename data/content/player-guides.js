// Focused official-source review, 2026-11-28. Advice below interprets the
// published skills; it is not a tested build, speed ranking or capture route.
const patch = "https://www.aniimo.com/newslist/detail/100312";
const season = "https://aniimo.com/newslist/detail/100244";
export const playerGuideDate = "2026-11-28";
export const detailPlayerGuides = {
  bubbeep: {
    title: "Bubbeep: swimming, healing and Bubble Energy",
    points: [
      ["Find the right habitat", "The Basic-form Wiki lists Crescent Bay. Start there, then check the live Aniilog for encounter conditions; no exact coordinate, bait or time window was established."],
      ["Swimming and mobility", "Pathfinding is Swim Lv. 1. Bubble Drift is a separate mobility skill that creates a large floating bubble. Neither field supplies a travel-speed ranking."],
      ["Build Bubble Energy", "The trait adds 1 Bubble Energy every 4 seconds after entering battle and 3 when each skill damages a target. At 10, Energy Full enhances the next skill."],
      ["Choose the next support skill", "Ripples of Floating Duckweed costs 15 EP and creates a movable healing area: 12% of caster max HP, enhanced to 24% for Grass-type Aniimo in Energy Full. Baa Bubble Wave costs 20 EP, has 50 Power and grants a 10-second shield of 7% max HP, enhanced to 14%. Practical reading: watch the energy state before choosing healing or shielding; this is not a tested rotation."],
    ],
    sources: [["Official Bubbeep Basic form", "https://wiki.aniimo.com/item/009/basic-form/300301"]],
    faq: [["Can Bubbeep swim?", "Yes. Its reviewed Basic-form page lists Swim Lv. 1 and separately lists Bubble Drift mobility. No fastest-swimmer ranking is established."], ["How does Bubbeep Energy Full work?", "Bubble Energy reaches Energy Full at 10; the next skill is enhanced. The displayed heal changes from 12% to 24% caster max HP for Grass-type Aniimo in Energy Full, or the wave shield from 7% to 14% max HP, depending on the skill used."]],
  },
  coraliz: {
    title: "Coraliz Basic vs Rainfall: typing and energy recovery",
    variants: [{ form: "Basic", elements: ["Rock", "Water"] }, { form: "Rainfall", elements: ["Rock"] }],
    points: [
      ["Compare the forms", "Basic lists Rock / Water; Rainfall lists Rock only. Both reviewed pages show REGEN, Crescent Bay and Swim Lv. 1. Rainfall is a form name; these pages do not establish its exact weather trigger or acquisition method."],
      ["Understand the mark", "Coral Spike Growth costs 0 EP, has 10 Power and places a 6-second mark. When removed, the mark adds 3 Might extra damage and 0.8 Energy per recorded Earth-damage instance, up to 24 Energy. The trait also says 4 EP per Earth-type teammate on battle entry, with a 15-second cooldown. The Wiki uses Rock in classification and Earth in these skill descriptions."],
      ["Choose area pressure or control", "Coral Thicket costs 20 EP, has 67 Power and creates a 5-second area with damage each second and an Earth Debuff. Quicksand Trap costs 20 EP, has 28 Power and stuns for 3 seconds. These are the displayed skills on both reviewed forms, not a tested best-build claim."],
      ["Check the November 26 fix", "The official patch says Coraliz sometimes failed to recover Energy when the Coral Spike Growth mark was removed and records a fix. Update the client; if it continues, record form, build and mark-removal timing for support."],
    ],
    sources: [["Official Basic-form record", "https://wiki.aniimo.com/item/002/basic-form/300301"], ["Official Rainfall-form record", "https://wiki.aniimo.com/item/002/rainfall-form/300301"], ["November 26 fix notice", patch]],
    faq: [["Is Rainfall Coraliz Water type?", "The independently reviewed Rainfall page lists Rock only. The Basic page lists Rock / Water. Do not copy Basic-form typing onto Rainfall."], ["Where is Coraliz and can it swim?", "Both reviewed forms list Crescent Bay and Swim Lv. 1. Exact capture coordinates and Rainfall unlock conditions were not established."], ["Why is Coraliz not recovering Energy?", "The November 26 official patch records a fix for missing Energy when the Coral Spike Growth mark was removed. If it persists on the updated client, record the form and exact trigger for official support."]],
  },
  geoclaw: {
    title: "Geoclaw: Ice stacks, BREAK and tunnel limits",
    breakThreshold: 6,
    points: [
      ["Location answer", "The Basic-form page describes a cave-dwelling, mineral-eating Aniimo, but contains no Habitats field. That description does not establish a named cave, Alpha encounter or capture coordinate. Its listed element is Ice."],
      ["Reach six Ice Debuff stacks", "Frostbite Sunder applies Ice Debuff with basic attacks and grants 35% extra BREAK when the target has more than 5 stacks: at least 6, not 5. Practical reading: check the target's stacks before committing to a BREAK window."],
      ["Use tunneling with its limits", "Tunnel consumes stamina and grants immunity to ranged attacks. Pound skills can knock Geoclaw into the air, so tunneling is not universal invulnerability. Ice Spikes can be used underground and ends with a forward dash that emerges."],
      ["Read the three skills", "Ice Spikes: physical, 20 EP, 60 Power, 2.5-second freeze. Icy Gravel Dance: magic, 20 EP, 67 Power, a moving Ice Storm that builds stacks until a wall or target. Frost Slam: physical, 15 EP, 40 Power, frontal area damage and a 5-second ice wall. These descriptions support planning, not a verified damage ranking."],
    ],
    sources: [["Official Geoclaw Basic form", "https://wiki.aniimo.com/item/025/basic-form"]],
    faq: [["Where can I catch Geoclaw?", "The official Basic-form page describes caves but lists no habitat. A specific cave, Alpha route or coordinate has not been verified here."], ["Does Geoclaw need five or six Ice stacks?", "At least six. The trait requires more than five stacks for 35% extra BREAK."], ["Is Geoclaw invulnerable while tunneling?", "Its description grants ranged-attack immunity while consuming stamina; pound skills can knock it into the air. It does not promise immunity to every attack."]],
  },
  somniwing: {
    title: "Somniwing Prismana: flight, sleep and EP support",
    points: [
      ["Keep the form scope", "This review matches the Prismana record only: Wind / Grass, REGEN and Fly Lv. 2. The page lists no habitat and does not establish a wild spawn or Elite Training requirement. Fly Lv. 2 is a pathfinding entry, not a flight-speed ranking."],
      ["Plan around sleep removal", "Hypnotic Spores costs 20 EP, has 28 Power and applies sleep for 5 seconds. The description lists damage +25%, but sleep is removed on damage and is ineffective against Grass. Practical reading: coordinate the next hit rather than assuming repeated attacks preserve the full sleep duration."],
      ["Budget charged attacks", "Energy Orb costs 10 EP initially and another 10 Energy per 0.6-second charge, up to 4 charges. Displayed Might multipliers are 1 / 2 / 3 / 4.5 / 6. Energy Full raises maximum EP by 10; charging still needs an available energy budget."],
      ["Support teammates along the path", "Ethereal Light Wave costs 0 EP, absorbs projectiles and increases teammates' EP recovery along its path by 24% for 20 seconds. Aim the path to cover teammates; actual team performance has not been tested here."],
    ],
    sources: [["Official Somniwing Prismana form", "https://wiki.aniimo.com/item/030/prismana-form"]],
    faq: [["Can Somniwing fly?", "The reviewed Prismana page lists Fly Lv. 2. It does not establish the fastest flight speed or the data of a Basic form."], ["Why does Somniwing sleep end early?", "Hypnotic Spores sleep is removed on damage. Grass targets are immune to that sleep effect."], ["Where do I unlock Somniwing Prismana?", "The reviewed record gives skills and classification but no habitat or exact acquisition requirement. Elite Training and wild-spawn claims remain unverified."]],
  },
};
export function enrichPlayerDetail(item) {
  const guide = detailPlayerGuides[item.id];
  if (!guide) return item;
  const pathfinding = { bubbeep: "Swim Lv. 1", coraliz: "Swim Lv. 1", somniwing: "Fly Lv. 2" }[item.id];
  return { ...item, playerGuide: guide, pathfinding,
    sourceNote: item.sourceNote + ` Focused skill, pathfinding and player-answer supplement reviewed ${playerGuideDate}; see the linked form-specific sources above.`,
    faq: [...item.faq, ...guide.faq] };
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
