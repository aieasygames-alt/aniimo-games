// Collection membership is shared by the interactive and prerendered pages.
export const collectionAuditDate = "2026-11-30";
export function collectionEntries(entries, type, value) {
  return entries.filter(item => item.status === "Confirmed" && item.review?.matched &&
    (type === "element" ? item.elements : [item[type]]).some(tag => tag?.toLowerCase() === (value.toLowerCase() === "electric" ? "lightning" : value.toLowerCase())));
}
const roleAdvice = {
  DPS: ["Read the damage trigger", "Emberpup's 25% trait bonus requires an elementally countered target; Celestis adds basic-attack damage for 5 seconds after a skill. A DPS label alone does not make either condition permanent."],
  BREAK: ["Check the BREAK condition", "Budclaw builds six Momentum stacks for its 30% efficiency window. Susuta requires an opposite-sex Susuta family member in the party on entry. Geoclaw needs at least six Ice Debuff stacks for its extra BREAK. These conditions are different."],
  Heal: ["Check healing recipients and scaling", "Bubbeep's enhanced 24% caster-max-HP heal is scoped to Grass-type recipients in Energy Full. Read each skill's recipient, area, duration and caster scaling before choosing a healer."],
  REGEN: ["Separate EP recovery from HP healing", "Coraliz's mark restores Energy to the caster; Somniwing Prismana increases teammates' EP recovery rate along the wave path. REGEN does not guarantee HP healing, an instant refill or a party-wide effect."],
  Support: ["Read the specific utility", "Chirpi can pull targets with vortex skills, but its switch trait restores 20 EP only to the next Chirpi family member, at most once every 20 seconds. Support is a broad label, not a promise of universal healing or Energy recovery."],
};
export function collectionGuide(entries, type, value) {
  if (type === "element" && value.toLowerCase() === "electric") value = "lightning";
  const items = collectionEntries(entries, type, value);
  const label = items.length ? (type === "element" ? items[0].elements.find(x => x.toLowerCase() === value.toLowerCase()) : items[0][type]) : value;
  const points = [
    ["Choose the exact form", "Each card represents the reviewed source form. A Basic-form classification does not automatically apply to Rainfall, Nighttime or Prismana variants. Listed variants do not establish an evolution sequence."],
    type === "element"
      ? ["Count both element slots", `This ${label} collection includes a reviewed form when either listed element matches. A dual-type form can appear in two element collections, so adding their counts overstates the unique roster. Coraliz Basic is Rock / Water, while its separately reviewed Rainfall form is Rock only.`]
      : roleAdvice[label] || ["Read the source scope", "This label describes the reviewed record. Check the detail page for the exact form, available evidence and unresolved fields."],
    ["Turn the list into a shortlist", "Start with the missing role or element in your party, open the exact-form guide and compare skill costs, conditions and mobility. Habitat names are travel starting points, not capture coordinates. Candidate order is database order, not a strength ranking."],
  ];
  if (type === "element" && value.toLowerCase() === "light") points.splice(2, 0,
    ["Compare Lunar and Solar triggers", "Lunara gains four Silver Moon Mark stacks after a skill or Ultimate; each basic-attack hit consumes one for extra damage and HP recovery. Helion gains Solar Halo after four basic attacks, enhancing its next skill. Both source traits give 30% final damage when not attacking with an advantageous element; this is not a complete elemental matchup chart. Their linked Basic-form pages list no habitat, and their combat transformations do not establish a permanent evolution unlock."]);
  const faq = [
    [`How many ${label} Aniimo are in this collection?`, `There are ${items.length} reviewed entries in this site's ${label} collection. This is a count of the reviewed records below, not the full official roster or every variant. Membership was audited on ${collectionAuditDate}; each card links its own dated source.`],
    [type === "element" ? `Do dual-type Aniimo count as ${label}?` : `Does the ${label} role guarantee a particular skill effect?`, type === "element" ? "Yes, when either element of the reviewed form matches. Do not apply those elements to a different variant without checking that variant's source." : "No. Read the exact form's skill descriptions, recipients, resource type and trigger conditions. A role label is not a tested build or strength ranking."],
    ["Are listed forms an evolution chain?", "No. These cards identify the reviewed form. Evolution stages, family links and exact unlock conditions require separate evidence."],
  ];
  const intent = collectionIntent[type + ':' + value.toLowerCase()];
  if (intent) {
    points.splice(0, 0, ...intent.points);
    faq.push(...intent.faq);
  }
  return { items, label, points, faq, headline: intent?.headline, seoTitle: intent?.seoTitle, seoDescription: intent?.seoDescription, candidates: intent?.candidates, decision: intent?.decision, intro: intent?.intro || `Browse ${items.length} reviewed ${label} records by exact form, elements, role and source-listed habitats. Open a card for its skills and verification scope.` };
}

