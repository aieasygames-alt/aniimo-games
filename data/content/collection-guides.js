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
  return { items, label, points, faq, headline: intent?.headline, seoTitle: intent?.seoTitle, seoDescription: intent?.seoDescription, candidates: intent?.candidates, intro: intent?.intro || `Browse ${items.length} reviewed ${label} records by exact form, elements, role and source-listed habitats. Open a card for its skills and verification scope.` };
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
