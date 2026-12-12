// Editorial interpretation of the exact form records reviewed November 30.
// These are decision checks, not tested rotations or performance rankings.
export const skillDecisions = {
  nimbi: {
    checked: '2026-12-03', sources: [["Official Nimbi Basic", "https://wiki.aniimo.com/item/017/basic-form"], ["Official Nimbi Rainfall", "https://wiki.aniimo.com/item/017/rainfall-form"]],
    title: 'Which Nimbi skill should consume Shrouded in Mist?',
    points: [
      ["Basic versus Rainfall: typing changes, displayed stats do not", "Re-read December 3: Basic is Wind / Support with Crescent Bay, Nimbus Fields and The Argent Strait habitats. Rainfall is Wind / Lightning / Support and lists only Nimbus Fields. Both display HP 80, ATK 84, BREAK 43, M.DEF 82, P.DEF 69, REGEN 93, Fly Lv.1, Puff Up and the same three listed combat skills. Rainfall is not a demonstrated increase to these combat stats. Its water-absorption overview supplies no exact transformation procedure or rain-only spawn rule."],
      ['Spend the state on the effect you need', 'The published trait says a skill consumes Shrouded in Mist. Do not plan as though one ready state enhances Cloud Orb, Thunder Bolt and Cloud Shield together. Check that the state is ready before choosing the next action.'],
      ['Cloud Shield changes both strength and time', 'The listed enhanced shield rises from 15% to 18% of max HP, while the duration changes from 20 to 30 seconds. That is 3 percentage points more capacity and 10 seconds more duration, not an 18% increase to all defensive stats. The stamina-consumption reduction also changes from 15% to 18%.'],
      ['Damage and control answer different needs', 'Cloud Orb lists an enhanced explosion equal to 180% Might. Thunder Bolt instead lists a 120% Might explosion and 5 seconds of Paralysis. Those conditional descriptions do not establish total DPS, enemy susceptibility or a universal best choice.'],
      ['Build-up is not a timed rotation', 'The trait names basic attacks and time off field as stack sources and requires four stacks. The source does not establish a tested loop here. Observe the actual state indicator rather than assuming every skill or swap is enhanced.'],
    ],
  },
  helion: {
    title: 'Helion: Solar Halo and Ring of the Golden Sun are different checks',
    points: [
      ['Track the next enhanced skill', 'Solar Grace grants Solar Halo every four basic attacks and enhances the next skill. Choose the effect before spending it: EP recovery, a faster Holy Roar stack setup, or the additional control on Holy Storm answer different problems.'],
      ['Separate the Ring requirement', 'Light Bombardment names Ring of the Golden Sun for its 30% damage increase. The innate Helios’ Judgment explicitly grants that Ring. Do not assume that the similarly themed Solar Halo alone satisfies the Ring condition.'],
      ['Read the EP difference literally', 'Sun-Kissed restores 20 EP and gains another 5 EP with Solar Halo, for 25 EP in the stated enhanced case. That is an extra resource effect, not evidence that this zero-cost action is always the best use of the state.'],
      ['Do not convert a combat transformation into an unlock guide', 'Helios’ Judgment describes evolving into Soleon during combat and a Damage Amp lasting until leaving combat. It does not publish a permanent roster-evolution requirement or prove that all other bonuses can be multiplied together.'],
    ],
  },
  lunara: {
    title: 'Lunara: Fox Mark and Silver Moon Mark have different jobs',
    points: [
      ['Apply Fox Mark before relying on its condition', 'Lumin Bolts applies Fox Mark and prioritizes different targets. Moon Impact has an extra effect against a marked target. If missiles spread across several targets, do not assume one target has received every possible stack.'],
      ['Silver Moon Mark is a separate resource', 'The trait grants four stacks after a skill or Ultimate, and a basic-attack hit consumes one. This is distinct from Fox Mark on an enemy. Check the relevant effect rather than treating every mark name as the same debuff.'],
      ['Healing depends on hits', 'The trait lists 0.5% HP restoration for a qualifying basic-attack hit consuming a stack. Four such hits correspond to four listed restoration events, or 2% HP in simple addition. That calculation is not an observed healing-per-second rate and excludes misses, interruptions and other modifiers.'],
      ['Keep transformation claims within combat', 'Selene’s Judgment describes a transformation into Fennelun and a Damage Amp until combat ends. These combat effects do not establish permanent evolution, a catch requirement or a tested build ranking.'],
    ],
  },
  irisalis: {
    checked: '2026-12-03', sources: [["Reviewed Prismana skills", "https://wiki.aniimo.com/item/10001/prismana-form/1000"], ["Season settlement refreshed December 3", "https://www.aniimo.com/newslist/detail/100359"]],
    title: 'Prismana Irisalis: clone refreshes and the next discounted skill',
    points: [
      ["Continue the acquisition step you actually reached", "The settlement notice refreshed December 3 keeps Irisalis Petals for Season 2 Vow of Reunion, retains crafting of Legendary Aniipod: Irisalis, keeps unused Irisalis / Departure with the Wind pods usable, and retains an unlocked Rift with uncaught Irisalis. Check Petals, item inventory and Rift state in that order; you need not assume all progress resets. This concerns Irisalis acquisition, not proof that every form can be selected or that the same item catches Tempestra."],
      ['Check which clone is being refreshed', 'Irisalis Shadow and Florae Descent each describe a 30-second clone and their own recast reset. The Ultimate clone can coexist with the skill clone. This supports tracking the two sources separately, not assuming unlimited clones from repeated casting.'],
      ['Spend Dance Power on the intended skill', 'The trait says clone hits grant Dance Power and nine power discounts the next skill by 50% EP. Using the displayed costs, Irisalis Shadow would cost 20 rather than 40 EP, while Whirling Blossom Rain would cost 10 rather than 20. These are conditional arithmetic examples, not a measured rotation.'],
      ['Whirling Blossom Rain depends on active clones', 'Its description activates all Iris clones, so the number and remaining duration of active clones affect what is available to trigger. A button press with no surviving clones should not be treated as the same setup as two active clones.'],
      ['Keep the survival effect and form scope narrow', 'The reviewed Prismana trait describes returning to a flower when Fainted, with a once-per-180-second limit. It does not establish unlimited revival, a team-wide heal, or that Basic and other forms share these exact conditions.'],
    ],
  },
};
export function applySkillDecisions(item) {
  const guide = skillDecisions[item.id];
  if (!guide) return item;
  return {...item, ...(item.id === 'nimbi' ? {review: {...item.review, unverified: 'Transformation steps, exact capture conditions, other variants and current-client balance; Basic/Rainfall displayed combat fields compared December 3'}, sourceNote: item.sourceNote.replace('their individual combat data was not audited.', 'Basic and Rainfall displayed combat fields were compared December 3; other variants remain unreviewed.')} : {}), playerGuide: {...guide, checked: guide.checked || item.review.checked, sources: guide.sources || [['Reviewed official form', item.source]]}, updated: guide.checked || '2026-11-30'};
}