// Specific decision checks for four existing collections. No strength ranking inferred.
const collectionIntent = {
  'element:lightning': {
    headline: 'Electric (Lightning) Aniimo: Skills, Roles and Locations',
    seoTitle: 'Electric Aniimo: Lightning Forms, Skills and Locations',
    seoDescription: 'Find Lightning-type Aniimo, including Bolty and Blazen. Compare their BREAK roles, Overcharged skill conditions, climbing levels and listed habitats.',
    intro: 'Looking for Electric Aniimo? The official Wiki calls the element Lightning. Start with the reviewed form, then choose the role and skill trigger you need. The cards below include matches in either element slot.',
    points: [
      ['Bolty or Blazen for Blitzwood?', 'Both Basic records list Lightning / BREAK and Blitzwood. Bolty lists Climb Lv.2; Blazen lists Climb Lv.3. Both have High Jump. These are distinct records and capabilities, not a verified Bolty evolution recipe or a fastest-travel ranking.'],
      ['Plan around Overcharged', 'Their Power Sustain trait requires six critical hits from skills, then grants a shield equal to 5% HP and reduces skill costs by 12 EP for six seconds while preventing UP gain. Blazen also has Electrified Impact’s critical-hit EP refund. Read the trigger before choosing a partner for sustained casts.'],
      ['Use classification without inventing a matchup chart', 'Lightning membership tells you the reviewed form’s element. It does not supply every weakness, resistance or enemy interaction. Open the exact skill and inspect the target in the client before spending materials on an assumed counter.'],
    ],
    faq: [['Is Electric the same as Lightning here?', 'Electric is the search term used for this collection; the reviewed official Wiki names the element Lightning. The collection uses those source classifications.']],
    candidates: ['bolty', 'blazen'],
  },
  'element:water': {
    headline: 'Water Aniimo: Healing, Swimming and Form Differences',
    seoTitle: 'Water Aniimo: Healers, Swim Skills and Form Differences',
    seoDescription: 'Compare reviewed Water Aniimo by job: Bubbeep healing, Piopiota Swim Lv.3, and Coraliz Basic versus Rainfall typing. Check exact forms and habitats.',
    intro: 'Choose Water Aniimo for the job you need: healing, a water crossing or a missing party element. A Water label alone does not guarantee swimming or healing; those capabilities come from the exact form’s published fields.',
    points: [
      ['For healing: inspect Bubbeep’s recipient', 'Bubbeep Basic’s enhanced heal in Energy Full targets Grass-type recipients and scales from the caster’s maximum HP. Water classification does not turn that restriction into a universal party heal. Open its guide before assigning it to a party with different elements.'],
      ['For a crossing: inspect Pathfinding', 'Piopiota Basic lists Swim Lv.3, while Bubbeep Basic and Coraliz Basic list Swim Lv.1. These are displayed capability levels, not measured swimming speeds or proof that every water route can be cleared. Piopiota’s reviewed page supplies no habitat, so this list does not invent one.'],
      ['For Coraliz: keep the form boundary', 'The separately reviewed Coraliz Basic record is Rock / Water; its Rainfall record is Rock only. Rainfall does not enter this Water collection merely because the Basic form qualifies. Compare the individual source records rather than transferring an element from the species name.'],
    ],
    faq: [['Can every Water Aniimo swim?', 'Water classification alone does not establish swimming. Look for the exact form’s Pathfinding entry.'], ['Why is Coraliz Basic included but Rainfall not assumed?', 'Basic lists Rock / Water; the separately reviewed Rainfall source lists Rock only. Collection membership follows the reviewed form.']],
    candidates: ['bubbeep', 'piopiota', 'coraliz'],
  },
  'role:dps': {
    headline: 'DPS Aniimo: Compare Damage Triggers Before Building',
    seoTitle: 'DPS Aniimo: Celestis, Flameruff and Grizbo Compared',
    seoDescription: 'Shortlist Aniimo damage dealers by trigger: Celestis after skills, Flameruff against countered targets and Grizbo in Enraged. Compare exact-form costs.',
    intro: 'A useful DPS shortlist starts with a damage condition you can activate reliably. Compare a post-skill window, elemental advantage and a Rage cycle before reading the full reviewed DPS collection below.',
    points: [
      ['Celestis: skill then basic attacks', 'Grand Sorcerer adds damage equal to 6 Might to basic-attack hits for five seconds after a skill. Star Glide’s separate recovery effect needs three hits on the same target. A moving or briefly vulnerable target can change how practical that setup is.'],
      ['Flameruff: matchup and successful dodge', 'Scorching Flames gives 25% more damage against elementally countered targets. Fire Kick’s extra effects require a successful dodge. Its role label does not make either condition permanent, so inspect the target and your ability to trigger the dodge.'],
      ['Grizbo: build Rage, then spend the window', 'At 100 Rage, Enraged gives 30% more skill damage and 25% higher REGEN rate for 20 seconds, with no further Rage gain. Claw skills can build Claw Marks during Enraged; Earthquake and Critical Hit consume marks. Compare uptime and resources instead of sorting only by displayed Power.'],
    ],
    faq: [['What is the best DPS Aniimo?', 'No universal damage ranking is tested here. Choose an exact form whose trigger, element and resource pattern fit the encounter, then compare performance under the same conditions.']],
    candidates: ['celestis', 'flameruff', 'grizbo'],
  },
  'role:break': {
    headline: 'BREAK Aniimo: Shields, Momentum and Critical-Hit Windows',
    seoTitle: 'BREAK Aniimo: Compare Tubster, Budclaw, Bolty and Blazen',
    seoDescription: 'Choose a BREAK Aniimo by its condition: Tubster while shielded, Budclaw at six Momentum stacks, or Bolty and Blazen after skill critical hits.',
    intro: 'BREAK partners do not all activate their benefits in the same way. Pick a condition your party can maintain, then check resources and the exact reviewed form before raising it.',
    points: [
      ['Tubster: maintain a shield', 'Victory Concerto gives 40% BREAK efficiency while shielded. Gale Guard creates its shield when the defensive stance ends. If the shield expires or breaks, do not keep counting the conditional efficiency bonus as permanent.'],
      ['Budclaw: reach six Momentum stacks', 'Damage builds Momentum, doubled while tunneling. Six stacks grant 30% BREAK efficiency for 20 seconds. Tunnel spends stamina and has attack-specific protection, so plan the build-up rather than assuming uninterrupted immunity.'],
      ['Bolty and Blazen: check resource timing', 'Their Lightning / BREAK labels do not mean Power Sustain is itself a published BREAK-efficiency increase. Its stated Overcharged effects are a shield, reduced EP costs and blocked UP gain after six skill critical hits. Compare those benefits with the actual efficiency windows above.'],
    ],
    faq: [['Does every BREAK trait directly increase BREAK efficiency?', 'No. Read the stated effect. Tubster and Budclaw explicitly name efficiency conditions, while Bolty and Blazen’s Power Sustain describes a shield and EP/UP changes.']],
    candidates: ['tubster', 'budclaw', 'bolty', 'blazen'],
  },
};

