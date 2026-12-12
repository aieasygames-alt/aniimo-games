// Editorial target choices from the existing matched Basic-form habitat records.
// A purpose-based shortlist is not a tested capture route or a strength ranking.
export const regionTaskGuides = {
 'mistwoods': {
  intro: 'Choose a Mistwoods target by the missing job in your party: direct healing, Grass EP support or elemental-matchup damage. The habitat list below links the reviewed forms; it does not promise a spawn at a fixed pin.',
  title: 'Mistwoods: healing, Grass support or matchup damage?',
  targets: [
   ['skippy', 'Direct healing', 'Healing Water distinguishes the ally heal from the caster’s own recovery. Its Water Spirit cost reduction requires water terrain; the region name alone does not satisfy that condition.'],
   ['leafy', 'Grass EP support and Turf', 'Vitality Blooms targets Grass-type teammates within its field. Select it for a compatible party and positioning, not as an unconditional refill for every element.'],
   ['emberpup', 'Damage against a countered element', 'Scorching Flames requires an elementally countered target. A habitat association does not guarantee that every enemy in the region activates the trait.'],
  ],
  steps: ['Choose the missing party job and open the corresponding exact-form guide.', 'Use The Mistwoods habitat record rather than assuming the promotional creature list is a spawn list.', 'Open the external Mistwoods map with one target layer, then check the live encounter.'],
 },
 'echoback-landing': {
  intro: 'Echoback Landing has reviewed Basic-form damage and BREAK options. Start with the target’s trigger, and keep the temporary Prismana Glameep event separate from the permanent habitat records below.',
  title: 'Echoback Landing: compare the condition before travelling',
  targets: [
   ['celestis', 'Skill-to-basic-attack damage window', 'Grand Sorcerer adds basic-hit damage for five seconds after a skill. Plan around that short window rather than the DPS label alone.'],
   ['susuta', 'Party-dependent BREAK', 'Appeal requires an opposite-sex Susuta family member in the party on entry. The source names that condition; the site does not infer a complete family or evolution chain.'],
   ['shelly', 'Water-terrain or absorption damage', 'Tidal Heart increases Water damage in water terrain or after water absorption for ten seconds. Being in a coastal-themed region is not permanent uptime.'],
  ],
  steps: ['Select a Basic-form target below for its actual combat condition.', 'If following Prismana Glameep, check the Vein Abundance phase and server time on the locations guide.', 'Filter the external Echoback map to that form or activity; a temporary appearance does not add a permanent Basic habitat.'],
  eventNote: 'The October 27 notice lists Prismana Glameep in Crescent Bay / Echoback Landing for November 23 04:00–November 30 03:59, and the scheduled forms return November 30 04:00–December 7 03:59. Each server uses its published zone: Europe UTC+0, Americas UTC−4, APAC UTC+8. This is a dated event listing, not a guaranteed individual spawn.',
 },
 'sea-of-flowers': {
  intro: 'Choose between Turf-dependent damage, cleansing/healing or Dark-resistance reduction in the reviewed Sea of Flowers records. Floral scenery does not establish a weather requirement or make every flower-themed species a habitat match.',
  title: 'Sea of Flowers: choose the effect your party can use',
  targets: [
   ['iris', 'Turf-dependent damage', 'Disco Aniimo gives its Damage Amp while on Turf. Dance Power is gained per skill hit without extra gain for hitting multiple targets; do not treat a crowd as instant full stacks.'],
   ['flutternym', 'Cleansing and healing tools', 'Purifying Dance removes nearby teammate debuffs and then raises their EP recovery rate. Healing Dance is a separate area heal; compare which problem you are solving.'],
   ['dewy', 'Dark-resistance reduction', 'Dangerous Fragrance reduces a damaged target’s Dark Resistance by 12% for twenty seconds. This supports the relevant damage type, rather than increasing all elemental damage.'],
  ],
  steps: ['Select damage, cleanse/healing or resistance support before choosing a catch target.', 'Use the exact Basic-form source and its listed habitat, not the promotional regional artwork.', 'Check current access and the encounter in the client before following a marker. This guide supplies no tested collection loop.'],
 },
 'blitzwood': {
  intro: 'Blitzwood is not only an electric-creature search. Its reviewed habitats include BREAK, switch support and healing options. Compare the actual skill condition before investing in a target.',
  title: 'Blitzwood: resource window, switch support or healing?',
  targets: [
   ['bolty', 'Critical-hit resource window', 'Power Sustain needs six skill critical hits, then gives a shield and reduced EP costs while blocking UP gain for six seconds. Its BREAK role does not turn this into a permanent BREAK-efficiency bonus.'],
   ['chirpi', 'Family-scoped switch support', 'Band Member restores 20 EP to the next Chirpi family member switched in, at most once every twenty seconds. It is not a refill for any arbitrary replacement.'],
   ['flutternym', 'Debuff removal and area healing', 'Compare Purifying Dance with Healing Dance instead of selecting only by the Heal role label. Both recipient positioning and the selected action matter.'],
  ],
  steps: ['Choose the task first; the habitat list includes more than Lightning forms.', 'Compare Bolty and Blazen exact-form skill options if their shared trait fits your party.', 'Open one Blitzwood map layer and confirm the live target. No day/night restriction is inferred from the woodland theme.'],
 },
 'forest-of-falling-stars': {
  intro: 'Forest of Falling Stars has reviewed damage, healing, BREAK and support records. Use those habitat matches to choose a target; a star-themed description does not prove rarity, weather or a special encounter schedule.',
  title: 'Forest of Falling Stars: damage window, healing or Wind support?',
  targets: [
   ['stellarys', 'Post-skill basic-hit damage', 'Grand Sorcerer gives a five-second window after using a skill. Compare its listed attacks with Celestis rather than assuming the shared trait makes their full kits identical.'],
   ['skippy', 'Healing with a terrain cost condition', 'Healing Water provides ally healing and a separate caster recovery. Water Spirit requires water terrain; the habitat entry is not proof the condition is always active.'],
   ['eko', 'Debuff-triggered Wind support', 'Judgment Storm grants team Wind damage after applying a debuff. Sonar Attack applies Weakness Mark on its final hit; Arc Strike’s stun requires that mark.'],
  ],
  steps: ['Pick the party job and exact reviewed form before opening a map.', 'For Eko versus Eklue or Celestis versus Stellarys, compare skill conditions as well as the shared trait.', 'Treat the community marker as a planning aid. No rare-spawn timer or weather trigger has been verified for this route.'],
 },
};
