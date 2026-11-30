// Collection membership is shared by the interactive and prerendered pages.
export const collectionAuditDate = "2026-11-30";
export function collectionEntries(entries, type, value) {
  return entries.filter(item => item.status === "Confirmed" && item.review?.matched &&
    (type === "element" ? item.elements : [item[type]]).some(tag => tag?.toLowerCase() === value.toLowerCase()));
}
const roleAdvice = {
  DPS: ["Read the damage trigger", "Emberpup's 25% trait bonus requires an elementally countered target; Celestis adds basic-attack damage for 5 seconds after a skill. A DPS label alone does not make either condition permanent."],
  BREAK: ["Check the BREAK condition", "Budclaw builds six Momentum stacks for its 30% efficiency window. Susuta requires an opposite-sex Susuta family member in the party on entry. Geoclaw needs at least six Ice Debuff stacks for its extra BREAK. These conditions are different."],
  Heal: ["Check healing recipients and scaling", "Bubbeep's enhanced 24% caster-max-HP heal is scoped to Grass-type recipients in Energy Full. Read each skill's recipient, area, duration and caster scaling before choosing a healer."],
  REGEN: ["Separate EP recovery from HP healing", "Coraliz's mark restores Energy to the caster; Somniwing Prismana increases teammates' EP recovery rate along the wave path. REGEN does not guarantee HP healing, an instant refill or a party-wide effect."],
  Support: ["Read the specific utility", "Chirpi can pull targets with vortex skills, but its switch trait restores 20 EP only to the next Chirpi family member, at most once every 20 seconds. Support is a broad label, not a promise of universal healing or Energy recovery."],
};
export function collectionGuide(entries, type, value) {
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
  return { items, label, points, faq, intro: `Browse ${items.length} reviewed ${label} records by exact form, elements, role and source-listed habitats. Open a card for its skills and verification scope.` };
}
