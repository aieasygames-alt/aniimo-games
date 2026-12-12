// December 3 preview and refreshed settlement notice. Older checks retain their dates.
import { rolloverSource, rolloverDeadlines } from './season-deadlines.js';
export { rolloverSource, rolloverDeadlines } from './season-deadlines.js';
export const fixesSource = 'https://www.aniimo.com/newslist/detail/100275';
export const previewSource = 'https://www.aniimo.com/newslist/detail/100372';
const preview = ['Season 2 update preview · December 3', previewSource];
const wrap = ['Season 1 wrap-up · refreshed December 3', rolloverSource];
const fixes = ['Known issues · December 1 / November 27 fix entries', fixesSource];
export const decemberReviews = {
  'aniimo-season-2': {
    revision: '2026-12-04',
    title: 'Aniimo Season 2: December 10 Start, Events and Carry-Over',
    description: 'Plan Season 2 with dated Prismana phases, December 10 Field Research, December 18 legendary events and the Season 1 rewards to claim before rollover.',
    intro: 'Season 2: Echoes of the Singing Sea opens December 10, 2026 after update maintenance. The December 2 wrap-up now confirms Season 1 settlement rules: Egg Heist closes 30 minutes before the season ends. Use your server row below, then claim rewards that will not be mailed.',
    decision: rolloverDeadlines,
    remove: ['Prepare without guessing the new season rules', '69 new Aniimo and Tempestra', 'Four areas and three story chapters', 'Winter and Homeland previews'],
    extra: [
      ['Field Research starts December 10', 'Investigate the Anomaly is labeled a Weekly Event starting December 10 in the preview. After maintenance, inspect its objective and claim screen before adding it to your weekly routine. The artwork gives no weekly reset hour, end date, task list or reward quantities; the start date alone does not establish those details.'],
      ['December 18 has two separate legendary entries', 'A Legendary Reunion is scheduled December 18–March 3 under Past Legendary Aniimo Return; its artwork shows Irisalis. Legendary Journey: Echoes of the Singing Sea lists Tempestra for the same dates. Check the named event and its own requirements: returning legendary artwork does not promise every past species or form, and it does not establish identical acquisition rules. The settlement notice separately preserves specified Irisalis Petals, Aniipods and uncaught Rift progress.'],
      ["December 10 is not every reward’s opening date", "The December 3 preview schedules Season 2 after the December 10 update. Prismana Frostwingel is listed for December 10–January 20 through Companion Handbook; Prismana Malevsera for the same dates through Season Achievement. Conchkid is listed for December 18–January 20 through Starfrost Wishes. Legendary Tempestra is December 18–March 3 through Legendary Journey: Echoes of the Singing Sea. These are announced future windows as of December 3, not currently playable claims. Exact opening hours, reward tiers and acquisition odds are not supplied by the preview."],
      ["Choose a Season 2 activity by its acquisition route", "For Frostwingel, inspect the Companion Handbook reward track after the update; for Malevsera, inspect Season Achievement objectives. For Conchkid, wait for the December 18 Starfrost Wishes phase. For Tempestra, follow Legendary Journey when it opens December 18. Do not search a generic habitat or spend an old Irisalis Aniipod on these names merely because they appear in the same season trailer."],
      ["New regions and story, with prerequisites still unannounced", "The dated preview names Sunset Shoals, Tidehaze Isle, Icewind Coast and Frostbound Reaches under Whisperwake Isles, plus the stories A Joyful Gathering Place, An Ethereal Ode and Flames on the Icy Summit. The homepage uses Rimefrost Reach for the last area; this guide follows the dated preview wording. Existing island-entry requirements do not establish the gates for every new area. The 69 new Aniimo headline is promotional scope, not 69 additional independently audited species in this database."],

      ['Starfrost Home event: prepare, decorate, collect', 'The December 3 preview schedules Starfrost Ode for December 10–January 20. Starwish Vote prepares the tree with neighbors, Starfrost Trimming decorates it, and Gifts of Joy brings Aniimo gifts. Frostpine and Baby Ginger crops, mutated counterparts and 26 themed furniture items are previewed. Check the Homeland guide for the sequence; seed costs, mutation odds and individual reward requirements are not established by the artwork.'],
      ['Claim these before the season ends', 'Claim Holo-Battle Sim rewards and inspect expiring Season 1 mail attachments. Interlink rewards from the previous period are mailed, but unclaimed Sim rewards become unavailable. Redeem Stamp Shop stock and wanted Homeland furniture before their exchanges close. Automatic mail for specified completed objectives is not a promise that every unclaimed reward survives.'],
      ['Stamps, eggs and exclusive Aniimo', 'Unused Windchaser Stamps convert automatically to Credits at 1:2000 and are mailed at the next season start. Season 1-exclusive Prismana and Season 1 Companion Handbook exclusive Aniimo cannot be obtained in Season 2; the notice says they return in stages after Season 3. Hypnyto and its Prismana Egg return later without a fixed date.'],
      ['Irisalis progress has a continuation', 'Vow of Reunion continues in Season 2: Irisalis Petals carry over and can still be used to obtain Irisalis. Players who have not crafted Legendary Aniipod: Irisalis can craft it in the new event. Already obtained unused Legendary Aniipod: Irisalis or Departure with the Wind remain usable. An unlocked Rift with an uncaught Irisalis remains catchable during Vow of Reunion.'],
      ['Companion Handbook and permanent progress', 'Finish missions and claim progress before closing; qualified unclaimed progress rewards are mailed. Unactivated purchased or gifted Advanced / Collector Edition items remain in inventory and can be used in the new version. Regional Prismatic Energy, already spawned uncaught Prismana Aniimo, Elite Training chapter progress and unlocked Journey Journal entries carry over.'],
      ['Keep reservation and maintenance clocks separate', 'Reservation closes December 10 at 14:00 UTC+8 (06:00 UTC). Distribution opens at 19:00 UTC+8 (11:00 UTC) and closes January 21, 2027 at 14:00 UTC+8; delivered mail expires after seven days. Those campaign times do not give the exact maintenance completion hour.'],
    ],
    faq: [['What resets in Egg Heist for Season 2?', 'Ranks move to the published starting brackets and all Season 1 Talents reset. Collectibles, equipment, currencies and specified eggs carry over under separate rules; see the rewards guide.'], ['Will all unclaimed Season 1 rewards be mailed?', 'No. The notice mails specified qualified achievement, Handbook, rank and Interlink rewards. Unclaimed Holo-Battle Sim rewards become unavailable, and some Season 1 mail expires at closing. Claim those manually.']],
    links: [preview, wrap, ['Egg Heist carry-over and box pools', '/mechanics/egg-heist-rewards/'], ['Homeland season settlement', '/guides/aniimo-homeland-guide/']],
  },
  'aniimo-egg-heist-guide': {
    intro: 'Prepare for the December season rollover before choosing a run. Egg Heist closes 30 minutes before Season 1 ends, then Season 2 resets ranks and Talents. The fair PvP test closes for further development; Team Mode and Spar are separate activities.',
    decision: rolloverDeadlines,
    extra: [
      ["Season 2 preview: five new maps and seven collectibles", "The December 3 preview schedules Operation: Egg Heist for December 10–March 3 and advertises five new maps and seven new collectibles. Mineral Cavern is the named map example. Use the Team Mode map selection and Season 2 reward pool after maintenance; the preview does not reverse the separately announced PvP test closure or publish the rules of all five maps."],

      ['Stop planning runs at the settlement cutoff', 'Use the Egg Heist closing column, not the later season-ending time or an older event-bonus deadline. A scheduled drop-rate bonus does not keep a closed mode available. Inspect the settlement result and Inventory Warehouse before leaving; qualified unclaimed Season 1 rank rewards are mailed after the update.'],
      ['Prepare for a different Season 2 loadout', 'All Season 1 Talents reset and a new Ability Tree replaces them. Eggshell Coin remains usable for upgrades. Season 1 Blue, Purple and Gold Essence and Honeyglow Starine are retained and sellable; Season 2 Talents use new-season items. Do not assume an old build remains activated.'],
      ['PvP test closure is mode-specific', 'The wrap-up closes the Egg Heist PvP test while maps, rules and balance are reworked. No full-release date is provided. This does not announce closure of Spar or every multiplayer activity. Existing Team Mode maps remain alongside new maps, with Season 2 Ancient Relics and Collectibles.'],
    ], links: [preview, wrap, ['Season 2 rank and reward settlement', '/mechanics/egg-heist-rewards/']],
  },
  'egg-heist-rules': {
    intro: 'The December 2 wrap-up announces Egg Heist settlement and closure of the fair PvP test for further development. The October PvP rules below describe that test; they are not a promise of Season 2 availability. Team Mode has separate rules.',
    decision: rolloverDeadlines,
    extra: [
      ['Season 2 starting ranks', 'Pro Egg Snatcher I–IV, Rising Egg Scout I–III and Rookie Egg Hunter I–III reset to Rookie Egg Hunter III. Expert Egg Raider I–V and Elite Egg Seeker I–IV reset to Rising Egg Scout III. Egg Emperor and Egg Heist Master I–V reset to Pro Egg Snatcher IV. Season Record retains Season 1 rank and statistics.'],
      ['Talent reset and PvP boundary', 'All Season 1 Talents reset for the new Ability Tree. The Egg Heist PvP test closes for map, rules and balance changes, with no full-release date announced. Do not apply the old daily test window to Season 2 or infer that Spar also closes.'],
      ['Sanctum guard adjustment', 'The December 1 section of the refreshed known-issues notice reduces guards spawned when uncovering a Prismatic Ancient Relic in Sanctum. It does not remove all guards or establish a universal change across every map.'],
    ], links: [wrap, fixes],
  },
  'egg-heist-rewards': {
    title: 'Aniimo Egg Heist: Season 2 Rewards, Eggs and Rank Reset',
    description: 'See which Egg Heist items carry to Season 2, why old collectible boxes differ from eggs, rank reset brackets and the early settlement deadline.',
    intro: 'Season 1 collectible boxes and gameplay eggs follow different Season 2 pool rules. Keep the exact item name: old collectible boxes exclude new Season 2 Collectibles, while specified eggs can hatch both seasons’ Aniimo except season exclusives.',
    decision: {title: 'What carries over from Egg Heist?', headers: ['Item or progress', 'Season 2 treatment', 'Important limit'], rows: [
      ['S1 Collectible Blind Boxes / Selection Gift Boxes', 'Remain usable', 'Do not contain new Season 2 Collectibles'],
      ['Umbral Aniimo Eggs / Mysterious Prismana Eggs / Mystery Egg Boxes', 'Carry over; S1 + S2 Aniimo pool', 'Season-exclusive Aniimo are excluded'],
      ['Collectibles / Ancient Relics / Eggshell Coin', 'Retained', 'Old duplicate exchange is planned for a later S2 update, not confirmed at launch'],
      ['Equipment / chips / keys / tickets / Prismana Shell Shards', 'Retained', 'Shell Shards can buy Mysterious Prismana Eggs in Season 2'],
      ['Season 1 Talents', 'All reset; new Ability Tree', 'New-season upgrade items are required; Eggshell Coin still works'],
      ['Qualified unclaimed rank rewards', 'Mailed after update', 'Inspect expiring mail separately before the season ends'],
    ], note: 'December 2 wrap-up, checked December 3. Pool eligibility does not guarantee any species, form or hatch probability.'},
    extra: [
      ["Seven additions do not change old-box eligibility", "The December 3 preview advertises seven new collectibles for the December 10–March 3 Egg Heist season. It does not name every collectible or publish their odds. Keep old Season 1 collectible boxes separate: the settlement notice explicitly excludes new Season 2 collectibles from those boxes. A gameplay egg’s cross-season Aniimo pool is a different rule."],

      ['Collectibles and displays', 'Season 1 exclusive Collectibles stop regular drops, with limited-event returns and a permanent acquisition path announced for Season 3. The Season 1 Display Case remains usable for adding and removing items; Season 2 has its own case and collectibles. Unsold collectibles remain. A later Season 2 update will allow duplicates to be exchanged for same-season Blind Boxes; do not treat that exchange as available at launch.'],
      ['Rank reset brackets', 'Pro Egg Snatcher I–IV / Rising Egg Scout I–III / Rookie Egg Hunter I–III start at Rookie Egg Hunter III. Expert Egg Raider I–V / Elite Egg Seeker I–IV start at Rising Egg Scout III. Egg Emperor / Egg Heist Master I–V start at Pro Egg Snatcher IV. You can view Season 1 rank and stats in Season Record and claim new-season rank rewards while climbing.'],
      ['A bonus window is not a mode-opening guarantee', 'Egg Heist settlement closes December 9 at 22:30 UTC+0 / 18:30 UTC−4, or December 10 at 06:30 UTC+8. These are the same instant, 30 minutes before the season ends. Earlier collectible-bonus schedules must not be used to plan runs beyond this cutoff.'],
    ],
    faq: [['Should I keep an old collectible box for Season 2 items?', 'Old Season 1 Collectible Blind Boxes and Selection Gift Boxes do not contain new Season 2 Collectibles. The specified gameplay eggs have different carry-over pool rules; inspect the exact name.'], ['Does a carried egg guarantee a Season 2 Aniimo?', 'No. The listed Umbral Aniimo Eggs, Mysterious Prismana Eggs and Mystery Egg Boxes can hatch Season 1 and Season 2 Aniimo except season exclusives. The notice supplies no guarantee or exact odds.']], links: [preview, wrap],
  },
  'aniimo-homeland-guide': {
    remove: ['4. Work on the current crop Index', '5. Check rewards and limited stock'],
    extra: [
      ["Starfrost Ode: December 10–January 20 preview", "The dated December 3 preview names the Home event Starfrost Ode. Limited crops are Frostpine and Baby Ginger, with Starfrost Tree and Candied Ginger shown as their mutated counterparts. The homepage’s Gingerkin wording differs; use the dated preview names when comparing with the updated client. No seed cost, mutation probability or new RV entry requirement is published here."],
      ["Plan the Home event sequence before decorating", "The preview orders Starwish Vote (prepare the Starfrost Tree with neighbors), Starfrost Trimming (decorate it), then Gifts of Joy (Aniimo bring gifts). It advertises 26 themed furniture items and a themed ride. Check the current stage and its reward/exchange conditions once open; the art does not establish that every item is free, a daily yield, or that all furniture opens at once. These future tasks are separate from the Season 1 crop settlement above."],

      ['Magical Wonder Night closes with Season 1', 'The December 2 wrap-up ties the Home season to Season 1 closing: December 9 at 23:00 UTC+0 / 19:00 UTC−4, or December 10 at 07:00 UTC+8. Use these settlement instructions instead of assuming the earlier event calendar remains the final cutoff. Redeem wanted Night of Wonders Set / Batshadow Pumpkin furniture before the exchange closes; owned furniture remains yours.'],
      ['What happens to crops and seasonal currency?', 'Already obtained crops and mutated crops carry over. Seasonal production finishes its current cycle and then stops; unsubmitted seasonal orders are removed. Wonder Sugar Crystals convert into items exchangeable for Mutated Crops next season. Magic Pumpkin Seeds, Memory Lanternfruit Seeds and Weird Jelly Beans convert to Home Coin at a set but unpublished rate. No numeric conversion rate is established here.'],
      ['Nighttime Gathering settlement and fixes', 'Contribution and unclaimed rewards are mailed at season settlement. The December 1 known-issues entry shortens the Nighttime Gathering turn-in cooldown; it does not state a numeric new cooldown. Keep this separate from November task-switching fixes.'],
      ['The short Resource Exchange window has ended', 'Home Shop Resource Exchange ran November 27 at 04:00 through December 2 at 03:59 in each published server zone. As of this December 3 review it has ended; do not plan purchases from that expired limited-stock window. Furniture Index collection rewards are a separate system.'],
      ['Giant Magmarex production adjustment', 'The December 1 improvements say deploying Giant Magmarex no longer yields Magmarex Eggs of the same size class. This specific size-class restriction does not establish that every Magmarex egg source or every breeding system has stopped.'],
    ], links: [preview, wrap, fixes],
  },
  'aniimo-holo-battle': {
    intro: 'Holo-Battle Sim and Interlink have different season-end reward rules. The December 2 wrap-up temporarily closes both screens after Season 1 and reopens them in Season 2: unclaimed previous-period Interlink rewards are mailed, but unclaimed Sim rewards become unavailable.',
    decision: {title: 'Claim Sim before the season closes', headers: ['Activity', 'Unclaimed previous-period rewards', 'Season transition'], rows: [
      ['Holo-Battle Sim', 'Become unavailable: claim manually before Season 1 ends', 'Screen closes after S1 and reopens in S2'],
      ['Holo-Battle Interlink', 'Mailed according to the wrap-up', 'Screen closes after S1 and reopens in S2'],
      ['Season cutoff', 'Europe Dec 9 23:00 / Americas Dec 9 19:00 / APAC Dec 10 07:00', 'UTC+0 / UTC−4 / UTC+8 respectively'],
    ], note: 'December 2 wrap-up checked December 3. The older permanent-opening description for Sim does not override the announced transition closure.'},
    replace: {'Choose Sim for the permanent activity': ['Sim stages outside the transition closure', 'The October notice lists Dark, Earth and Lightning Sim stages and Trial difficulty with first-clear and weekly rewards. The December wrap-up adds a season-transition closure; check the live screen rather than treating the historical permanent-opening description as uninterrupted access.']},
    faq: [['Are all Holo-Battle rewards mailed at season end?', 'No. Previous-period Interlink rewards are mailed, while unclaimed Sim rewards become unavailable. Claim Sim rewards before the season closes.'], ['Does the usual weekly window override season maintenance?', 'No. The December wrap-up closes both screens after Season 1 and says they reopen in Season 2. Check the current activity screen after maintenance.']],
    extra: [['A short pre-season claim check', 'Open Sim and inspect each completed objective’s claim state before the server season cutoff. Then check Interlink records and your mailbox separately. A clear record is not proof that the Sim reward was already claimed.']], links: [wrap],
  },
  'aniimo-prismatic-energy': {
    revision: '2026-12-04',
    replace: {'Keep event boosts separate': ['Keep historical event bonuses separate', 'Earlier Vein Abundance notices describe 50% regional Energy growth after picking Veinfruit and increased Nova Stage appearance probability in the first three weekend Nurture actions in designated areas. Those earlier phase conditions do not establish the same bonus for every Season 2 phase. Use the dated December preview for the new schedule and inspect the updated event rules for its actual bonuses.']},
    title: 'Aniimo Prismatic Energy: Season 2 Prismana Dates and Areas',
    intro: 'For Season 2 Prismana, match the announced date and paired event areas below, then check the exact form in the client. Regional Prismatic Energy carries over from Season 1; a limited event target is separate from a permanent habitat or guaranteed spawn.',
    description: 'Find the announced Scrubbit, Jartillary, Stashix and Stromp Prismana windows, paired event areas and the regional Energy that carries into Season 2.',
    decision: {title: 'Which Season 2 Prismana phase should I plan for?', headers: ['Announced dates', 'Featured target', 'Whisperwake Isles / Breezy Plains areas'], rows: [
      ['December 11–13, 2026', 'No named exclusive (slash in preview)', 'Tidehaze Isle / Forest of Falling Stars'],
      ['December 14–20, 2026', 'Prismana Scrubbit', 'Rosy Mirelands / Nimbus Fields'],
      ['December 21–27, 2026', 'Prismana Jartillary', 'Tidehaze Isle / Zephyrus Landbridge'],
      ['December 28, 2026–January 3, 2027', 'Prismana Stashix', 'Sunset Shoals / Argent Strait'],
      ['January 4–10, 2027', 'Prismana Stromp', 'Frostbound Reaches / Beast Fang Ridge'],
      ['January 11–20, 2027', 'Prismana Carnival', 'Inspect the event screen for the active target and area'],
    ], note: 'December 3 official preview, reviewed December 4. Dates only: no published hours, timezone or exact odds. These are event areas, not permanent habitat or capture-coordinate records.'},
    extra: [
      ["Season 2 Vein Abundance calendar: plan one phase at a time", "Use the phase table above to pick one dated target. The preview says season-exclusive Prismana are available in Whisperwake Isles and Breezy Plains and can be attracted by nurturing the ecosystem in either listed area during Vein Abundance. January 11–20 is labeled Prismana Carnival; the preview gives no precise hours, timezone or exact odds."],
      ["Scrubbit: choose the event form rather than a Rainfall assumption", "Prismana Scrubbit is announced for December 14–20 at Rosy Mirelands / Nimbus Fields. The Basic and Rainfall Wiki pages also list Rosy Mirelands, but neither supplies the event form’s combat data. Open the Scrubbit guide to compare those two reviewed forms; their shared habitat does not turn a regular encounter into a verified Prismana catch."],
      ["Jartillary: plan the December 21–27 phase", "The paired event areas are Tidehaze Isle / Zephyrus Landbridge. The preview says to nurture the ecosystem in either area during Vein Abundance to attract the season-exclusive Prismana. Confirm the active event form and its requirements in the client; no exact offering recipe, threshold or guaranteed attempt count is published."],
      ["Stashix: the calendar crosses into January", "Prismana Stashix is scheduled December 28, 2026–January 3, 2027 at Sunset Shoals / Argent Strait. Do not stop planning at December 31 or infer a permanent habitat from this limited event pairing. Check which area is accessible on your account and the event screen before spending resources."],
      ["Stromp: a later January target", "Prismana Stromp is scheduled January 4–10, 2027 at Frostbound Reaches / Beast Fang Ridge. It is a later phase, not a December 10 opening-day reward. The preview does not publish its type, skills, stats, exact coordinates or evolution requirements; those fields need a separate form-specific source."],
      ["Four island Prismana previews are not four identical unlocks", "The preview names Prismana Squashel, Eklue, Wavwal and Strean and says to nurture the Whisperwake ecosystem to attract Prismana. That overview does not publish each species’ food recipe, threshold or coordinate. Match the active phase and exact form in the updated client before spending resources; an Eklue Basic habitat record is not a verified Prismana route."],
['Regional Energy survives the season rollover', 'The December 2 wrap-up says Prismatic Energy in each region carries into Season 2. Prismana Aniimo that have already spawned but remain uncaught also carry over. This is a persistence rule, not a guarantee that a new surge, exact species or particular form will appear. Keep a note of your region and existing map marker before maintenance.']],
    faq: [['Does Season 2 reset my regional Prismatic Energy?', 'The December 2 wrap-up says regional Prismatic Energy and already spawned uncaught Prismana Aniimo carry over. It does not announce a guaranteed new spawn or publish exact odds.']], links: [preview, ['Scrubbit Basic and Rainfall comparison', '/aniimo/scrubbit/'], wrap, ['Full season carry-over checklist', '/guides/aniimo-season-2/']],
  },
  'aniimo-known-issues': {
    title: 'Aniimo Known Issues: December Fixes, Crashes and Reward Bugs',
    description: 'Check dated fix status for quests, Return to Idyll tickets, Egg Heist and Homeland: December 1 / November 27 entries and unconfirmed platform symptoms.',
    intro: 'The refreshed official known-issues page displays December 2, 2026, with fix sections dated December 1 and November 27. Match your symptom to the dated entry; these are official fix claims, not independent tests on every device. Earlier platform cases and the reporting workflow remain below.',
    source: fixesSource,
    checked: '2026-12-03',
    sourceType: 'December 2 official issue notice with December 1 / November 27 sections; older platform records linked separately',
    remove: ['Read historical notices by date'],
    extra: [
      ['December 1: quests and marking', 'The dated fix section covers interaction with Jack during Song of Memory and completion of Lumin Marking: Dragon’s Vision. After updating, retry the specific step once. If it persists, record quest stage, server, platform, build and the failed interaction rather than assuming every quest bug shares the same cause.'],
      ['December 1: gameplay improvements', 'The notice reduces guards when uncovering a Prismatic Ancient Relic in Sanctum, shortens the Nighttime Gathering turn-in cooldown, and stops deployed Giant Magmarex yielding Magmarex Eggs of the same size class. No exact guard count, cooldown duration or blanket breeding shutdown is published.'],
      ['November 27: returning-player rewards', 'The earlier section lists fixes for using the Double-Cost Ticket (7 Days) from Return to Idyll Daily Quests, refreshing those Daily Quests and claiming some survey rewards. Record the exact ticket and quest state if a similar symptom remains; a published fix is not a promise that every reward issue is resolved.'],
      ['November 27: other specific fixes', 'The entry also covers Egg Heist messages, Anii-lytics display, Fast-Growing Agave mutation, incorrect insufficient-item messages during outfit dyeing, Face / Makeup Preset changes when the affected makeup look is applied, and Lunara skill visuals. Distinguish display errors from item loss before reporting.'],
    ], links: [fixes],
  },
  'return-to-idyll': {
    extra: [['Check the November 27 ticket and task fixes', 'The known-issues notice refreshed December 2 includes a November 27 fix for using Double-Cost Ticket (7 Days) from Return to Idyll Daily Quests and for Daily Quest refresh. Update, check the exact ticket’s remaining validity and retry once. This is a dated fix claim; the notice does not extend every ticket or reset your personal return-event closing time.']], links: [fixes, ['Dated fix list and reporting checklist', '/troubleshooting/aniimo-known-issues/']],
  },
  'aniimo-multiplayer': {
    intro: 'Aniimo has separate Spar, Egg Heist Team Mode and Holo-Battle activities. The December 2 wrap-up announces closure of the Egg Heist PvP test after Season 1 for further development; do not read the old test rules as a confirmed Season 2 opening schedule.',
    extra: [['Egg Heist PvP closes; other modes have separate rules', 'The developers plan further work on PvP maps, rules and balance and give no full-release date. The notice retains existing Team Mode maps alongside new ones and adds Season 2 drops. It does not announce closure of Spar. Holo-Battle Interlink separately closes its screen after Season 1 and reopens in Season 2; previous-period unclaimed rewards are mailed.']], links: [wrap, ['Mode-specific season cutoff', '/mechanics/egg-heist-rules/']],
  },
};
export function applyDecemberReview(topic) {
  const review = decemberReviews[topic.slug];
  if (!review) return;
  const {extra = [], links = [], faq = [], remove = [], replace = {}, revision = '2026-12-03', ...changes} = review;
  const primary = ['aniimo-known-issues', 'return-to-idyll'].includes(topic.slug) ? fixesSource : rolloverSource;
  if (topic.source && topic.source !== primary && !(topic.links || []).some(([, href]) => href === topic.source)) {
    topic.links = [...(topic.links || []), ['Earlier guide source and rules', topic.source]];
  }
  Object.assign(topic, changes, {updated: revision, checked: revision, source: primary,
    sourceType: primary === fixesSource ? 'December 2 official issue notice; December 1 / November 27 fix sections, reviewed December 3' : 'Season settlement refreshed December 3; dated December 3 preview linked where used; earlier mechanics retain their sources', playerWorkflow: true});
  topic.points = [...extra, ...(topic.points || []).filter(([title]) => !remove.includes(title) && !extra.some(([added]) => added === title)).map(point => replace[point[0]] || point)];
  topic.faq = [...faq, ...(topic.faq || []).filter(([question]) => !faq.some(([added]) => added === question) && !(topic.slug === 'aniimo-holo-battle' && question === 'Is Holo-Battle Interlink permanently open?') && !(topic.slug === 'aniimo-known-issues' && question === 'Is every item in the October 29 issue list still active?'))];
  topic.links = [...links, ...(topic.links || []).filter(([,href]) => !links.some(([,url]) => url === href))];
  // This check date covers the newly linked notice, not independent gameplay retesting.
}
