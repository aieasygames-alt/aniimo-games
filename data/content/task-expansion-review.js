// Source-based task flows, revised December 1. This module is resolved into
// deferred topic bodies by topicContentPlugin; it is not a gameplay test log.
const oct = 'https://aniimo.com/newslist/detail/100244';
const nov = 'https://www.aniimo.com/newslist/detail/100312';
const mid = 'https://www.aniimo.com/newslist/detail/100298';
const faq = 'https://aniimo.com/newslist/detail/100089';
const table = (title, rows, note) => ({title, headers: ['Your goal or symptom', 'Check', 'Action / limit'], rows, note});
const officialNote = 'Decision aid based on the dated official notice, re-read December 1, 2026. Follow the current client if its rules have changed; no account or gameplay testing is claimed.';
export const taskExpansionReviews = {
 'whisperwake-isles-unlock': {
  decision: table('Whisperwake entry: find the first unmet gate', [
   ['Character is below Level 50', 'Character level, not RV or Aniimo level', 'Continue the current story and eligible progression. An island map link does not bypass the level gate.'],
   ['Level 50 reached but title is below Wayfarer III', 'Title Promotion and Elite Training journal', 'Work through the named promotion requirement before treating the island as unavailable.'],
   ['Level and title match, but island quest is absent', 'Breezy Plains: A New Journey completion', 'Finish the prerequisite; the notice says eligible players then automatically receive A Song from the Sea.'],
   ['Earlier main story is locked at Rainbow of the Ground', 'Level 45 and Wayfarer II', 'Resolve these earlier requirements separately from the later island gate.'],
   ['Whisperwake Elite Training chapter one is done, but promotion stops', 'Chapter of Breezy chapter six', 'The notice directs you back to finish that chapter. At Grade I Trailblazer, resume Chapter of Whisperwake promotion.'],
   ['All requirements appear complete', 'Quest names, client build, character level and title', 'Compare A Tale of Tide and Song / A Song from the Sea wording in the notice and journal. Send the exact mismatch to support rather than repeating material spending.'],
  ], 'November 26 update, published November 23. The two quest names are preserved as written; they do not establish a localization bug.'),
  extra: ['Choose an island target after unlocking', 'Crescent Bay, Rosy Mirelands, Wildwater Gorge and Cloudreach Falls have separate published starting-area ranges. First choose a habitat-listed target, then read its exact form. Tideblossom Coast belongs to Breezy Plains in this notice; do not count it as a fifth Whisperwake area.'],
  links: [['Find a habitat-listed target','/topics/aniimo-locations/'],['Return-player eligibility','/guides/return-to-idyll/']], source: nov,
 },
 'return-to-idyll': {
  decision: table('Returning account: eligibility → personal timer → claims', [
   ['Wondering whether to return now', 'Student I + at least 14 consecutive days offline + at least 42 days since the last activation', 'All three conditions apply. Do not plan around the absence duration alone.'],
   ['Eligible login activates the event', 'Client activation date and displayed closing time', 'Record the personal deadline: 04:00 on the fifteenth day after activation. It is not a shared December 10 deadline.'],
   ['Choosing which reward to pursue', '7-Day Gift versus Return Journey task milestones', 'Claim login gifts separately; earn Reunion Tokens through the designated tasks. One Prismana Egg of Choice is listed at 1,350 tokens.'],
   ['A Double-Cost Ticket appears', 'Its own seven-day validity', 'Check the item expiry before selecting an eligible activity. The event end and ticket expiry are different timers.'],
   ['Coordinating with another returner', 'Reunion Blessing and existing new-player buff', 'The bonuses do not stack. Choose useful Companion Mode activities rather than adding returners to multiply the bonus.'],
   ['Choosing an egg reward', 'Current selection list and missing party job', 'Inspect the choices and exact-form skills first. The announcement does not establish a universal best pick or carry-over into Season 2.'],
  ], officialNote),
  extra: ['Keep a three-line return note', 'Write down your event closing time, current Reunion Token total and the next unclaimed milestone. Then choose one task that also advances your normal progression. This is an editorial planning method; no daily token yield or guaranteed completion schedule is published.'],
  links: [['Compare healing needs','/roles/heal/'],['Island progression gates','/guides/whisperwake-isles-unlock/']], source: nov,
 },
 'aniimo-affinity': {
  decision: table('Affinity: choose a method without spending only for the counter', [
   ['Want to rename one Aniimo', 'That individual’s Affinity screen and rename requirement', 'Keep that Aniimo in Party or Home while doing other activities. The notice confirms the unlock, not its numeric threshold.'],
   ['Want the named skill benefit', 'Heal or Swoleshroom effect on the affected Aniimo', 'Do not substitute a general team damage or catch-rate bonus for these named benefits.'],
   ['Already planning Star Up or Ascension', 'Development need, material cost and remaining Affinity limit', 'Those actions grant Affinity, but the notice does not prove they are the cheapest way to raise it.'],
   ['Want active progress during normal play', 'Selected Aniimo participates in a listed activity', 'Use Pathfinder Challenges, Egg Heist or wild/Alpha battles as appropriate for your progression. Gain per action is not published.'],
   ['Affinity stops increasing', 'Individual daily and weekly limit indicators', 'Check both before repeating fights or spending materials. The source does not establish that changing activities bypasses a cap.'],
  ], 'November 12 update, published November 9 and re-read December 1. No numeric gain cap, reset time or rename threshold is inferred.'),
  extra: ['Separate the individual from the party', 'The published limits apply to each Aniimo. When comparing two sessions, record which individual was present, the activity and both limit indicators. A party replacement changes the subject of the comparison; it does not prove that the first individual’s progress reset.'],
  links: [['Challenge versus Rematch','/guides/aniimo-pathfinder-challenge/'],['Development gates','/topics/aniimo-evolution-list/']], source: mid,
 },
 'aniimo-homeland-guide': {
  decision: table('Homeland: check the unlock before changing the layout', [
   ['Cannot enter Magical Wonder Night tasks', 'RV Level 10 and Act Seven: Festivals of Astra', 'Check RV level rather than character level. The listed Home season ends December 10 at 03:59 in each server zone.'],
   ['Want the largest RV or another RV skin', 'RV Level 16', 'November 26 lowers this gate; an older guide using a higher requirement can be out of date.'],
   ['Want Glow Scooter', 'RV Level 20 reward, then Social Panel → Vehicles', 'Claim the level reward first. It is a different gate from the RV model/skin unlock.'],
   ['Scheduling crop work', 'Current rain and crop state', 'Rain waters automatically after November 26. Inspect the crop before assigning extra watering work.'],
   ['Finished a furniture set, but see no reward', 'Home Index collection reward screen', 'Check collection and claim state directly. November 26 lists a missing reward-dot fix; no dot is not proof that no reward exists.'],
   ['Considering limited Resource Exchange stock', 'Home Shop listing and item limit before December 2 at 03:59 in your server zone', 'Inspect what is available and its cost. This deadline is separate from the Home season end.'],
  ], 'Europe UTC+0, Americas UTC−4 and APAC UTC+8 use their own listed wall clocks. October 27, November 12 and November 26 notices re-read December 1.'),
  extra: ['Test a layout against one job', 'Before applying a shared blueprint, check the required furniture and your available stock. Walk the crop, storage and task-claim interactions you use most, then change one placement. This checks convenience; it does not establish an optimal production rate or justify buying every missing decoration.'],
  links: [['Index rewards explained','/topics/aniimo-aniilog/'],['Persistent Home bugs','/troubleshooting/aniimo-known-issues/']], source: nov,
 },
 'aniimo-holo-battle': {
  decision: table('Holo-Battle: use the reward screen for the activity you cleared', [
   ['Want an activity without the Interlink weekly window', 'Holo-Battle Sim; Trailblazer I required', 'Sim is listed as permanently open after the October update. Check stage and Trial difficulty for the corresponding reward.'],
   ['Want a solo Interlink path', 'Trailblazer I and current weekly activity window', 'Left, middle and right are independent instances with solo, team and matchmaking options.'],
   ['A clear did not increase the total as expected', 'Highest recorded stars on each independent path', 'Compare path records; repeating the same result is not evidence of additional total stars.'],
   ['Stars recorded, but reward missing', 'Current phase’s manual star-reward claim screen', 'Claim there. A recorded clear is not an automatic claim. If it fails, record phase, path and client build.'],
   ['Collected a Gizmo or Alpha transformation', 'Sim Training Index', 'Inspect Training Index rewards, not Aniilog or the Interlink star screen.'],
   ['Planning a weekly session', 'Interlink Thursday 04:00 to Monday 03:59 as written', 'The notice’s line has no timezone. Check the live server activity clock; do not silently substitute UTC+8.'],
  ], officialNote),
  extra: ['Choose a repeat for its actual purpose', 'Separate first-clear rewards, Trial weekly rewards, Training Index progress and Interlink phase stars before repeating a stage. The notice does not give a complete payout table, so inspect the current objective and remaining claim before deciding a repeat is worthwhile.'],
  links: [['Choose a missing party role','/guides/aniimo-healing-vs-regen/'],['Other reward indexes','/topics/aniimo-aniilog/']], source: oct,
 },
 'aniimo-pathfinder-challenge': {
  decision: table('Pathfinder map marker: first clear, Rematch or practice?', [
   ['Map shows Challenge', 'Selected target and current completion state', 'Use the target screen and recommendation to prepare for that encounter.'],
   ['Map shows Rematch', 'Higher-difficulty marker', 'Recheck the selected challenge rather than assuming it is another untouched first-clear target.'],
   ['Rematch completed, but Elite opponent is still available', 'Repeat eligibility versus additional rewards', 'Further Elite challenges are allowed without additional rewards. Repeat for practice, not an assumed loot reset.'],
   ['Want Affinity at the same time', 'Participating Aniimo and its daily/weekly limits', 'Pathfinder Challenges are a listed method; rewardless repeats do not establish unlimited Affinity.'],
   ['Marker count differs from completion count', 'Current build, target state and map count', 'November 12 lists a fix. If still reproducible after updating, report all three rather than treating every marker as uncleared.'],
  ], officialNote),
  extra: ['Prepare around the failure you observed', 'If the target defeats you, first identify HP loss, exhausted EP or an unmet BREAK condition. Compare the relevant role guide and exact-form skill descriptions, then retest the selected encounter. This is a diagnostic sequence, not a tested winning team for every Pathfinder.'],
  links: [['Affinity methods and limits','/guides/aniimo-affinity/'],['BREAK conditions','/guides/aniimo-break-and-control/']], source: oct,
 },
 'aniimo-prismatic-energy': {
  decision: table('Prismatic Energy: which world should you inspect?', [
   ['Lucky / superLucky while visiting a friend', 'Your own world’s Energy', 'The October rule credits your world. Do not use only the host’s display to decide whether it counted.'],
   ['Prismana Flow triggers during the visit', 'Return to your world, then open its map', 'The notice places the visible spawned Aniimo on your own map after returning.'],
   ['Comparing Energy from two visits', 'Regional Gold Badge Prismatic Resonance effect', 'It also applies to Lucky / superLucky and Nurture Energy in another world. The notice publishes no universal amount.'],
   ['Following a Vein Abundance route', 'Designated phase, region, Student II gate and server clock', 'The temporary Veinfruit growth bonus is separate from normal Energy credit. Do not apply it to every region permanently.'],
   ['An Orb is available but the target has no unlocked Prismana form', 'Exact item and target eligibility', 'The general Orb rule requires an already unlocked form. An Energy trigger is not an Orb-unlock instruction.'],
  ], officialNote),
  extra: ['Record the transition, not just the final map', 'For a missing-spawn report, note whether you were visiting, which trigger appeared, whether you returned home and which map you opened. Keep any event phase separate. This makes the world-credit rule testable without assuming a guaranteed species, exact surge odds or an infinite farming loop.'],
  links: [['Current location and event distinctions','/topics/aniimo-locations/'],['Orb and progression restrictions','/topics/aniimo-evolution-list/']], source: oct,
 },
 'aniimo-aniilog': {
  decision: table('Which Index owns your missing reward?', [
   ['Aniimo research progress', 'Aniilog / Index research rewards', 'Use its one-tap claim function. Do not wait for every research reward to arrive by mail.'],
   ['Collected a Home crop mutation', 'Home crop Index', 'Inspect the crop record and current season objective rather than the creature research screen.'],
   ['Completed a furniture set', 'Home Index collection reward', 'Open the reward directly; a missing notification dot can be a display issue mentioned in November 26.'],
   ['Collected Sim Gizmos, random events or Alpha transformations', 'Holo-Battle Sim Training Index', 'These are Training Index objectives, not Interlink phase-star claims.'],
   ['Earned Interlink stars', 'Current phase manual star-reward screen', 'Claim there after comparing independent path records. Aniilog one-tap claiming does not collect this reward.'],
  ], 'Source distinctions from October 27, November 12 and November 26 notices; re-read December 1.'),
  extra: ['Make a missing-reward report specific', 'Record the Index name, task or collection name, completion state, claim state and exact reward. If already claimed but not visible, record the item name and the inventory screen checked. Avoid repeatedly claiming unrelated systems to diagnose one missing reward.'],
  links: [['Holo-Battle claims','/guides/aniimo-holo-battle/'],['Home tasks and unlocks','/guides/aniimo-homeland-guide/']], source: oct,
 },
 'aniimo-carried-items': {
  decision: table('Before re-contracting or packing a loadout', [
   ['Want to change an existing contract', 'Contracted target item and Mark of the Strong', 'Read the confirmation cost and result before spending. The notice confirms re-contracting, not a universal price or guaranteed best result.'],
   ['Old inventory has regional Mark names', 'Current merged item description', 'October 27 removes regional distinctions. Check the current item rather than following an old region-specific farming plan.'],
   ['Choosing Breathbinder Sash, Riftbreaker Goggles or Omenbone Flute', 'Current individual tooltip and intended recipient', 'The notice names additions but does not give their full effects. No best-user ranking is established here.'],
   ['Entering the fair Egg Heist PvP test', 'Mode preparation screen and test rules', 'Published rules prohibit configured equipment loadouts and carried items and balance deployed stats. Do not spend to create a gear advantage for that test.'],
   ['Entering Team Mode or another battle activity', 'That activity’s current item rules', 'Do not extend the fair-test prohibition to every mode. Prepare only after checking the selected mode.'],
  ], officialNote),
  extra: ['Use a stop point before confirming', 'Read the exact item, current contract, displayed material quantity and intended mode together. If any is unclear, leave the confirmation screen without spending and check the tooltip or support guidance. The announcement supplies no refund rule for an unwanted re-contract result.'],
  links: [['Egg Heist mode rules','/mechanics/egg-heist-rules/'],['Party skill comparisons','/compare/aniimo/']], source: oct,
 },
 'aniimo-locations': {
  decision: table('Find a location without confusing habitat, form and event', [
   ['Know a creature name', 'Exact reviewed form on its detail page', 'Use that form’s habitat field. A name match does not confirm every variant in the same place.'],
   ['Know a region but not a target', 'Habitat directory below', 'Open the filtered database for all matching reviewed records, then choose a target by skill or party need.'],
   ['Target is part of Vein Abundance', 'Phase dates, designated area and server zone', 'Treat it as a temporary event appearance, separately from the Basic-form habitat.'],
   ['Detail page has no habitat', 'Source-listed absence of location data', 'Do not turn flavor text, flight or tunneling into a catch route. Check the current Aniilog for further evidence.'],
   ['Community pin differs from the Wiki area', 'Form, live encounter conditions and marker layer', 'A pin can help planning but does not override the exact form’s evidence or prove a permanent spawn.'],
  ], 'Habitat directory is generated from the site’s matched form records. Original record review dates remain on detail pages; this is not a December 1 spawn survey.'),
  extra: ['Keep four different place names separate', 'A promotional region, a Wiki habitat, a community-map filter and an event location can use different labels. Use the habitat directory for the reviewed record; use the six region guides for their supported planning tools. The six guides are not the game’s complete world-region count.'],
  links: [['Map tools and name search','/map/'],['Island access requirements','/guides/whisperwake-isles-unlock/'],['Prismatic Energy worlds','/guides/aniimo-prismatic-energy/']], source: oct,
 },
 'aniimo-best-settings': {
  decision: table('Settings diagnosis: change one thing for the symptom you have', [
   ['Buttons are hard to reach on mobile', 'Control-area margin adjustment', 'Move one frequently used area, then try catching, traversal and combat. No universal sensitivity or layout preset is tested here.'],
   ['Actions arrive late only in multiplayer', 'Function Menu network status during the symptom', 'Record the server and connection state before changing graphics. A network delay and a frame-rate problem are different measurements.'],
   ['Stutter appears even alone', 'Device, client build and reproducible scene', 'Retest the same scene after one available graphics change. Requirements are not a guaranteed FPS benchmark.'],
   ['Galaxy S25 Ultra or console shows an old reported issue', 'Exact affected operation and November 26 fix wording', 'The fixes are scoped to specific situations. Update and retest that operation; do not assume every performance problem is fixed.'],
   ['Controller does not connect', 'Exact model, OS and connection type', 'Use the compatibility guide. Rearranging touch controls does not establish controller support.'],
  ], 'November 12 and November 26 controls/network changes re-read December 1. This is an editorial test method, without device performance measurements.'),
  extra: ['Keep a small comparison log', 'Write the device and OS, game build, scene, solo/multiplayer state and the one setting changed. Compare the same action before changing another setting. If there is no repeatable improvement, return that setting to its previous value; do not copy a preset whose hardware and build are unknown.'],
  links: [['Official requirement matrix','/topics/aniimo-system-requirements/'],['Controller model restrictions','/topics/aniimo-controller-support/']], source: nov,
 },
 'aniimo-download-not-available': {
  decision: table('Install failure: choose the branch before repairing files', [
   ['Store page or install button is missing', 'Official store destination, store country, signed-in account and device', 'Use the official download hub. Repairing a local launcher does not resolve a store-country or device eligibility message.'],
   ['Windows will not run the client', '64-bit Windows 10 or later plus current hardware requirements', 'The support FAQ excludes Windows 7/8 and all 32-bit systems. A newer OS alone does not establish adequate hardware.'],
   ['Launcher is still updating local files', 'Displayed percentage, disk activity and exact error', 'The FAQ explains that local resource checks can make the progress appear paused. Do not delete the installation only because the bar stops briefly.'],
   ['Update remains stuck at 94%', 'Official FAQ’s specific 94% branch', 'Launcher Settings → Quick Repair, then restart the launcher. Record any remaining error instead of repeatedly reinstalling.'],
   ['Game files exist on another drive', 'Launcher Settings → Choose another folder', 'Locate the existing installation. A moved folder does not by itself mean your account progress was deleted.'],
   ['PS5 refuses the selected installation storage', 'PS5 internal SSD rule', 'The FAQ permits installation on the internal SSD. Do not apply this console instruction to a PC drive problem.'],
   ['Installation works, but login shows a different character', 'Original account and original server', 'Switch to the cross-save diagnostic path. File repair cannot merge server progress.'],
  ], 'Official PC/console FAQ published September 14 and re-read December 1. Instructions are platform-specific; current installer space and errors take precedence over old storage figures.'),
  extra: ['Report the stage that actually fails', 'Record platform, OS, official installer/store used, free space, exact percentage or error, and whether files already exist. Include whether Quick Repair changed the result. Do not include passwords, login codes or full private account details in a public bug report.'],
  links: [['Official download destinations','/download/'],['Missing character checks','/topics/aniimo-cross-save/'],['Post-install crashes and known fixes','/troubleshooting/aniimo-known-issues/']], source: faq,
 },
};
export function applyTaskExpansionReview(topic) {
 const review = taskExpansionReviews[topic.slug];
 if (!review) return;
 topic.decision = review.decision;
 topic.points.push(review.extra);
 topic.updated = '2026-12-01';
 topic.playerWorkflow = true;
 const additions = [["Decision-flow official source", review.source], ...review.links];
 const hrefs = new Set((topic.links || []).map(([, href]) => href));
 topic.links ||= [];
 for (const link of additions) if (!hrefs.has(link[1])) {topic.links.push(link); hrefs.add(link[1]);}
 if (topic.slug === 'aniimo-download-not-available') {
  // Keep the specific stuck-at-94% repair branch consistent with the FAQ.
  const point = topic.points.find(([title]) => title === 'Download stuck or space warning');
  if (point) point[1] = 'Check the target drive and the current installer’s requested space, including temporary extraction space. Local resource checks can pause the progress bar. For an update that remains stuck at 94%, the September FAQ directs Launcher Settings → Quick Repair, then restarting the launcher. Record a persistent percentage/error; historical storage figures are not a universal footprint for the current build.';
 }
}