// Three additional role collections: select by recipient, resource and trigger.
Object.assign(collectionIntent, {
 'role:heal': {
  headline: 'Heal Aniimo: Compare Direct Healing, Cleanses and Shields',
  seoTitle: 'Heal Aniimo: Skippy, Flutternym and Bubbeep Compared',
  seoDescription: 'Choose a healer by recipient, area and trigger. Compare Skippy direct healing, Flutternym cleanse and Bubbeep enhanced Grass healing without a tier ranking.',
  intro: 'Start with the failure: missing HP, harmful debuffs or damage that a shield could absorb. These reviewed Heal forms offer different tools and conditions; they are not interchangeable just because the role label matches.',
  candidates: ['skippy','flutternym','bubbeep'],
  points: [['Check the caster and recipient separately', 'Caster max HP scaling describes the amount; the skill text identifies who receives it. Bubbeep’s enhanced Grass condition is a recipient restriction, while Skippy’s Water Spirit is a terrain-based EP-cost rule. Neither is an unconditional party-wide multiplier.']],
  decision: {
   title: 'Which healing job is actually missing?', headers: ['Need','Reviewed example','Condition to keep'],
   rows: [
    ['Direct ally healing plus self recovery','Skippy Basic · Healing Water','20 EP; ally heal is 8% caster max HP. The caster separately restores 10% max HP over five seconds. Do not add both percentages as one ally heal.'],
    ['Remove debuffs, then improve EP recovery','Flutternym Basic · Purifying Dance','20 EP; removes nearby teammate debuffs, then increases their EP recovery rate by 20% for ten seconds. This is not an instant EP grant.'],
    ['Healing area with BREAK protection','Flutternym Basic · Healing Dance','20 EP; 9% caster max HP over eight seconds. Aniimo in the area gain 40% BREAK damage reduction, not a 40% reduction to every damage type.'],
    ['Enhanced healing for Grass recipients','Bubbeep Basic · Ripples of Floating Duckweed','15 EP; movable area heal. Energy Full increases the listed heal from 12% to 24% for Grass-type recipients; the source timing wording is incomplete, so no HPS ranking is calculated.'],
   ], note: 'Skippy and Flutternym exact Basic pages re-read December 1; Bubbeep uses the separately reviewed Basic record. These are published descriptions, not measured survival or healing rankings.',
  },
  faq: [['Does a Heal label mean every skill restores HP?', 'No. Flutternym includes cleanse and shield actions; Bubbeep includes damage and shielding. Read the selected action and recipients.']],
 },
 'role:regen': {
  headline: 'REGEN Aniimo: Choose Grass EP, Self Energy or Team Recovery',
  seoTitle: 'REGEN Aniimo: Leafy, Coraliz and Somniwing Compared',
  seoDescription: 'Compare Leafy Grass EP fields, Coraliz self Energy and Somniwing Prismana team EP recovery. Keep resource type, recipient and form separate.',
  intro: 'Choose REGEN by the resource and recipient that are failing. A caster Energy refund, Grass-only EP field and team recovery-rate increase solve different problems.',
  candidates: ['leafy','coraliz','somniwing'],
  points: [['Do not rank different resources by the largest number', 'An instant EP grant, EP per second, a recovery-rate percentage and Coraliz’s named Energy return are not interchangeable units. Keep costs, recipients and timing with each value before comparing two candidates.']],
  decision: {
   title: 'Who needs which resource?', headers: ['Resource problem','Reviewed example','Trigger and limit'],
   rows: [
    ['Grass teammates need EP while staying in a field','Leafy Basic · Vitality Blooms','10 EP; restores 2.4 EP per second to Grass-type teammates within range for twelve seconds. Nearby Turf becomes Vitality Blooms for the separate Grass HP-recovery effect.'],
    ['Coraliz needs its own Energy returned','Coraliz Basic · Coral Spike Growth','Six-second mark; each recorded Earth-damage instance adds 0.8 Energy on removal, capped at 24. It is not an unconditional team EP refill.'],
    ['Allies can line up for sustained EP support','Somniwing Prismana · Ethereal Light Wave','0 EP; teammates along the wave path gain 24% increased EP recovery rate for twenty seconds. This is a rate modifier, not 24 EP or HP healing.'],
    ['The team is losing HP rather than running out of EP','Read the Heal collection','Some REGEN kits also have conditional healing, but the role itself does not guarantee it. Choose the actual skill and recipient.'],
   ], note: 'Exact-form descriptions from the site’s matched records; original source dates remain on detail pages. No rotation, uptime or infinite-energy loop has been tested.',
  },
  faq: [['Can I use Leafy’s EP field for any element?', 'The reviewed Vitality Blooms text names Grass-type teammates within range. Do not extend that effect to every element.']],
 },
 'role:support': {
  headline: 'Support Aniimo: Match Wind Buffs, Resistance Cuts and Switch EP',
  seoTitle: 'Support Aniimo: Eko, Dewy, Chirpi and Piopiota Compared',
  seoDescription: 'Select Aniimo support by its target and trigger: Eko Wind damage, Dewy Dark resistance, Chirpi family switch EP or Piopiota opposite-sex Water damage.',
  intro: 'Support is a broad role. First choose the missing effect—an elemental buff, enemy resistance reduction or a switch resource—then check whether the intended party actually qualifies.',
  candidates: ['eko','dewy','chirpi','piopiota'],
  points: [['Match the condition to your actual party', 'A Dark-resistance reduction benefits the corresponding damage type. A Wind-damage bonus is not a universal damage buff. Chirpi’s family-scoped switch effect and Piopiota’s opposite-sex condition must be checked on the intended recipients.']],
  decision: {
   title: 'Choose a support effect you can activate', headers: ['Desired effect','Reviewed example','Required check'],
   rows: [
    ['Team Wind damage','Eko Basic · Judgment Storm','Applying a debuff grants 16% Wind damage for twenty seconds. Sonar Attack applies Weakness Mark on the final hit; Arc Strike requires that mark for its stun.'],
    ['Reduce enemy Dark Resistance','Dewy Basic · Dangerous Fragrance','Dealing damage reduces the target’s Dark Resistance by 12% for twenty seconds. It is not a resistance cut to every element.'],
    ['EP on a qualifying switch','Chirpi Basic · Band Member','20 EP goes to the next Chirpi family member switched in, at most once every twenty seconds. Do not apply it to any party replacement.'],
    ['Party Water damage with a recipient condition','Piopiota Basic · Radiant Charm','16% Water damage for opposite-sex Aniimo in the party. Confirm the recipient; the Support label does not remove the condition.'],
   ], note: 'Eko and Dewy exact Basic pages re-read December 1; Chirpi and Piopiota retain their existing reviewed records. Candidate order is not a tier list or proof of shared multiplayer stacking.',
  },
  faq: [['Does the Support role always mean healing?', 'No. It includes damage buffs, resistance reductions and switch resources. Dewy and Piopiota also have healing skills, which must be read separately from their traits.']],
 },
});
