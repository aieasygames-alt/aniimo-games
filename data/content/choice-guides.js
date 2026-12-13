// Official-source decision aids reviewed 2026-11-28; no current-client rankings.
export const choiceReviewDate = '2026-11-28';
const wiki = 'https://wiki.aniimo.com';
const sources = [
 ['Bubbeep Basic form', `${wiki}/item/009/basic-form/300301`],
 ['Coraliz Basic form', `${wiki}/item/002/basic-form/300301`],
 ['Geoclaw Basic form', `${wiki}/item/025/basic-form`],
 ['Somniwing Prismana form', `${wiki}/item/030/prismana-form`],
];
const workflow = [
 ['Choose a job before a name', 'Decide whether the encounter needs HP recovery, more skill energy, BREAK pressure, damage or a traversal ability. A role label identifies a category; it does not prove that every skill serves the same job.'],
 ['Match the exact form', 'The candidate cards use the reviewed form printed beside each name. A different form can change elements or skills. Listed variants are not a verified evolution sequence, and a Wiki-local number is not a universal identity.'],
 ['Test an affordable change', 'Compare the skill condition, EP cost and target restriction with your current party. Try one change in the same encounter before committing scarce upgrade materials; no damage simulation or live-client performance test was used for this guide.'],
];
const makeChoice = (slug, title, description, intro, points, links = []) => ({
 slug, title, description, intro, checked: choiceReviewDate, updated: choiceReviewDate,
 points, links, faq: [
  ['Are these S-tier rankings?', 'No. These are role- and form-based comparisons from reviewed official records. Candidate order follows the site database, not measured strength. There is no tested universal best Aniimo here.'],
  ['How should I choose between the candidates?', 'Match the exact form and skill conditions to your encounter, then compare EP use, recovery needs, availability and your existing team. Check the linked official source before spending upgrade materials.'],
 ],
});
export const reviewedChoiceTopics = [
 makeChoice('best-starter-aniimo', 'Best Starter Aniimo: Early-Game Selection Guide',
  'Choose an early-game Aniimo by available form, recovery, mobility and skill conditions, without mistaking database order for a starter ranking.',
  'Start with a form you can actually obtain and a job your current party cannot do. This guide does not confirm a fixed starter-selection roster or guarantee that every listed candidate is available in the opening area.', [
   ['Fix the first obstacle', 'For travel, inspect the specific pathfinding field rather than assuming a combat role provides swimming or flight. Bubbeep Basic lists Swim Lv. 1; Somniwing Prismana lists Fly Lv. 2, but its reviewed page supplies no habitat or early unlock route. Flight alone does not make it an accessible starter recommendation.'],
   ['Use recovery with its conditions', 'Bubbeep Basic provides a movable healing area and a shield wave. At 10 Bubble Energy, the next skill is enhanced; the 24% caster-max-HP heal specifically applies to Grass-type Aniimo in Energy Full. Coraliz Basic instead has mark-based Energy recovery. If HP loss is the problem, those effects are not interchangeable.'],
   ['Separate exploration from upgrade commitment', 'A habitat listing gives a region to investigate, not a guaranteed spawn coordinate. Check your Aniilog and current encounter requirements before planning a detour or investing materials in a form that you cannot yet obtain.'],
   ...workflow.slice(1),
  ], [...sources, ['First-hour guide', '/aniimo-first-hour-guide/'], ['Recovery comparison', '/guides/aniimo-healing-vs-regen/']]),
 makeChoice('best-fire-aniimo', 'Best Fire Aniimo: Roles and Skill Comparisons',
  'Compare reviewed Fire and dual-element Fire Aniimo by DPS or BREAK role, EP cost, skill conditions, habitat access and exact combat form.',
  'Fire is an element, not a single party job. The list includes reviewed forms with Fire in either element slot, including Fire / Dark Inferlupa; it does not rank them by damage.', [
   ['Compare within the job you need', 'A Fire DPS and a Fire BREAK candidate solve different problems. Read the role and the displayed skill text together. A high Power label is not measured damage per second: costs, charge time, target count and conditional effects can change the result.'],
   ['Inspect the trigger', 'For each Fire candidate, open its official form source and check whether its skill needs a successful dodge, a debuff, a charge or an energy state. The card excerpts preserve the source wording so a conditional bonus is not presented as permanent.'],
   ['Keep dual typing visible', 'Inferlupa Basic is Fire / Dark and BREAK. Filtering only an exact single-element label would omit it. Dual typing does not establish an effectiveness multiplier or guarantee suitability for every Fire recommendation.'],
   ...workflow.slice(1),
  ], [['Element guide', '/aniimo-elements/'], ['BREAK and control', '/guides/aniimo-break-and-control/']]),
 makeChoice('best-support-aniimo', 'Best Support Aniimo: Utility and Team-Fit Guide',
  'Compare Support-tagged Aniimo by practical team utility, distinguishing buffs, crowd control, HP healing, shields and energy recovery across forms.',
  'This candidate list uses the official Support role label. Heal and REGEN have their own roles, so use the recovery guide as well when the real problem is survivability or running out of energy.', [
   ['Name the missing utility', 'Read whether the skill gathers enemies, changes a damage condition, provides protection or restores HP. Support-tagged candidates do not all deliver the same effect, and an effect may be restricted to a particular element, target count or trigger.'],
   ['Do not extend self effects to the whole party', 'Check the recipient written in each skill. A self shield or a buff gained by the caster is not automatically a team shield or team buff. The skill excerpts below retain that distinction.'],
   ['Check recovery outside this label', 'Bubbeep is Heal; Coraliz Basic and Somniwing Prismana are REGEN. Coraliz recovers Energy through its mark, while Somniwing increases teammates’ EP recovery along a path. Neither role name alone establishes a blanket HP heal.'],
   ...workflow.slice(1),
  ], [...sources.slice(0,2), sources[3], ['Healing versus REGEN', '/guides/aniimo-healing-vs-regen/'], ['Heal candidates', '/best-healer-aniimo/']]),
 makeChoice('best-dps-aniimo', 'Best DPS Aniimo: Damage-Role Selection Guide',
  'Compare reviewed DPS Aniimo by form, skill costs, conditional damage and the recovery or BREAK support their party needs.',
  'The candidates below have the reviewed DPS role. This is a damage-role comparison, with no measured clear-time ordering or PvP tier claim.', [
   ['Read the full damage condition', 'A listed Power value is only one field. Check whether the skill spends additional EP while charging, consumes a debuff, needs a successful dodge or changes with energy state. Compare under the same target and resources before calling one option stronger.'],
   ['Make the rest of the party functional', 'If your damage option waits for energy, inspect recovery skills before adding another DPS. If an encounter needs BREAK pressure, compare the relevant BREAK mechanics rather than treating the DPS label as a substitute. Healing, energy and BREAK can solve different reasons for a slow or failed clear.'],
   ['Separate modes and patches', 'Record form, client build, encounter, loadout and whether the test is PvE or PvP. The October 27 notice says fair Egg Heist PvP restricts loadouts and Held Items and balances Aniimo stats; results from that mode should not be generalized into an unrestricted-world ranking.'],
   ...workflow.slice(1),
  ], [['October 27 official notice', 'https://aniimo.com/newslist/detail/100244'], ['Recovery planning', '/guides/aniimo-healing-vs-regen/'], ['Held Items', '/topics/aniimo-carried-items/'], ['BREAK and control', '/guides/aniimo-break-and-control/']]),
 makeChoice('best-healer-aniimo', 'Best Healer Aniimo: HP Recovery and Shield Guide',
  'Compare Heal-tagged Aniimo, Bubbeep healing and shielding triggers, team eligibility limits and the combat difference between HP recovery and REGEN.',
  'The candidate list uses the Heal role, not every creature with a healing skill. Some Support-tagged forms also restore HP, so a role filter is a starting point rather than a complete list of all healing effects.', [
   ['Bubbeep: preserve the Grass condition', 'Ripples of Floating Duckweed heals allies in a movable area for 12% of the caster’s max HP. In Energy Full, healing on Grass-type Aniimo increases to 24%. Do not assume a 24% heal for every recipient or base it on the recipient’s max HP. The Wiki time wording is incomplete, so no precise healing-per-second figure is calculated here.'],
   ['Shielding is a separate decision', 'Baa Bubble Wave shields allies along its path for 7% of the caster’s max HP for 10 seconds, increased to 14% in Energy Full. Bubble Energy reaches Energy Full at 10 and enhances the next skill. Positioning and which skill consumes that state matter; these are published conditions, not a tested rotation.'],
   ['Check affinity and patch context', 'November 12 adds Affinity improvements to named skills for Heal Aniimo and Swoleshroom, with per-Aniimo daily and weekly limits. November 26 records a healing-radius fix for “Help! Gracewing!”. Neither notice supplies a complete healer ranking or proves every form was affected identically.'],
   ['When HP is not the bottleneck', 'Coraliz’s mark recovers Energy; Somniwing Prismana improves EP recovery along a path. Those REGEN examples address skill energy and should not be advertised as direct substitutes for a missing HP heal.'],
  ], [sources[0], ['November 12 official notice', 'https://www.aniimo.com/newslist/detail/100298'], ['November 26 official notice', 'https://www.aniimo.com/newslist/detail/100312'], ['Recovery comparison', '/guides/aniimo-healing-vs-regen/'], ['Affinity guide', '/guides/aniimo-affinity/']]),
 makeChoice('aniimo-tier-list', 'Aniimo Tier List: Role and Form Comparison Guide',
  'Use a source-based Aniimo comparison by DPS, BREAK, Heal, REGEN and Support, with exact form conditions instead of unsupported S-tier scores.',
  'There is no current-client, mode-specific strength ranking verified on this site. Use the role guides and the reviewed examples below to select a testable party change; their order is not a tier score.', [
   ['DPS and BREAK answer different questions', 'DPS identifies a damage role. BREAK identifies a separate role: Geoclaw Basic deals 35% extra BREAK only against targets with more than five Ice Debuff stacks, meaning at least six. That condition does not establish a universal damage bonus or a best boss-killer ranking.'],
   ['Separate HP, shields and energy', 'Bubbeep Basic has healing and shielding, with Grass-only enhanced healing. Coraliz Basic recovers Energy from its mark; Somniwing Prismana raises EP recovery for teammates along its light-wave path. Compare the missing resource before using a generic support slot.'],
   ['Keep control limitations', 'Somniwing Prismana’s Hypnotic Spores sleeps a target for up to five seconds, but damage removes sleep and Grass-type Aniimo are immune. A planned uninterrupted five-second damage window would misread the skill.'],
   ['What a future ranking must show', 'A reproducible ranking needs the exact form, mode, patch, loadout, upgrade state, target and repeated comparison results. Official skill descriptions support conditional planning, but not invented clear times, universal best teams or S/A/B scores.'],
  ], [...sources, ['DPS guide', '/best-dps-aniimo/'], ['Fire guide', '/best-fire-aniimo/'], ['Support guide', '/best-support-aniimo/'], ['Healer guide', '/best-healer-aniimo/'], ['Early choices', '/best-starter-aniimo/']]),
];
export function choiceCandidates(topic, entries) {
 const eligible = entries.filter(item => item.status === 'Confirmed' && item.review);
 const filter = {
  'best-fire-aniimo': item => item.elements.includes('Fire'),
  'best-support-aniimo': item => item.role === 'Support',
  'best-dps-aniimo': item => item.role === 'DPS',
  'best-healer-aniimo': item => item.role === 'Heal',
 }[topic.slug];
 if (filter) return eligible.filter(filter);
 const exampleIds = ['bubbeep','coraliz','geoclaw','somniwing','emberpup','chirpi'];
 return eligible.filter(item => exampleIds.includes(item.id));
}
const makeGuide = (slug, title, description, intro, points, faq) => ({
 slug, title, description, intro, points, faq, playerWorkflow: true,
 checked: choiceReviewDate, updated: choiceReviewDate,
 links: [...sources, ['Coraliz Rainfall form', `${wiki}/item/002/rainfall-form/300301`], ['November 26 recovery fix', 'https://www.aniimo.com/newslist/detail/100312'], ['Healer candidates', '/best-healer-aniimo/'], ['Role comparison', '/aniimo-tier-list/'], ['Compare forms', '/compare/aniimo/'], ['Party shortlist', '/team-builder/']],
});
export const decisionGuideTopics = [
 makeGuide('aniimo-healing-vs-regen', 'Aniimo Healing vs REGEN: Choose HP, Shields or Energy',
  'Compare Bubbeep healing and shields, Coraliz mark-based Energy recovery and Somniwing Prismana EP support with their exact conditions.',
  'Start with the resource that is failing. Losing HP, losing a shield and waiting for skill energy are different problems even when players describe all three as needing more support.', [
   ['If the party loses HP', 'Bubbeep Basic is Grass / Water, Heal. Ripples of Floating Duckweed heals allies inside a movable area for 12% of the caster’s max HP. Energy Full increases healing on Grass-type Aniimo to 24%. Keep both the caster-HP scaling and recipient-element condition; the source’s incomplete time wording does not support a calculated healing-per-second comparison.'],
   ['If a shield is the intended tool', 'Baa Bubble Wave damages enemies and grants allies along its path a 10-second shield equal to 7% of the caster’s max HP, or 14% in Energy Full. The trait adds 1 Bubble Energy every four seconds in battle and 3 each time a skill damages a target; 10 enhances the next skill. Aim the path and choose the next enhanced effect deliberately.'],
   ['If Coraliz is running out of energy', 'Coraliz Basic is Rock / Water, REGEN. Coral Spike Growth marks a target for six seconds. On removal, each recorded Earth-damage instance adds 0.8 Energy to the caster, up to 24. Its entry trait restores 4 EP per Earth-type teammate, with a 15-second cooldown. These are Energy/EP effects, not descriptions of HP healing or unconditional party-wide Energy recovery.'],
   ['If teammates need sustained EP support', 'Somniwing Prismana is Wind / Grass, REGEN. Ethereal Light Wave costs 0 EP, absorbs projectiles and increases EP recovery by 24% for teammates along its path for 20 seconds. That is a recovery-rate increase, not an instant 24-EP grant or a 24% HP heal. No habitat or acquisition route is established on the reviewed form page.'],
   ['Check the form and the observed failure', 'Coraliz Rainfall changes typing from Basic Rock / Water to Rock; the form name alone does not confirm a weather unlock. In a test, record who received the effect, their element, the skill, energy state and positioning. Change one variable before attributing the outcome to a role label. The November 26 notice also records a Coraliz mark-removal Energy fix; that is an official fix record, not an independent client retest.'],
  ], [['Does REGEN always mean HP healing?', 'No. The reviewed Coraliz and Somniwing Prismana skills concern Energy or EP recovery. Read the individual skill rather than translating every REGEN label into a heal.'], ['Does Bubbeep heal everyone for 24%?', 'No. The increased 24% caster-max-HP healing is stated for Grass-type Aniimo in Energy Full. The regular displayed healing is 12%.'], ['Does Somniwing restore 24 EP instantly?', 'No. Ethereal Light Wave increases EP recovery rate by 24% for teammates along its path for 20 seconds.']]),
 makeGuide('aniimo-break-and-control', 'Aniimo BREAK and Control: Stacks, Sleep and Positioning',
  'Read Geoclaw’s six-stack BREAK condition, tunneling limits and Somniwing Prismana sleep restrictions before planning a control sequence.',
  'BREAK, freezing, sleep and movement protection have different conditions. This guide turns the reviewed Geoclaw Basic and Somniwing Prismana descriptions into encounter checks without claiming a tested combo or boss ranking.', [
   ['Geoclaw needs at least six Ice stacks', 'Frostbite Sunder applies Ice Debuff through basic attacks and deals 35% extra BREAK to targets with more than five stacks. More than five means at least six. The wording does not give a general 35% damage increase, a guaranteed stagger or permission to use another element’s debuff.'],
   ['Use the relevant Ice skill', 'Ice Spikes costs 20 EP, lists 60 Power and freezes for 2.5 seconds; it can be used while tunneling and then dashes forward out of the ground. Icy Gravel Dance costs 20 EP, lists 67 Power and moves an Ice Storm forward while building Ice Debuff until it hits a wall or target. Frost Slam costs 15 EP, lists 40 Power and creates a five-second ice wall. Plan direction and obstacles instead of treating these as interchangeable buttons.'],
   ['Tunneling has a counter', 'Tunnel continuously consumes stamina and grants immunity to ranged attacks, but pound skills can knock Geoclaw into the air. It is not universal invulnerability. The reviewed Basic page lists no habitat, so its cave description does not establish a catchable cave route.'],
   ['Sleep is broken by the next damage', 'Somniwing Prismana’s Hypnotic Spores costs 20 EP, lists 28 Power, prevents action for up to five seconds and describes 25% increased damage taken. Damage removes sleep and Grass-type Aniimo are immune. Coordinate the next hit; do not plan five seconds of uninterrupted attacks under sleep or assume the damage increase persists after sleep ends.'],
   ['Separate the setup from the test result', 'Before testing a sequence, record the target’s element, Ice stack count, exact form, remaining EP/stamina and attack order. The published text does not establish boss immunity rules, a shared control-resistance formula or guaranteed chained crowd control. If the mechanic does not trigger, check those conditions before spending more upgrades.'],
  ], [['Does Geoclaw need five Ice stacks?', 'It needs more than five, meaning at least six, for the published 35% extra BREAK condition.'], ['Can I attack a sleeping target for five seconds?', 'Damage removes Somniwing Prismana’s sleep, and Grass-type Aniimo are immune. The five seconds is not a guaranteed uninterrupted damage window.'], ['Is tunneling immune to all attacks?', 'No. Geoclaw’s description specifies ranged attacks, continuous stamina use and vulnerability to pound knock-ups.']]),
];
// Exact form text is shared by the comparison table and static tool fallback.
export const comparisonFields = [
 ['Official local number', item => item.no], ['Reviewed form', item => item.sourceForm],
 ['Elements', item => item.elements.join(' / ')], ['Role', item => item.role],
 ['Listed habitats', item => item.habitats?.join(', ') || 'No habitat listed'],
 ['Pathfinding', item => item.pathfinding || 'Not listed'], ['Mobility', item => item.mobility || 'Not listed'],
 ['Trait', item => item.ability], ['Displayed skills', item => item.skills.map(([name, text]) => `${name}: ${text}`).join('\n\n')],
 ['Source review', item => item.review?.checked || 'Not reviewed'],
];
export function selectedAniimo(search, entries, limit) {
 const ids = [...new Set((new URLSearchParams(search).get('ids') || '').split(','))];
 return ids.map(id => entries.find(item => item.id === id && item.status === 'Confirmed' && item.review)).filter(Boolean).slice(0, limit);
}
export function compareSelectionPath(entries) {
 const ids = entries.slice(0,4).map(item => item.id).join(',');
 return `/compare/aniimo/${ids ? `?ids=${ids}` : ''}`;
}
export const choiceHub = {
 title: 'Best Aniimo: Find the Right Role and Form',
 description: 'Choose an Aniimo guide by early-game needs, Fire typing, DPS, Support or healing, then compare exact reviewed forms and skill conditions.',
 intro: 'Use the encounter problem to choose a guide. These comparisons cover reviewed official records; there is no tested universal best Aniimo or measured tier order here.',
 points: [
  ['Taking too much damage?', 'Start with the healer and recovery guides. Check HP versus shield effects, caster-HP scaling, recipient elements and whether an enhanced state is required. REGEN can describe energy recovery rather than HP healing.'],
  ['Skills keep running out of energy?', 'Compare Coraliz Basic’s mark-based Energy recovery with Somniwing Prismana’s EP recovery path. Those examples have different recipients and triggers; adding another DPS does not by itself solve the energy condition.'],
  ['Need BREAK or crowd control?', 'Read the stack threshold, control removal and target immunity. Geoclaw needs at least six Ice Debuff stacks for its extra BREAK; Somniwing Prismana sleep ends on damage and does not affect Grass-type Aniimo.'],
  ['Choosing a form to invest in?', 'Compare the form source, listed habitat and skill costs with what you can obtain now. No exact evolution sequence, universal active-party size or guaranteed capture route follows from these candidate lists.'],
 ],
 faq: [['Which Aniimo is best?', 'No universal winner has been tested here. Choose the missing party job, compare the exact reviewed forms and check skill conditions in the relevant guide.'], ['Are the guides based on a live tier-list test?', 'No. They interpret linked official descriptions and dated notices; candidate order is not measured strength.']],
};
