// December 1 search-intent pass. Source observation dates are separate from publication dates.
const support = 'https://aniimo.com/newslist/detail/100089';
const systems = 'https://aniimo.com/newslist/detail/100244';
const reviews = {
  'aniimo-cross-save': {
    title: 'Aniimo Cross-Save: Link PC, Mobile, PS5 and Xbox',
    description: 'Continue Aniimo progress on the same server. Check PC/mobile login, the console first-login linking limit and PSN region before creating a character.',
    intro: 'Aniimo shares progress across platforms within the same server after eligible account linking. Different servers keep independent data. For PS5 and Xbox, the first-login linking popup is the only chance to attach an existing Aniimo Pass.',
    quickLinks: [['Official account FAQ', support], ['Missing progress help', '/troubleshooting/'], ['Choose a download platform', '/download/']],
    points: [
      ['1. Record the account and server that hold your character', 'Before opening another platform, confirm the Aniimo Pass email and the server on which your existing character lives. A working login with an empty character list can indicate a different server or account; it does not by itself prove that progress was deleted.'],
      ['2. PC and mobile: use the same account', 'Sign in with the same Aniimo account and choose the same server. Check the character before claiming rewards or creating another character. The official September 14 FAQ says progress is shared across all platforms within one server, not between different servers.'],
      ['3. Console: read the first-login popup', 'An eligible PSN or Microsoft account can be linked to an existing Aniimo Pass email account at its first-login popup. The official FAQ calls this the only chance. Skipping it registers a new Aniimo Pass and prevents later linking to a game account with an existing Pass. Do not skip the prompt expecting a universal later merge option.'],
      ['4. PS5: compare the PSN region first', 'The PS5 server is assigned from the PSN account’s registered region. Check the official country/region table against your existing character server before linking. The FAQ does not support cross-server progress sharing, so matching an email alone is insufficient.'],
      ['5. Steam beta rewards have their own exception', 'For the prior-Steam-beta account case, the FAQ permits linking an Aniimo Pass email at the Steam login prompt or later through in-game Email Link. This specific Steam instruction does not override the one-time console linking restriction.'],
      ['6. Keep purchases and matchmaking separate', 'Console pre-order packs must first be claimed by logging in on the console where purchased. Linked claimed accessories and items can be used on other platforms within the same server. Progress sharing does not by itself specify every cross-platform matchmaking pool or establish transfer rules for every paid currency.'],
      ['If the account is already wrong', 'Compare the login identity, server, platform, first-login choice and client version, then contact support_en@aniimo.com with the issue details. Do not send passwords or verification codes. No account-merge or recovery outcome is guaranteed by this guide.'],
    ],
    faq: [
      ['Does Aniimo have cross-save?', 'Yes. The official FAQ says progress is shared across platforms within the same server after eligible linking. Different servers keep independent data.'],
      ['Can I link an existing Aniimo Pass after skipping the console popup?', 'The September 14 FAQ says no: the PSN/Microsoft first-login popup is the only chance to link an existing Pass. The later Email Link option described for Steam beta accounts is a separate case.'],
      ['Why is my PS5 character missing?', 'Check the linked account and the server assigned by your PSN registered region. An empty list does not establish deletion; progress is not shared between different servers.'],
    ],
    source: support,
    links: [['Official September 14 support FAQ', support], ['Reroll and account boundaries', '/aniimo-reroll-guide/'], ['Multiplayer mode rules', '/compare/aniimo-multiplayer/']],
  },
  'aniimo-official-website': {
    title: 'Aniimo Official Website, Wiki and Download Links',
    description: 'Find aniimo.com, the official Aniimo Wiki, platform stores and dated news. Choose the right official destination for downloads, skills or Season 2.',
    intro: 'The official Aniimo game website is aniimo.com, and the official Wiki is wiki.aniimo.com. Use the main game page for platform downloads, the Wiki for an exact form’s skills, and News Center for dated update rules. Aniimo.games is an independent fan guide.',
    quickLinks: [['Official game website', 'https://www.aniimo.com/main'], ['Official Wiki', 'https://wiki.aniimo.com/'], ['Official News Center', 'https://www.aniimo.com/newslist']],
    comparison: { caption: 'Choose the official destination for your task', headers: ['Your question', 'Destination', 'What to check'], rows: [
      ['Where do I download?', 'Main game page → platform choice', 'Country, device and account; storefront visibility can differ'],
      ['What are this form’s skills?', 'Official Wiki → exact form', 'Form name, Pathfinding, Mobility and skill trigger'],
      ['Is a feature available yet?', 'News Center → full dated notice', 'Publication date, effective date and server timezone'],
      ['Where do I reserve Season 2?', 'Official version-reservation campaign', 'Campaign account and selected character; this is separate from a store wishlist'],
    ]},
    extraPoints: [['If a store link does not show the game', 'Return to the main site and choose the destination for your actual platform. Check your storefront country and device eligibility before assuming a delisting or looking for an unofficial installer. A search-result preview or an old pre-registration screenshot is not a current store availability check.'], ['Keep the website identity visible', 'The official site and this independent guide have different domains. Enter account credentials only on the intended official login flow. A community map, fan guide or repost can help explain a system, but cannot replace the original account, campaign or support destination.']],
    source: 'https://www.aniimo.com/main',
  },
  'aniimo-twine-guide': {
    title: 'Aniimo Twine Guide: Flying, Swimming, Climbing and Tunnel',
    description: 'Choose a Twine for water, cliffs or combat. Compare form-specific Fly, Swim, Climb and Tunnel examples, stamina limits and the next guide to open.',
    intro: 'Choose Twine for the obstacle in front of you: a water crossing, a cliff, a flight route or a combat mechanic. Check the exact form’s Pathfinding and Mobility fields before raising a partner; an attack animation alone does not establish a travel ability.',
    quickLinks: [['Compare Celestis and Bolty', '/compare/aniimo/?ids=celestis,bolty'], ['Map and habitat search', '/map/'], ['Twine ability details', '/mechanics/twine-abilities/']],
    comparison: { caption: 'Source-listed traversal examples; these are not speed rankings', headers: ['Task', 'Reviewed form', 'Capability and limit'], rows: [
      ['Water crossing', 'Bubbeep Basic / Piopiota Basic', 'Swim Lv.1 / Swim Lv.3; no speed or route-clear claim'],
      ['Cliff', 'Bolty Basic / Blazen Basic', 'Climb Lv.2 / Climb Lv.3, separately from High Jump'],
      ['Flight and climbing', 'Celestis Basic', 'Fly Lv.1 and Climb Lv.1'],
      ['Tunneling in combat', 'Budclaw Basic', 'Continuous stamina cost; ranged immunity, but pound skills can knock it up'],
    ]},
    extraPoints: [['Try a route before investing around it', 'First identify the missing ability, then compare the exact-form entries and check the action in your current client. Keep a stamina reserve for the return route. A higher displayed level is a capability label, not measured speed, unlimited range or proof that a locked story area can be bypassed.'], ['Move from the example to its source', 'Bolty and Blazen’s Basic Wiki pages reviewed December 1 list Climb Lv.2 and Lv.3 respectively. Celestis lists both Climb Lv.1 and Fly Lv.1. Their habitat and variant names do not establish a capture route or evolution recipe.']],
    extraLinks: [['Bolty Basic source', 'https://wiki.aniimo.com/item/045/basic-form'], ['Blazen Basic source', 'https://wiki.aniimo.com/item/046/basic-form'], ['Celestis Basic source', 'https://wiki.aniimo.com/item/005/basic-form'], ['Piopiota reviewed guide', '/aniimo/piopiota/']],
    extraFaq: [['Is High Jump the same as Climb?', 'No. Bolty and Blazen list High Jump under Mobility and Climb under Pathfinding. Read the two fields separately.'], ['Which Twine should I raise first?', 'Start with your immediate route or battle need, check an exact form’s capability and resource conditions, then try it in the client. This guide does not establish a universal fastest or best partner.']],
    source: systems,
  },
  'aniimo-evolution-list': {
    title: 'Aniimo Evolution Guide: Level 60, Ascension and Forms',
    description: 'Stuck at level 60 or 65? Check Aniimo title caps, Ascension items and Resonance, then separate evolution questions from Prismana and form variants.',
    intro: 'If leveling stops at 60, check both your title cap and the Aniimo’s Ascension requirement. Basic, Rainfall, Timberline and Prismana labels identify forms; listing those names does not establish a species evolution chain or its unlock recipe.',
    comparison: { caption: 'Diagnose the progression screen before spending materials', headers: ['What you see', 'Check this system', 'Published rule'], rows: [
      ['Cannot pass Aniimo level 60', 'Title and Ascension', 'Trailblazer II opens cap 65; post-60 leveling requires a main-element Evolution Item'],
      ['Cannot pass level 65', 'Title promotion', 'Trailblazer III raises character and Aniimo caps to 70'],
      ['Need Stellar Tier 6', 'Resonance Star Up', 'October 27 notice names Aniimo level 65'],
      ['Want Prismana Form', 'Exact Orb and target eligibility', 'Adjusted general Orb rule specifies already-unlocked Prismana Form'],
    ]},
    extraPoints: [['Example: two blockers can coexist', 'An Aniimo at level 60 can have a title cap and an Ascension requirement to resolve. Raising the title does not demonstrate that the required item has been consumed, and owning an Evolution Item does not demonstrate that your title cap is open. Read the actual blocked action before using materials.'], ['Do not match names across unrelated upgrade screens', 'Ascension, Resonance Star Up and Capability Awakening are named systems with different rules. The Wiki’s Resonance Training rows should not be treated as a substitute for every requirement in the October update. Match the system label and live-client message instead of combining two tables into an invented recipe.']],
    extraFaq: [['Does reaching level 60 guarantee a new species?', 'No. The October 27 notice describes an Ascension requirement for further leveling, not a universal species or appearance change.'], ['Are Basic and Prismana an evolution chain?', 'They are form labels. A chain and exact unlock requirements need species-specific evidence.']],
    source: systems,
  },
  'aniimo-shiny': {
    title: 'Aniimo Shiny Guide: Sparkling Hues, Rerolls and Prismana',
    description: 'Understand Aniimo’s Sparkling Hue system: individual color unlocks, duplicate reroll refunds, Hue Swap costs and how Sparkling differs from Prismana.',
    intro: 'Aniimo’s official “shiny” terminology is Sparkling Hue. It describes an individual’s color unlocks and effects. Prismana is a form label; a different color alone does not establish the Prismana form or eligibility for a form-specific photo task.',
    comparison: { caption: 'Choose the appearance action that matches your goal', headers: ['Goal', 'Action or screen', 'Important limit'], rows: [
      ['Use a hue already unlocked', 'Hue Swap', 'Spend Credits; inspect the current individual’s available hues'],
      ['Try for another hue', 'Hue Reroll / Sparkling Pigment', 'Duplicate unlocked hue returns Sparkling Sigil ×2; odds not supplied here'],
      ['Return to the initial Sparkling scheme', 'Sparkling Original', 'Available to Sparkling Aniimo, not a free conversion of every ordinary Aniimo'],
      ['Change the bound Aniipod effect', 'Use Legendary Aniipod', 'Does not change Acquired Potential; unavailable on Irisalis, Helion and Lunara'],
    ]},
    extraPoints: [['Before using Pigment', 'Check the individual, preview unlocked hues and decide whether you need a new roll or only a switch to a color you already own. Review Reroll Record before reporting a missing duplicate refund. The record covers the most recent three months; it is not a published pity counter.'], ['Photo requirements are not always active', 'The October notice’s Prismana Photo phases ended November 30 at 03:59 in each listed server zone. Those historical requirements explain form and Sparkling Type matching; they are not a promise that the same task is open on December 1. Check the current event screen before traveling or spending an appearance item.']],
    extraFaq: [['What is the Aniimo shiny rate?', 'The reviewed October 27 Sparkling Hue rules do not publish encounter odds or a pity threshold. Hue reroll refunds do not establish a wild encounter rate.'], ['Does unlocking a hue apply to every Aniimo I own?', 'The published rule applies to the same individual and says unlocks are not shared between species. Do not assume an account-wide color unlock.']],
    source: systems,
  },
  'aniimo-solo': {
    title: 'Can You Play Aniimo Solo? Modes, Levels and Rewards',
    description: 'Find solo-supported Aniimo activities, Trailblazer I Interlink requirements, level-40 Aniimo Go races and manual reward-claim checks.',
    intro: 'Yes, published activities include solo Holo-Battle Interlink paths and solo Aniimo Go challenges. Pick the activity that matches your character’s eligibility; these examples do not establish that every mode or the full progression path can be completed alone.',
    quickLinks: [['Interlink and mode rules', 'https://aniimo.com/newslist/detail/100244'], ['Current event schedule', '/events/'], ['Prepare a team', '/team-builder/']],
    comparison: { caption: 'Solo options published in the October 27 notice', headers: ['Activity', 'Requirement', 'Solo and reward check'], rows: [
      ['Holo-Battle Interlink', 'Trailblazer I', 'Each left/middle/right path can be solo; each phase’s star rewards need manual claim'],
      ['Aniimo Go', 'Character level 40', 'Solo challenge or multiplayer race; published event ends December 10 07:59 in each server zone'],
      ['Egg Heist fair PvP', 'Level 50 and Rising Egg Scout in the dated test notice', 'Three teams compete; solo Interlink access does not establish a no-fill Egg Heist option'],
    ]},
    extraPoints: [['Plan one solo session', 'Check the active activity and its entry gate, choose the path or race, inspect its current conditions, then claim any earned reward before leaving. For Interlink, track each path’s separate star record rather than expecting one path to overwrite or complete the others. This is a planning workflow, not a tested difficulty ranking.'], ['If you cannot enter', 'Read whether the client is reporting a title gate, level gate, closed event window or a mode-specific restriction. Aniimo Go’s published date uses each server’s own zone; Interlink’s recurring schedule line has no explicit timezone in the notice, so verify it on your server screen. Switching to solo does not remove the entry gate.']],
    extraFaq: [['Can I play Aniimo offline?', 'Solo support is not evidence of an offline mode. This guide verifies particular solo activity options, not offline play.'], ['What should I do after a solo Interlink clear?', 'Check the path’s star record and manually claim the phase’s earned star rewards. A clear record does not itself prove the claim was completed.']],
    source: systems,
  },
};
export function applySearchIntentReview(topic) {
  const patch = reviews[topic.slug];
  if (!patch || (topic.locale && topic.locale !== 'en')) return;
  const { extraPoints = [], extraFaq = [], extraLinks = [], ...fields } = patch;
  Object.assign(topic, fields, {
    points: [...(fields.points || topic.points || []), ...extraPoints],
    faq: [...(fields.faq || topic.faq || []), ...extraFaq],
    links: [...(fields.links || topic.links || []), ...extraLinks],
    updated: '2026-12-01', checked: '2026-12-01', playerWorkflow: true,
    sourceType: 'Focused source review December 1; original publication dates and earlier form audits remain separate',
  });
}
