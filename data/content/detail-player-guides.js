const patch = "https://www.aniimo.com/newslist/detail/100312";
// Exact-form player supplements. Node/SSR keeps complete data; Vite defers browser bodies.
export const detailPlayerGuides = {
  "emberpup": {
    "title": "Emberpup Basic: countered targets, dodge skills and Hustle",
    "points": [
      [
        "Choose a habitat, then verify the encounter",
        "The Basic-form page lists Nimbus Fields, The Mistwoods, The Argent Strait, Echoback Landing and Beast Fang Ridge. Use these to narrow your search in the live Aniilog. No precise coordinate, capture item or Highland/Timberline unlock is established by this review."
      ],
      [
        "Use the trait against the right target",
        "Scorching Flames increases damage to elementally countered targets by 25%. This is a conditional bonus, not a permanent increase against every enemy. Check the target and current elemental interaction before spending upgrades around it."
      ],
      [
        "Read the successful-dodge clause",
        "Fire Kick costs 0 and has 72 Power; its description adds 120% damage and a 20% damage increase for 20 seconds on a successful dodge. Pebble Kick costs 0 and has 40 Power, with 120% damage and an 8-second Lockdown on a successful dodge. Do not combine these numbers into an unverified multiplier or assume the extra effects trigger without a dodge."
      ],
      [
        "Budget Fire Bolt and travel stamina",
        "Fire Bolt costs 10, has 30 Power and applies two Fire Debuff stacks for 5 seconds; holding the button aims it. Hustle continuously consumes stamina for fast movement. Zero displayed cost on a kick does not establish that the entire kit or travel is resource-free."
      ]
    ],
    "faq": [
      [
        "Is Emberpup’s 25% damage bonus always active?",
        "No. Scorching Flames specifies elementally countered targets. The dodge skill bonuses have separate successful-dodge conditions."
      ],
      [
        "Does Emberpup Hustle consume stamina?",
        "Yes. The Basic-form description says it continuously consumes stamina. No fastest-travel ranking was tested."
      ]
    ],
    "checked": "2026-11-29",
    "sources": [
      [
        "Official Emberpup Basic form",
        "https://wiki.aniimo.com/item/001/basic-form"
      ]
    ]
  },
  "chirpi": {
    "title": "Chirpi Basic: family EP, vortex control and March",
    "pathfinding": "Fly Lv. 1",
    "points": [
      [
        "Keep the recipient restriction",
        "Band Member restores 20 EP to the next Chirpi family member switched in during battle, at most once every 20 seconds. It does not promise 20 EP to any arbitrary teammate. The trait names a family but this review does not establish an evolution chain or which other identities qualify."
      ],
      [
        "Choose what your vortex should do",
        "Leaf Tornado costs 20 and has 45 Power, pulls targets and deals 100% extra damage on successful absorption of nearby puddles. Water Tornado also costs 20 with 45 Power and deducts 4 Energy from the target per hit. That deduction is not a statement that Chirpi gains the Energy."
      ],
      [
        "Check March’s buff condition",
        "March costs 20 and displays 0 Power. It grants the March movement-series buff, restoring 0.8% max HP every second for 20 seconds; with three movement-series buffs active, all those buff effects increase by 30%. The displayed text does not promise a team-wide heal or explain a complete three-buff setup."
      ],
      [
        "Separate flight from combat utility",
        "The page lists Fly Lv. 1 under Pathfinding. It lists Nimbus Fields, The Argent Strait, Beast Fang Ridge and Blitzwood as habitats. Low-altitude flavor text is not the evidence for flight; the Pathfinding field is. Exact capture conditions and Beach/Highland form data need their own sources."
      ]
    ],
    "faq": [
      [
        "Can Chirpi fly?",
        "The reviewed Basic-form page explicitly lists Fly Lv. 1 under Pathfinding. It does not give a flight-speed ranking."
      ],
      [
        "Does Chirpi restore EP to every teammate when switching?",
        "No. Band Member specifies the next Chirpi family member switched in, with at most one trigger every 20 seconds."
      ],
      [
        "Does Water Tornado restore 4 Energy to Chirpi?",
        "Its displayed text says each hit deducts 4 Energy from the target; it does not state a transfer to Chirpi."
      ]
    ],
    "checked": "2026-11-29",
    "sources": [
      [
        "Official Chirpi Basic form",
        "https://wiki.aniimo.com/item/007/basic-form"
      ]
    ]
  },
  "budclaw": {
    "title": "Budclaw Basic: Momentum, BREAK windows and tunneling",
    "points": [
      [
        "Use both listed elements",
        "Basic Budclaw is Rock / Grass with the BREAK role. The source lists Zephyrus Landbridge, Nimbus Fields, Berylline Vale and Beast Fang Ridge. Mudflat, Beach and Bay are listed variants; their names do not establish an acquisition condition or guarantee identical typing."
      ],
      [
        "Build Momentum before the BREAK window",
        "Stealth builds Momentum when dealing damage, up to six stacks; gain is doubled while tunneling. At maximum stacks, BREAK efficiency increases by 30% for 20 seconds. This is a BREAK-efficiency window, not a universal 30% damage boost, and the source does not specify a fixed hit count to reach it."
      ],
      [
        "Tunnel with a stamina reserve",
        "Tunnel continuously consumes stamina and grants ranged-attack immunity. Pound skills can knock Budclaw into the air. Plan around the attacks you face; the description does not grant immunity to every attack or free movement underground."
      ],
      [
        "Pick an affordable damage pattern",
        "The Luminus Gust costs 10 with 35 Power and applies Earth Debuff for 5.5 seconds while dealing damage around the caster. Leaf Slash costs 10 with 40 Power and lasts 5.5 seconds. Verdant Beam costs 20 with 67 Power, aims with the camera and increases Might on consecutive hits; its final multiplier is not supplied."
      ]
    ],
    "faq": [
      [
        "How does Budclaw gain extra BREAK efficiency?",
        "Its trait builds up to six Momentum stacks. At maximum stacks, BREAK efficiency rises by 30% for 20 seconds; tunneling doubles Momentum gain."
      ],
      [
        "Is Budclaw immune to all damage underground?",
        "No. The page specifies ranged-attack immunity, continuous stamina consumption and vulnerability to being knocked up by pound skills."
      ]
    ],
    "checked": "2026-11-29",
    "sources": [
      [
        "Official Budclaw Basic form",
        "https://wiki.aniimo.com/item/023/basic-form"
      ]
    ]
  },
  "celestis": {
    "title": "Celestis Basic: skill-to-basic attacks and Star Glide EP recovery",
    "pathfinding": "Climb Lv. 1; Fly Lv. 1",
    "points": [
      [
        "Use the five-second basic-attack window",
        "Grand Sorcerer makes basic attack hits deal additional damage equal to 6 Might for 5 seconds after using a skill. A practical reading is to follow a skill with basic attacks when safe. The text does not establish stacking, a best rotation or a six-times multiplier on total damage."
      ],
      [
        "Keep Star Glide’s recovery on the caster",
        "Star Glide costs 20 with 74 Power. Hitting the same target three times increases this Aniimo’s EP recovery rate by 10% for 10 seconds. This is Celestis’s own recovery rate, not instant 10 EP, not HP healing and not a buff for the enemy hit."
      ],
      [
        "Compare the other displayed skill",
        "Shooting Stars costs 20 and has 61 Power, launching stars at a target. Both displayed skills cost 20, so read the available EP and the target’s movement before committing to repeated casts; no tested damage-per-second ranking follows from Power alone."
      ],
      [
        "Separate pathfinding and habitat evidence",
        "The Basic page lists Climb Lv. 1 and Fly Lv. 1. Habitats are Nimbus Fields, The Argent Strait, Echoback Landing and Forest of Falling Stars. These are starting regions, not precise spawn pins, and the page does not establish a fastest-flyer claim."
      ]
    ],
    "faq": [
      [
        "Does Celestis Star Glide restore EP to the enemy?",
        "No. The official text says this Aniimo’s EP recovery rate increases by 10% for 10 seconds after hitting the same target three times. It refers to Celestis."
      ],
      [
        "Can Celestis fly and climb?",
        "Its reviewed Basic-form Pathfinding lists Climb Lv. 1 and Fly Lv. 1. No relative travel speed was tested."
      ]
    ],
    "checked": "2026-11-29",
    "sources": [
      [
        "Official Celestis Basic form",
        "https://wiki.aniimo.com/item/005/basic-form"
      ]
    ]
  },
  "susuta": {
    "title": "Susuta Basic: Appeal conditions, puddles and swimming",
    "pathfinding": "Swim Lv. 1",
    "points": [
      [
        "Check the party before entering battle",
        "Appeal increases Susuta’s own BREAK efficiency by 30% for 15 seconds when entering battle if the party contains an opposite-sex Susuta family member. Cooldown is 20 seconds. It is not an unconditional team-wide bonus, and this source does not identify every eligible family member."
      ],
      [
        "Choose puddle placement or knockback",
        "Water Cannon costs 20 with 65 Power, dealing area damage and creating a puddle. Water Dash costs 20 with 74 Power and knocks targets back. A puddle may be useful when considering Chirpi’s stated puddle-absorption condition, but this particular pairing has not been tested here."
      ],
      [
        "Avoid reading a form name as a spawn rule",
        "The Basic record lists Water, BREAK, Echoback Landing and Swim Lv. 1. A Nighttime variant appears as a separate link. That link does not prove when Basic Susuta spawns or how to acquire Nighttime Susuta. Check the correct form in the live Aniilog."
      ],
      [
        "Plan the short BREAK window",
        "If Appeal’s party condition is met, prepare to act during its 15-second duration. Re-entering earlier than the 20-second cooldown is not promised to refresh it. The 30% applies to BREAK efficiency rather than all damage."
      ]
    ],
    "faq": [
      [
        "Why might Susuta’s Appeal not trigger?",
        "Check that the party has an opposite-sex Susuta family member when entering battle and that the 20-second cooldown has elapsed. The buff affects Susuta’s own BREAK efficiency."
      ],
      [
        "Where is Susuta and can it swim?",
        "The reviewed Basic-form page lists Echoback Landing and Swim Lv. 1. Exact coordinates and Nighttime-form acquisition remain unverified."
      ]
    ],
    "checked": "2026-11-29",
    "sources": [
      [
        "Official Susuta Basic form",
        "https://wiki.aniimo.com/item/049/basic-form"
      ]
    ]
  },

  bubbeep: {
    seoTitle: "Bubbeep Location in Aniimo: Crescent Bay & Swim Skills",
    seoDescription: "Find Bubbeep in the source-listed Crescent Bay habitat. Check Basic-form Swim Lv. 1, Bubble Drift, healing and the limits of exact spawn information.",
    headline: "Bubbeep Location: Crescent Bay, Swimming & Healing",
    quickAnswer: "Bubbeep’s reviewed Basic form lists Crescent Bay as its habitat and Swim Lv. 1 for pathfinding. Start with Crescent Bay in the live Aniilog; an exact spawn coordinate, time or bait requirement has not been verified here.",
    routeChecklist: [["Before traveling", "Select Bubbeep and the Basic form in the client record. Use Crescent Bay as the source-listed habitat, then confirm any current encounter conditions rather than assuming every shoreline marker is a spawn."], ["When comparing support choices", "Check whether you want the healing area or the shield. Bubble Energy enhances the next skill at 10; the result depends on the skill you use. The published descriptions do not establish an optimal rotation."]],
    relatedGuides: [["Coraliz: another Crescent Bay form comparison", "/aniimo/coraliz/"], ["Compare Bubbeep and Coraliz", "/compare/aniimo/?ids=bubbeep,coraliz"], ["Crescent Bay habitat checklist", "/map/#crescent-bay"]],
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
    seoTitle: "Coraliz Location & Forms: Basic vs Rainfall | Aniimo",
    seoDescription: "Coraliz Basic and Rainfall both list Crescent Bay and Swim Lv. 1. Compare Rock / Water vs Rock typing, Energy marks and the November 26 fix.",
    headline: "Coraliz Location & Forms: Basic vs Rainfall",
    quickAnswer: "Both reviewed Coraliz forms list Crescent Bay and Swim Lv. 1. Basic is Rock / Water, while Rainfall lists Rock only. Rainfall’s name does not establish a rain-triggered spawn or unlock method.",
    routeChecklist: [["Before planning a capture", "Choose Basic or Rainfall first. Crescent Bay is listed for both, but their shared habitat does not establish an identical encounter trigger. No weather requirement or precise capture route is verified here."], ["If Energy recovery seems broken", "Check that your client includes the November 26 update, then record whether Coral Spike Growth’s mark was removed and which form you used. Compare the exact trigger with the official fix instead of treating every low-Energy state as the same bug."]],
    relatedGuides: [["Bubbeep location and healing", "/aniimo/bubbeep/"], ["Compare Coraliz and Bubbeep", "/compare/aniimo/?ids=coraliz,bubbeep"], ["Dated fixes and support reporting", "/troubleshooting/aniimo-known-issues/"]],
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
    seoTitle: "Geoclaw Location Evidence, Ice Skills & BREAK | Aniimo",
    seoDescription: "Check what is known about Geoclaw’s location: the Basic record has no habitat. Read six-stack Ice BREAK, tunneling limits and skill details.",
    headline: "Geoclaw: Location Evidence, Ice Skills & BREAK",
    quickAnswer: "A precise Geoclaw or Alpha Geoclaw location is not verified here. The reviewed Basic record describes cave-dwelling behavior but lists no habitat. Its Ice trait grants extra BREAK only above five Ice Debuff stacks, meaning at least six.",
    routeChecklist: [["Before following an Alpha location claim", "Match the creature name and form shown in the client. This Basic-form review does not verify an Alpha spawn, named cave or coordinate; a cave-themed description alone is insufficient evidence for a route."], ["Before investing in BREAK", "Read the threshold literally: more than five stacks means six or more. Tunnel protects against ranged attacks while using stamina, but pound attacks can interrupt it. Plan around those conditions rather than assuming permanent extra BREAK or full immunity."]],
    relatedGuides: [["Search form and habitat records", "/aniimo/"], ["Compare Geoclaw and Somniwing", "/compare/aniimo/?ids=geoclaw,somniwing"], ["Region and map guides", "/map/"]],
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
    seoTitle: "Somniwing Prismana: Fly Lv. 2, Sleep & Skills | Aniimo",
    seoDescription: "Somniwing’s reviewed Prismana form has Fly Lv. 2, Wind / Grass and REGEN. Check sleep removal, EP support and which location claims remain unverified.",
    headline: "Somniwing Prismana: Flight, Sleep & Location Evidence",
    quickAnswer: "The reviewed Somniwing Prismana form lists Fly Lv. 2, Wind / Grass and REGEN. Its record does not list a habitat or verified unlock route. Hypnotic Spores sleep ends on damage and does not affect Grass targets.",
    routeChecklist: [["Before following an unlock guide", "Confirm it refers to Prismana, the form reviewed here. A region roster, artwork or a flight entry does not establish a current wild spawn, Basic-form data or Elite Training unlock requirement."], ["Before using it for control or support", "For sleep, check the target’s Grass typing and coordinate the next damaging hit. For EP support, read Ethereal Light Wave’s path requirement. Fly Lv. 2 is pathfinding; it is separate from any independently listed Mobility skill or flight-speed claim."]],
    relatedGuides: [["Compare Somniwing and Bubbeep support fields", "/compare/aniimo/?ids=somniwing,bubbeep"], ["Creature forms and source records", "/aniimo/"], ["Twine and traversal guide", "/what-is-twine/"]],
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
Object.assign(detailPlayerGuides, {
  "leafy": {
    "seoTitle": "Leafy Location: Mistwoods, Swim Lv. 2 & Turf | Aniimo",
    "seoDescription": "Find Leafy’s listed Mistwoods habitat and Swim Lv. 2. Learn which Grass teammates receive EP, how Turf helps and when Vine Entanglement stuns.",
    "headline": "Leafy Location: Mistwoods, Swim Lv. 2 & Turf",
    "quickAnswer": "Leafy Basic lists The Mistwoods, Grass / Water, REGEN and Swim Lv. 2. Its support field restores EP to Grass-type teammates in range; Vine Entanglement only stuns targets that are on grass. No exact spawn pin or capture time is verified here.",
    "pathfinding": "Swim Lv. 2",
    "title": "Leafy: practical skill and travel choices",
    "checked": "2026-12-01",
    "points": [
      [
        "Find Leafy in the correct region",
        "Start with The Mistwoods in your live Aniilog. The official Basic-form habitat supports that region; the lotus-flower description does not identify a particular pond, weather window or guaranteed encounter."
      ],
      [
        "Build around Grass teammates and field position",
        "Vitality Blooms costs 10 EP and restores 2.4 EP each second for 12 seconds to Grass-type teammates in its circular field. Nearby Turf becomes Vitality Blooms, restoring 1% HP each second to Grass teammates in range. Keep the recipient type and area restriction when comparing supports."
      ],
      [
        "Create Turf before relying on it",
        "While Leafy is off field, Power of Nature creates Turf under a teammate after that teammate casts three skills. Cyclone of Leaves also creates Turf around Leafy and along the cyclone path for 20 seconds. These are two published ways to prepare terrain, rather than a tested optimal rotation."
      ],
      [
        "Check the stun condition",
        "Vine Entanglement costs 10 EP and displays 16 Power. The three-second stun applies if the affected target is on grass. Hitting a target alone does not establish that the stun condition was met."
      ]
    ],
    "routeChecklist": [
      [
        "Before traveling",
        "Select Basic in the Aniilog, inspect The Mistwoods habitat and check the live encounter display. Swim Lv. 2 is a traversal field, separate from any independently listed Mobility skill."
      ],
      [
        "Before choosing a support",
        "Use Leafy for the listed Grass-specific recovery mechanics if they match your party. Compare a general healer if your active teammates cannot benefit from those restrictions."
      ]
    ],
    "faq": [
      [
        "Can Leafy swim?",
        "The reviewed Basic-form Wiki lists Swim Lv. 2. This is not a measured speed ranking."
      ],
      [
        "Why is Leafy not restoring my teammate’s EP?",
        "Vitality Blooms specifies Grass-type teammates within the field. Check typing and position; the published text does not promise recovery to all types anywhere."
      ]
    ],
    "relatedGuides": [
      [
        "Mistwoods habitat guide",
        "/regions/mistwoods/"
      ],
      [
        "Glameep healing and shields",
        "/aniimo/glameep/"
      ],
      [
        "Compare Leafy and Glameep",
        "/compare/aniimo/?ids=leafy,glameep"
      ]
    ],
    "sources": [
      [
        "Official Leafy Basic form",
        "https://wiki.aniimo.com/item/016/basic-form"
      ]
    ]
  },
  "eklue": {
    "seoTitle": "Eklue Location: Habitats, Fly Lv. 2 & Weakness Mark",
    "seoDescription": "Find Eklue’s Cloudreach Falls and Forest of Falling Stars habitat records. Read Fly Lv. 2, Weakness Mark timing and the conditional Arc Strike stun.",
    "headline": "Eklue Location: Habitats, Fly Lv. 2 & Weakness Mark",
    "quickAnswer": "Eklue Basic lists Cloudreach Falls and Forest of Falling Stars, with Fly Lv. 2 and the Wind Support role. Detect Weakness requires keeping the target’s weakness centered for 0.8 seconds; Arc Strike stuns only a target already affected by Weakness Mark.",
    "pathfinding": "Fly Lv. 2",
    "title": "Eklue: practical skill and travel choices",
    "checked": "2026-12-01",
    "points": [
      [
        "Choose a listed habitat",
        "The Basic record lists two habitats: Cloudreach Falls and Forest of Falling Stars. Choose the region available to you, then check the client encounter record. A habitat entry does not identify a precise coordinate or guarantee a spawn."
      ],
      [
        "Apply the mark deliberately",
        "Detect Weakness costs 0 EP and shows 0 Power. Center the target’s weakness for 0.8 seconds to apply Weakness Mark, reducing CRIT resistance by 12% for 20 seconds. The description is a targeting requirement, not an automatic debuff on every nearby enemy."
      ],
      [
        "Separate the mark from the stun",
        "Arc Strike costs 10 EP and displays 20 Power. Its 2.5-second stun requires Weakness Mark on enemies hit. Tactical Kick instead costs 20 EP, displays 45 Power and slows the target by 30% for 10 seconds before returning Eklue to its initial position."
      ],
      [
        "Use the Wind support window",
        "Judgment Storm increases the whole team’s Wind damage by 16% for 20 seconds when Eklue applies a debuff. This is a Wind-damage bonus, not a promise of increased damage for every element or permanently stacked buffs."
      ]
    ],
    "routeChecklist": [
      [
        "Before investing",
        "Check whether your team actually uses Wind damage and whether you can reliably center the weakness. These notes interpret the Wiki; no best-build or damage benchmark was tested."
      ],
      [
        "Before planning travel",
        "Fly Lv. 2 is listed under Pathfinding. No independent Mobility entry or flight-speed ranking is established by this review."
      ]
    ],
    "faq": [
      [
        "Why does Eklue’s Arc Strike not stun?",
        "The published stun requires the enemy hit to have Weakness Mark. Detect Weakness applies that mark after the weakness remains centered for 0.8 seconds."
      ],
      [
        "Is Eklue listed in Blitzwood?",
        "The reviewed Basic habitat field lists Cloudreach Falls and Forest of Falling Stars. The earlier Blitzwood association is not supported by that field."
      ]
    ],
    "relatedGuides": [
      [
        "Forest of Falling Stars route guide",
        "/regions/forest-of-falling-stars/"
      ],
      [
        "Gracewing Wind support",
        "/aniimo/gracewing/"
      ],
      [
        "Compare Eklue and Gracewing",
        "/compare/aniimo/?ids=eklue,gracewing"
      ]
    ],
    "sources": [
      [
        "Official Eklue Basic form",
        "https://wiki.aniimo.com/item/032/basic-form"
      ]
    ]
  },
  "gracewing": {
    "seoTitle": "Gracewing Skills: Healing, Cleanse & Fly Lv. 1 | Aniimo",
    "seoDescription": "Compare Gracewing’s healing, cleanse, shields and delayed Phantomfly EP. Check Fly Lv. 1, Cloak mobility and the limits of current location evidence.",
    "headline": "Gracewing Skills: Healing, Cleanse & Fly Lv. 1",
    "quickAnswer": "Gracewing Basic is a Wind healer with Fly Lv. 1 and Luminous Prowl Cloak mobility. Its kit offers different healing, debuff-removal, shielding and EP tools. The reviewed Basic page lists no habitat, so a precise capture route is not established.",
    "pathfinding": "Fly Lv. 1",
    "title": "Gracewing: practical skill and travel choices",
    "checked": "2026-12-01",
    "points": [
      [
        "Choose healing or BREAK protection",
        "Healing Dance costs 20 EP and heals the entire team for 9% of caster max HP over eight seconds. Aniimo within its warm-wind area also gain 40% BREAK damage reduction. That reduction is not described as 40% protection from all HP damage."
      ],
      [
        "Choose the appropriate cleanse",
        "Purifying Dance removes all debuffs on surrounding teammates, then increases their EP recovery rate by 20% for 10 seconds once debuffs are removed. Phantom Dance describes removing caster debuffs and an off-field appearance that removes debuffs from the active teammate. These descriptions have different recipients."
      ],
      [
        "Wait for Phantomfly and touch it",
        "Phantomfly costs 20 EP and restores 20 EP to teammates that touch it after a three-second delay. At most two Phantomflies can exist simultaneously. Simply placing one does not promise an immediate team-wide refill."
      ],
      [
        "Distinguish shields, Cloak and flight",
        "Wind of Regeneration gives allies in the target area a 12%-of-caster-max-HP shield for 20 seconds. Luminous Prowl enters Cloak; Fly Lv. 1 is a separate Pathfinding entry. Neither establishes the location or unlock requirements of Flowerfield, Nighttime or Timberline forms."
      ]
    ],
    "routeChecklist": [
      [
        "Before building",
        "Decide whether your problem is debuffs, HP recovery, BREAK pressure or EP. Compare the exact skill recipient and positioning requirement instead of treating all support skills as interchangeable."
      ],
      [
        "Before following a location claim",
        "Ask for the exact form and reproducible encounter evidence. The Basic page’s missing habitat does not prove Gracewing is unobtainable, nor does a variant name identify its spawn."
      ]
    ],
    "faq": [
      [
        "Can Gracewing fly?",
        "The Basic record lists Fly Lv. 1. Luminous Prowl is separately listed as Cloak mobility."
      ],
      [
        "Why did Phantomfly not restore EP immediately?",
        "The description requires a three-second delay and teammates touching the Phantomfly. There can be at most two at once."
      ]
    ],
    "relatedGuides": [
      [
        "Glacy healing comparison",
        "/aniimo/glacy/"
      ],
      [
        "Eklue Wind support",
        "/aniimo/eklue/"
      ],
      [
        "Compare Gracewing and Glacy",
        "/compare/aniimo/?ids=gracewing,glacy"
      ]
    ],
    "sources": [
      [
        "Official Gracewing Basic form",
        "https://wiki.aniimo.com/item/029/basic-form"
      ]
    ]
  },
  "glacy": {
    "seoTitle": "Glacy Skills: Healing, Freeze & Swim Lv. 2 | Aniimo",
    "seoDescription": "Read Glacy Basic’s Water / Ice healer kit: water-terrain EP savings, team healing, freeze and Glimmer Shot. Swim Lv. 2 is confirmed; location is not.",
    "headline": "Glacy Skills: Healing, Freeze & Swim Lv. 2",
    "quickAnswer": "Glacy Basic is a Water / Ice healer with Swim Lv. 2. Water Spirit reduces skill EP costs by 16% while in water terrain; Healing Water and Glimmer Shot provide different team benefits. No habitat is listed on the reviewed Basic page.",
    "pathfinding": "Swim Lv. 2",
    "title": "Glacy: practical skill and travel choices",
    "checked": "2026-12-01",
    "points": [
      [
        "Check terrain before expecting cheaper skills",
        "Water Spirit reduces the EP cost of all skills by 16% while Glacy is in water terrain. It is conditional, rather than a permanent discount or a statement that all Water teammates receive the discount."
      ],
      [
        "Separate ally healing from self-healing",
        "Healing Water costs 20 EP. The description restores allies’ HP equal to 8% of caster max HP, and restores the caster’s own HP equal to 10% of max HP over five seconds. Do not combine them into an 18% heal for every teammate."
      ],
      [
        "Choose control or team damage support",
        "Ice Orb costs 10 EP and applies Frozen for 2.5 seconds. Glimmer Shot also costs 10 EP; on hit it increases the whole team’s damage by 15% for 20 seconds. Hold to aim either skill. These descriptions do not establish a tested uptime or optimal rotation."
      ],
      [
        "Budget held attacks separately",
        "Bubble Rush displays a 10 EP cost and says holding it continuously consumes EP while spitting. The displayed cost does not make the entire held channel a fixed-price attack. Swim Lv. 2 is Pathfinding and does not imply a separate listed Mobility skill."
      ]
    ],
    "routeChecklist": [
      [
        "Before searching for a spawn",
        "Match Basic, Flowerfield, Snowfield or Prismana first. Only Basic combat data is interpreted here; a form name is not evidence for a weather trigger or evolution route."
      ],
      [
        "Before choosing your healer",
        "Compare Glacy’s terrain discount and Glimmer Shot with Gracewing’s cleanse and Phantomfly. Choose the mechanic your party needs rather than an unsupported universal tier placement."
      ]
    ],
    "faq": [
      [
        "Does Glacy always get reduced EP costs?",
        "No. Water Spirit specifies being in water terrain; the reduction is 16%."
      ],
      [
        "Can Glacy swim and where is it found?",
        "Swim Lv. 2 is displayed on the Basic page. That page has no habitat field, so no exact wild location is established here."
      ]
    ],
    "relatedGuides": [
      [
        "Gracewing healing and cleanse",
        "/aniimo/gracewing/"
      ],
      [
        "Piopiota puddle support",
        "/aniimo/piopiota/"
      ],
      [
        "Compare Glacy and Gracewing",
        "/compare/aniimo/?ids=glacy,gracewing"
      ]
    ],
    "sources": [
      [
        "Official Glacy Basic form",
        "https://wiki.aniimo.com/item/015/basic-form"
      ]
    ]
  },
  "piopiota": {
    "seoTitle": "Piopiota: Swim Lv. 3, Puddles & Water Support | Aniimo",
    "seoDescription": "Check Piopiota Basic’s Swim Lv. 3, opposite-sex Water bonus and puddle conditions for Surge and Dark Tide. Exact location and Nighttime unlock are unverified.",
    "headline": "Piopiota: Swim Lv. 3, Puddles & Water Support",
    "quickAnswer": "Piopiota Basic lists Swim Lv. 3 and the Water Support role. Radiant Charm boosts Water damage for opposite-sex party members. Surge and Dark Tide have water-environment conditions; the reviewed Basic page lists no habitat or Nighttime unlock route.",
    "pathfinding": "Swim Lv. 3",
    "title": "Piopiota: practical skill and travel choices",
    "checked": "2026-12-01",
    "points": [
      [
        "Check who receives Radiant Charm",
        "The trait increases Water damage by 16% for opposite-sex Aniimo in the party. It does not state an unconditional buff for every party member or every damage element. Check party members individually before investing around it."
      ],
      [
        "Prepare puddles with the listed skills",
        "Water Cannon costs 10 EP, displays 39 Power and creates a puddle. Surf costs 20 EP, displays 50 Power and creates four puddles. Surf is listed as a combat skill; Swim Lv. 3 is the separate Pathfinding field. Neither is a measured fastest-swimmer ranking."
      ],
      [
        "Read Surge’s water condition",
        "Surge costs 20 EP and describes team healing based on 4% of Piopiota’s max HP. Within 10m of a water environment it absorbs water to boost healing, with wording that each puddle absorbed doubles healing, up to four puddles. The stacking calculation has not been tested here, so no derived maximum heal is claimed."
      ],
      [
        "Keep BREAK protection separate",
        "Dark Tide costs 20 EP and grants 15% BREAK damage reduction for 20 seconds. Within 10m of a water environment, absorbed puddles add stacks, up to four puddles. This is not evidence for the same percentage of all incoming HP damage being prevented."
      ]
    ],
    "routeChecklist": [
      [
        "Before planning a water team",
        "Check the opposite-sex restriction, water environment and available puddles. The guide interprets published effects rather than promising a tested rotation or maximum healing multiplier."
      ],
      [
        "Before following a Nighttime route",
        "The listed Nighttime form does not establish a night-only encounter, evolution requirement or exact spawn. Request form-specific evidence before spending capture resources."
      ]
    ],
    "faq": [
      [
        "Can Piopiota swim?",
        "Yes. The Basic-form Pathfinding entry displays Swim Lv. 3. No swimming speed benchmark was performed."
      ],
      [
        "Does Piopiota buff every teammate?",
        "Radiant Charm specifies Water damage for opposite-sex Aniimo in the party. Other teammates are not covered by that wording."
      ]
    ],
    "relatedGuides": [
      [
        "Glacy Water / Ice healing",
        "/aniimo/glacy/"
      ],
      [
        "Bubbeep healing and swimming",
        "/aniimo/bubbeep/"
      ],
      [
        "Compare Piopiota and Glacy",
        "/compare/aniimo/?ids=piopiota,glacy"
      ]
    ],
    "sources": [
      [
        "Official Piopiota Basic form",
        "https://wiki.aniimo.com/item/051/basic-form"
      ]
    ]
  },
  "glameep": {
    "seoTitle": "Glameep Location: Crescent Bay, Swim Lv. 2 & Healing",
    "seoDescription": "Find Glameep Basic’s Crescent Bay habitat and Swim Lv. 2. Compare Energy Full healing, shields and Grass support without confusing Basic with event Prismana.",
    "headline": "Glameep Location: Crescent Bay, Swim Lv. 2 & Healing",
    "quickAnswer": "Glameep Basic lists Crescent Bay, Grass / Water, Heal and Swim Lv. 2. At 10 Bubble Energy its next skill is enhanced, so the result depends on the skill chosen. Basic habitat evidence is separate from limited Prismana event availability.",
    "pathfinding": "Swim Lv. 2",
    "title": "Glameep: practical skill and travel choices",
    "checked": "2026-12-01",
    "points": [
      [
        "Start with Basic-form habitat evidence",
        "Crescent Bay is the habitat on the reviewed Basic page. Bubble Drift is separately listed as mobility, alongside Swim Lv. 2 Pathfinding. These fields do not establish a precise spawn point, time requirement or fastest-swimming claim."
      ],
      [
        "Choose what to enhance at 10 Bubble Energy",
        "After battle entry, Bubble Energy increases by one every four seconds and by three each time skills damage a target. At 10, Energy Full enhances the next skill. Read the chosen skill’s enhancement rather than assuming a universal damage multiplier."
      ],
      [
        "Compare healing, ally shielding and shield siphoning",
        "Ripples of Floating Duckweed costs 15 EP and heals allies in its movable area for 12% of caster max HP; in Energy Full, healing for Grass-type Aniimo becomes 24%. Baa Bubble Wave costs 20 EP and shields allies along its path for 7% max HP, rising to 14% in Energy Full for 10 seconds. Dark Tide Wave Assault instead siphons enemy shield value for Glameep’s shield: 50%, rising to 80% in Energy Full."
      ],
      [
        "Choose the relevant debuff",
        "Baa-Baa Leaf Shot reduces a hit target’s Grass Resistance by 8% for 20 seconds. Baa-Baa Wind Bomb instead reduces healing received by 44% for 20 seconds. Both describe 15% increased Grass damage for your team in Energy Full. The two target debuffs address different needs."
      ]
    ],
    "routeChecklist": [
      [
        "Before capture planning",
        "Select the exact form. A Basic Crescent Bay habitat does not establish Prismana availability or an unlock requirement; check the dated event schedule separately."
      ],
      [
        "Before comparing with Bubbeep",
        "Both reviewed Basic forms use Bubble Energy, but their typing, pathfinding and listed skill options differ. Compare those fields instead of inferring an evolution link from the shared trait."
      ]
    ],
    "faq": [
      [
        "Where is Glameep Basic?",
        "The reviewed official Basic page lists Crescent Bay. Exact coordinates and capture conditions remain unverified."
      ],
      [
        "Is Glameep the same as Bubbeep?",
        "They are separate official records: Glameep No.010 and Bubbeep No.009. A shared Bubble Energy trait does not establish an evolution relationship."
      ]
    ],
    "relatedGuides": [
      [
        "Bubbeep Basic guide",
        "/aniimo/bubbeep/"
      ],
      [
        "Crescent Bay habitat and event notes",
        "/map/#crescent-bay"
      ],
      [
        "Compare Glameep and Bubbeep",
        "/compare/aniimo/?ids=glameep,bubbeep"
      ]
    ],
    "sources": [
      [
        "Official Glameep Basic form",
        "https://wiki.aniimo.com/item/010/basic-form/300301"
      ]
    ]
  }
});


// Source verification and search-intent review, December 1, 2026.
Object.assign(detailPlayerGuides, {
  "bolty": {
    "seoTitle": "Bolty Location & Skills: Blitzwood, Climb Lv.2",
    "seoDescription": "Bolty Basic is a Lightning BREAK Aniimo listed in Blitzwood. It has Climb Lv.2 and High Jump; Power Sustain activates after six skill critical hits, giving a six-second Overcharged window with reduced EP costs and no UP gain.",
    "headline": "Bolty Location & Skills: Blitzwood, Climb Lv.2",
    "quickAnswer": "Bolty Basic is a Lightning BREAK Aniimo listed in Blitzwood. It has Climb Lv.2 and High Jump; Power Sustain activates after six skill critical hits, giving a six-second Overcharged window with reduced EP costs and no UP gain.",
    "title": "Bolty Location & Skills: Blitzwood, Climb Lv.2",
    "points": [
      [
        "Find Bolty in Blitzwood",
        "Choose Bolty Basic in the Aniilog before traveling to Blitzwood. Timberline is a separate listed variant. The habitat narrows the search region; neither a precise spawn pin nor a guaranteed encounter time is supplied by this review."
      ],
      [
        "Count critical hits, not casts",
        "Power Sustain requires skills to land six critical hits. On activation it grants a shield equal to 5% HP, reduces all skill costs by 12 EP and prevents UP gain for six seconds. Six button presses do not establish that six critical hits landed."
      ],
      [
        "Use the window with the displayed skills",
        "High-Voltage Dash costs 20 with 48 Power; Thunder Tail costs 20 with 20 Power and grants 50% additional Crit Rate. A 20-EP skill would cost 8 during the stated reduction. This is arithmetic from the description, not a tested damage rotation."
      ],
      [
        "Match climbing and jumping to the obstacle",
        "Pathfinding explicitly lists Climb Lv.2, while Mobility lists High Jump. These are separate capabilities. Compare Blazen’s Basic-form Climb Lv.3 if the obstacle needs a different climbing level; no travel-speed ranking follows from these labels."
      ]
    ],
    "faq": [
      [
        "Where is Bolty in Aniimo?",
        "The official Basic-form Wiki lists Blitzwood. Exact spawn coordinates, time and capture conditions are not established here."
      ],
      [
        "Can Bolty climb?",
        "Yes. Its Basic-form Pathfinding field lists Climb Lv.2, separately from High Jump under Mobility."
      ],
      [
        "How do I trigger Bolty Overcharged?",
        "Land six critical hits with skills. The trait then gives a six-second EP-cost reduction window and prevents UP gain."
      ]
    ],
    "checked": "2026-12-01",
    "sources": [
      [
        "Official Bolty Basic form",
        "https://wiki.aniimo.com/item/045/basic-form"
      ]
    ],
    "relatedGuides": [
      [
        "Blazen exact-form guide",
        "/aniimo/blazen/"
      ],
      [
        "Budclaw exact-form guide",
        "/aniimo/budclaw/"
      ],
      [
        "Compare the reviewed forms",
        "/compare/aniimo/?ids=bolty,blazen"
      ]
    ],
    "routeChecklist": [
      [
        "Before spending materials",
        "Match the exact form, habitat and trigger conditions in the client. Published Power alone is not a measured DPS ranking."
      ]
    ],
    "pathfinding": "Climb Lv. 2"
  },
  "blazen": {
    "seoTitle": "Blazen Location & Skills: Climb Lv.3 and Overcharged",
    "seoDescription": "Blazen Basic is a Lightning BREAK Aniimo listed in Blitzwood, with Climb Lv.3 and High Jump. Its six-critical-hit Overcharged state reduces skill EP costs for six seconds; Electrified Impact has a separate critical-hit EP refund.",
    "headline": "Blazen Location & Skills: Climb Lv.3 and Overcharged",
    "quickAnswer": "Blazen Basic is a Lightning BREAK Aniimo listed in Blitzwood, with Climb Lv.3 and High Jump. Its six-critical-hit Overcharged state reduces skill EP costs for six seconds; Electrified Impact has a separate critical-hit EP refund.",
    "title": "Blazen Location & Skills: Climb Lv.3 and Overcharged",
    "points": [
      [
        "Search the correct Blitzwood form",
        "The Basic-form habitat is Blitzwood; Prismana and Timberline are separate listed forms. Flavor text says rain weakens its power and it rarely appears on rainy days, but that is not a verified zero-spawn weather rule or a capture recipe."
      ],
      [
        "Build Overcharged and watch UP",
        "After six skill critical hits, Power Sustain gives a shield equal to 5% HP and reduces all skill costs by 12 EP for six seconds, while UP cannot be gained. The critical-hit requirement matters more than counting casts."
      ],
      [
        "Separate skill effects",
        "Lightning Cross costs 20 with 45 Power, hits up to three times and grants 50% additional CRIT Rate. Electrified Impact costs 20 with 33 Power, cannot be blocked during its dash and restores 5 EP on a critical hit. Unblockable during the dash is not blanket invulnerability."
      ],
      [
        "Pick utility deliberately",
        "Dark Claw costs 20 and silences for four seconds; Lightning Claw costs 20 and grants 50% additional CRIT Rate. Climb Lv.3 and High Jump supply travel options. Neither the skill list nor the form names prove that evolving Bolty at a particular level unlocks Blazen."
      ]
    ],
    "faq": [
      [
        "Where can I find Blazen?",
        "Blitzwood is the listed Basic-form habitat. The rain description does not provide exact encounter odds or a strict weather requirement."
      ],
      [
        "Can Blazen climb?",
        "Its Basic-form Pathfinding lists Climb Lv.3; High Jump is listed separately as Mobility."
      ],
      [
        "Does Electrified Impact always restore EP?",
        "Its 5 EP refund requires a critical hit. The unblocked dash clause does not promise immunity to every attack."
      ]
    ],
    "checked": "2026-12-01",
    "sources": [
      [
        "Official Blazen Basic form",
        "https://wiki.aniimo.com/item/046/basic-form"
      ]
    ],
    "relatedGuides": [
      [
        "Bolty exact-form guide",
        "/aniimo/bolty/"
      ],
      [
        "Budclaw exact-form guide",
        "/aniimo/budclaw/"
      ],
      [
        "Compare the reviewed forms",
        "/compare/aniimo/?ids=blazen,bolty"
      ]
    ],
    "routeChecklist": [
      [
        "Before spending materials",
        "Match the exact form, habitat and trigger conditions in the client. Published Power alone is not a measured DPS ranking."
      ]
    ],
    "pathfinding": "Climb Lv. 3"
  },
  "bouldus": {
    "seoTitle": "Bouldus Location & Skills: Rock Piles and Waleetle",
    "seoDescription": "Bouldus Basic is a Rock Support Aniimo listed in Berylline Vale. Rock Tackle creates four Rock Piles, and its trait names Waleetle’s Stone Ball Drift as the way to destroy those piles for shock waves and Disintegration.",
    "headline": "Bouldus Location & Skills: Rock Piles and Waleetle",
    "quickAnswer": "Bouldus Basic is a Rock Support Aniimo listed in Berylline Vale. Rock Tackle creates four Rock Piles, and its trait names Waleetle’s Stone Ball Drift as the way to destroy those piles for shock waves and Disintegration.",
    "title": "Bouldus Location & Skills: Rock Piles and Waleetle",
    "points": [
      [
        "Start in Berylline Vale",
        "Match Bouldus Basic before searching the listed habitat. Snowfield is a separate variant, not a confirmed evolution requirement. No precise spawn, capture item or time window is established here."
      ],
      [
        "Set up the named partner interaction",
        "Rock Tackle costs 0, has 30 Power and creates four Rock Piles around the target. Rock Empowerment specifically says Waleetle’s Stone Ball Drift can destroy Bouldus piles, releasing shock waves and applying Disintegration. It does not say any rolling skill from any Aniimo will do this."
      ],
      [
        "Track debuffs on the target",
        "Each Disintegration stack reduces Earth Resistance by 6% and Movement Speed by 5% for 20 seconds, up to six stacks. Clay Ball costs 10 with 40 Power and also applies Disintegration. Check stack and duration indicators rather than assuming permanent maximum reduction."
      ],
      [
        "Budget the rolling state",
        "Ice Sphere and Rolling Ball are both displayed with Cost 40 and Power 10, describing 15 seconds of automatic forward rolling, steering and a five-second jump cooldown. Keep both source names rather than inventing a reason for the duplication. No separate Pathfinding field was displayed in this review."
      ]
    ],
    "faq": [
      [
        "What Aniimo works with Bouldus Rock Piles?",
        "Bouldus’s trait specifically names Waleetle’s Stone Ball Drift. Rock Tackle creates four piles for that interaction."
      ],
      [
        "Where is Bouldus found?",
        "Its Basic-form Wiki lists Berylline Vale; precise capture coordinates and conditions remain unverified."
      ],
      [
        "Is Bouldus a healer?",
        "The reviewed role is Support. Its displayed trait describes Rock Pile interaction and target debuffs, not an HP-healing promise."
      ]
    ],
    "checked": "2026-12-01",
    "sources": [
      [
        "Official Bouldus Basic form",
        "https://wiki.aniimo.com/item/058/basic-form"
      ]
    ],
    "relatedGuides": [
      [
        "Waleetle exact-form guide",
        "/aniimo/waleetle/"
      ],
      [
        "Budclaw exact-form guide",
        "/aniimo/budclaw/"
      ],
      [
        "Compare the reviewed forms",
        "/compare/aniimo/?ids=bouldus,waleetle"
      ]
    ],
    "routeChecklist": [
      [
        "Before spending materials",
        "Match the exact form, habitat and trigger conditions in the client. Published Power alone is not a measured DPS ranking."
      ]
    ]
  },
  "flameruff": {
    "seoTitle": "Flameruff Location & Skills: Fire Kick, Dodge and Hustle",
    "seoDescription": "Flameruff Basic is a Fire DPS Aniimo listed in Nimbus Fields, The Argent Strait, Echoback Landing and Beast Fang Ridge. Fire Kick’s extra effects require a successful dodge; Hustle provides high-speed movement while continuously spending stamina.",
    "headline": "Flameruff Location & Skills: Fire Kick, Dodge and Hustle",
    "quickAnswer": "Flameruff Basic is a Fire DPS Aniimo listed in Nimbus Fields, The Argent Strait, Echoback Landing and Beast Fang Ridge. Fire Kick’s extra effects require a successful dodge; Hustle provides high-speed movement while continuously spending stamina.",
    "title": "Flameruff Location & Skills: Fire Kick, Dodge and Hustle",
    "points": [
      [
        "Choose one listed habitat",
        "Open the Basic entry and choose Nimbus Fields, The Argent Strait, Echoback Landing or Beast Fang Ridge as a starting region. Highland and Timberline have separate form names; their stats and unlock requirements are not established by the Basic record."
      ],
      [
        "Check elemental advantage before building around the trait",
        "Scorching Flames raises damage against elementally countered targets by 25%. That condition is not a permanent bonus against every enemy. Match the target first, then compare costs and actual uptime in your own play."
      ],
      [
        "Use the successful dodge condition",
        "Fire Kick costs 0 with 72 Power; a successful dodge adds the described 120% damage and a 20% damage increase for 20 seconds. Pebble Kick costs 0 with 40 Power and adds an eight-second Lockdown on a successful dodge. Choosing damage or control is more useful than treating both extras as automatic."
      ],
      [
        "Reserve resources for travel and aiming",
        "Fire Bolt costs 10 with 30 Power and applies two Fire Debuff stacks for five seconds; hold to aim. Hustle continuously consumes stamina. Zero displayed kick cost does not make travel or every other action free."
      ]
    ],
    "faq": [
      [
        "Where can I find Flameruff?",
        "The Basic-form habitats are Nimbus Fields, The Argent Strait, Echoback Landing and Beast Fang Ridge; exact spawn pins are not verified here."
      ],
      [
        "How does Flameruff Fire Kick get its extra effect?",
        "The additional damage and 20-second damage increase require a successful dodge."
      ],
      [
        "Does Flameruff Hustle use stamina?",
        "Yes. Its Mobility description explicitly says stamina is continuously consumed."
      ]
    ],
    "checked": "2026-12-01",
    "sources": [
      [
        "Official Flameruff Basic form",
        "https://wiki.aniimo.com/item/002/basic-form"
      ]
    ],
    "relatedGuides": [
      [
        "Emberpup exact-form guide",
        "/aniimo/emberpup/"
      ],
      [
        "Celestis exact-form guide",
        "/aniimo/celestis/"
      ],
      [
        "Compare the reviewed forms",
        "/compare/aniimo/?ids=flameruff,emberpup"
      ]
    ],
    "routeChecklist": [
      [
        "Before spending materials",
        "Match the exact form, habitat and trigger conditions in the client. Published Power alone is not a measured DPS ranking."
      ]
    ]
  },
  "tubster": {
    "seoTitle": "Tubster Location & Skills: Shields, BREAK and Gale Guard",
    "seoDescription": "Tubster Basic is a Wind BREAK Aniimo listed in The Argent Strait. Victory Concerto gives 40% BREAK efficiency while shielded, and triggering BREAK reduces the whole team’s stamina cost by 30%. Gale Guard supplies a shield after its defensive stance ends.",
    "headline": "Tubster Location & Skills: Shields, BREAK and Gale Guard",
    "quickAnswer": "Tubster Basic is a Wind BREAK Aniimo listed in The Argent Strait. Victory Concerto gives 40% BREAK efficiency while shielded, and triggering BREAK reduces the whole team’s stamina cost by 30%. Gale Guard supplies a shield after its defensive stance ends.",
    "title": "Tubster Location & Skills: Shields, BREAK and Gale Guard",
    "points": [
      [
        "Search The Argent Strait for the right form",
        "The Basic record lists The Argent Strait. Beach and Highland are separate variants. Do not turn those names into a guaranteed beach spawn, evolution level or shared variant skill list."
      ],
      [
        "Keep the shield active for the BREAK benefit",
        "Victory Concerto grants 40% BREAK efficiency while shielded. Gale Guard costs 20 and grants 20% Damage Reduction in its defensive stance; ending the stance gives a shield equal to 10% max HP for 20 seconds. Press again to end early. Hits taken increase the resulting shield according to the displayed description; do not assume the increase is already at its cap."
      ],
      [
        "Distinguish the team and buff conditions",
        "Triggering BREAK plays Concerto and reduces the whole team’s stamina cost by 30%. The separate three-Movement-series-buff clause increases Movement effects by 30%; the trait does not supply a complete three-buff setup or justify treating both 30% effects as identical."
      ],
      [
        "Choose a vortex for its job",
        "Leaf Tornado and Water Tornado each cost 20 with 45 Power. The former needs successful puddle absorption for its extra damage; the latter deducts 4 Energy from the target per hit, not an automatic refund to Tubster. Resting Whirlwind costs 15 with 48 Power and pulls along its paths."
      ]
    ],
    "faq": [
      [
        "Where is Tubster in Aniimo?",
        "The official Basic-form habitat is The Argent Strait. Exact coordinates, timing and variant unlocks are not established here."
      ],
      [
        "When does Tubster gain 40% BREAK efficiency?",
        "While shielded. Gale Guard’s shield is granted when the defensive stance ends, rather than automatically proving continuous shield uptime."
      ],
      [
        "Does Tubster Water Tornado restore its Energy?",
        "The displayed text says it deducts 4 Energy from the target per hit; it does not state a transfer to Tubster."
      ]
    ],
    "checked": "2026-12-01",
    "sources": [
      [
        "Official Tubster Basic form",
        "https://wiki.aniimo.com/item/010/basic-form"
      ]
    ],
    "relatedGuides": [
      [
        "Budclaw exact-form guide",
        "/aniimo/budclaw/"
      ],
      [
        "Chirpi exact-form guide",
        "/aniimo/chirpi/"
      ],
      [
        "Compare the reviewed forms",
        "/compare/aniimo/?ids=tubster,budclaw"
      ]
    ],
    "routeChecklist": [
      [
        "Before spending materials",
        "Match the exact form, habitat and trigger conditions in the client. Published Power alone is not a measured DPS ranking."
      ]
    ]
  },
  "grizbo": {
    "seoTitle": "Grizbo Location & Skills: Rage, Claw Marks and Enraged",
    "seoDescription": "Grizbo Basic is a Rock DPS Aniimo listed in Rosetower Woods. At 100 Rage it enters a 20-second Enraged state with 30% more skill damage and 25% higher REGEN rate, but stops gaining Rage during that state.",
    "headline": "Grizbo Location & Skills: Rage, Claw Marks and Enraged",
    "quickAnswer": "Grizbo Basic is a Rock DPS Aniimo listed in Rosetower Woods. At 100 Rage it enters a 20-second Enraged state with 30% more skill damage and 25% higher REGEN rate, but stops gaining Rage during that state.",
    "title": "Grizbo Location & Skills: Rage, Claw Marks and Enraged",
    "points": [
      [
        "Match Basic before traveling",
        "Rosetower Woods is the Basic-form habitat. Prismana is separately listed. Head Hammer is displayed under Mobility, but a precise capture coordinate, Prismana acquisition recipe or permanent evolution level is not established here."
      ],
      [
        "Build Rage through the named actions",
        "Raging Rampage gives 2 Rage from basic attacks, 10 for every 10 EP spent on skills and 2 from taking damage. At 100 Rage, Enraged begins for 20 seconds and prevents further Rage gain. Do not read the 25% REGEN-rate increase as a direct HP heal or an immediate EP refill."
      ],
      [
        "Land the third claw hit",
        "Claw of Madness and Fanatic Clawing are both displayed at Cost 10 and Power 30. Their third hit makes the next skill gain double Rage; while Enraged each hit applies two Claw Mark stacks, up to six. A missed third hit does not establish the next-skill bonus."
      ],
      [
        "Choose how to spend Claw Marks",
        "Earthquake costs 20 with 38 Power, clears marks and lists additional damage per stack plus a two-second stun. Critical Hit costs 30 with 90 Power and clears marks for additional damage. Treat them as choices that consume marks, not two full-strength finishers sharing the same unchanged stacks. The source does not establish additive stun duration per stack."
      ]
    ],
    "faq": [
      [
        "Where can I find Grizbo?",
        "The reviewed Basic-form Wiki lists Rosetower Woods. No precise spawn coordinates or weather rule were verified."
      ],
      [
        "Can Grizbo gain Rage while Enraged?",
        "No. Raging Rampage prevents Rage gain during the 20-second Enraged state."
      ],
      [
        "Do Earthquake and Critical Hit keep Claw Marks?",
        "No. Both displayed skill descriptions remove all Claw Mark effects from the target."
      ]
    ],
    "checked": "2026-12-01",
    "sources": [
      [
        "Official Grizbo Basic form",
        "https://wiki.aniimo.com/item/069/basic-form"
      ]
    ],
    "relatedGuides": [
      [
        "Celestis exact-form guide",
        "/aniimo/celestis/"
      ],
      [
        "Bouldus exact-form guide",
        "/aniimo/bouldus/"
      ],
      [
        "Compare the reviewed forms",
        "/compare/aniimo/?ids=grizbo,celestis"
      ]
    ],
    "routeChecklist": [
      [
        "Before spending materials",
        "Match the exact form, habitat and trigger conditions in the client. Published Power alone is not a measured DPS ranking."
      ]
    ]
  }
});
Object.assign(detailPlayerGuides["celestis"], {
  "seoTitle": "Celestis Location & Skills: Fly, Climb and Star Glide",
  "seoDescription": "Celestis Basic is a Dark DPS Aniimo listed in Nimbus Fields, The Argent Strait, Echoback Landing and Forest of Falling Stars. It has Fly Lv.1 and Climb Lv.1; Star Glide raises its own EP recovery after three hits on the same target.",
  "headline": "Celestis Location & Skills: Fly, Climb and Star Glide",
  "quickAnswer": "Celestis Basic is a Dark DPS Aniimo listed in Nimbus Fields, The Argent Strait, Echoback Landing and Forest of Falling Stars. It has Fly Lv.1 and Climb Lv.1; Star Glide raises its own EP recovery after three hits on the same target.",
  "checked": "2026-12-01",
  "routeChecklist": [
    [
      "Travel target",
      "Pick one of the four source-listed habitats and confirm Celestis Basic in the Aniilog. A habitat is not a guaranteed spawn pin."
    ],
    [
      "Combat target",
      "Use the five-second post-skill basic-attack window when safe. Star Glide’s recovery clause requires three hits on the same target; check that the target remains available."
    ]
  ],
  "relatedGuides": [
    [
      "Flameruff guide",
      "/aniimo/flameruff/"
    ],
    [
      "Grizbo guide",
      "/aniimo/grizbo/"
    ],
    [
      "Compare the reviewed forms",
      "/compare/aniimo/?ids=celestis,flameruff"
    ]
  ]
});
Object.assign(detailPlayerGuides["budclaw"], {
  "seoTitle": "Budclaw Location & Skills: Tunnel and Momentum BREAK",
  "seoDescription": "Budclaw Basic is a Rock / Grass BREAK Aniimo listed in Zephyrus Landbridge, Nimbus Fields, Berylline Vale and Beast Fang Ridge. Tunnel doubles Momentum gain, and six Momentum stacks open a 30% BREAK-efficiency window for 20 seconds.",
  "headline": "Budclaw Location & Skills: Tunnel and Momentum BREAK",
  "quickAnswer": "Budclaw Basic is a Rock / Grass BREAK Aniimo listed in Zephyrus Landbridge, Nimbus Fields, Berylline Vale and Beast Fang Ridge. Tunnel doubles Momentum gain, and six Momentum stacks open a 30% BREAK-efficiency window for 20 seconds.",
  "checked": "2026-12-01",
  "routeChecklist": [
    [
      "Travel target",
      "Choose one listed habitat and confirm Basic. Mudflat, Beach and Bay are separate forms, not confirmed steps of an evolution chain."
    ],
    [
      "BREAK target",
      "Check the Momentum indicator before relying on the 20-second efficiency window. Keep stamina for Tunnel and watch pound skills, which can knock it into the air."
    ]
  ],
  "relatedGuides": [
    [
      "Tubster guide",
      "/aniimo/tubster/"
    ],
    [
      "Bolty guide",
      "/aniimo/bolty/"
    ],
    [
      "Compare the reviewed forms",
      "/compare/aniimo/?ids=budclaw,tubster"
    ]
  ]
});

// Exact-form decision aids from the December 1 source review.
Object.assign(detailPlayerGuides["bubbeep"], {
  "decision": {
    "title": "Bubbeep support decision: heal or shield?",
    "headers": [
      "Need",
      "Choose",
      "Check before casting"
    ],
    "rows": [
      [
        "Recover ally HP",
        "Ripples of Floating Duckweed · 15 EP",
        "Keep allies inside the movable healing area. Base recovery uses 12% of the caster’s max HP; the 24% Energy Full clause specifies Grass-type Aniimo."
      ],
      [
        "Protect allies before a hit",
        "Baa Bubble Wave · 20 EP",
        "Aim through allies. The shield lasts 10 seconds: 7% caster max HP, or 14% in Energy Full."
      ],
      [
        "Enhance the next skill",
        "Reach 10 Bubble Energy",
        "Battle time adds 1 every 4 seconds; each skill damage trigger adds 3. Confirm Energy Full before spending it on the intended skill."
      ],
      [
        "Compare a Crescent Bay alternative",
        "Read Glameep Basic",
        "Both are Grass / Water and have Bubble Drift. Bubbeep lists Swim Lv.1; Glameep lists Swim Lv.2 and additional debuff/shield-siphon skills."
      ]
    ],
    "note": "Published skill conditions, re-read December 1, 2026. The Wiki healing sentence has an incomplete duration unit (“over 6”); no duration or optimal rotation is inferred."
  },
  "checked": "2026-12-01"
});
Object.assign(detailPlayerGuides["glameep"], {
  "decision": {
    "title": "Glameep Basic vs Tempest: select the form first",
    "headers": [
      "Field",
      "Basic",
      "Tempest"
    ],
    "rows": [
      [
        "Elements / role",
        "Grass / Water · Heal",
        "Wind / Grass · Heal"
      ],
      [
        "Reviewed habitat",
        "Crescent Bay",
        "Crescent Bay"
      ],
      [
        "Traversal",
        "Swim Lv.2; Bubble Drift",
        "Swim Lv.2; Bubble Drift"
      ],
      [
        "Published support choices",
        "Heal allies, shield allies, siphon enemy shields, reduce Grass resistance or healing received",
        "The reviewed page displays the same five skill descriptions; typing differs"
      ],
      [
        "Capture requirement",
        "Exact coordinate and acquisition trigger not supplied",
        "Storm-themed overview is not an unlock recipe; no exact weather trigger supplied"
      ]
    ],
    "note": "Both exact-form Wiki pages were read December 1. Tempest is the Wiki form name; this does not establish that it is identical to a Prismana event encounter."
  },
  "checked": "2026-12-01"
});
Object.assign(detailPlayerGuides["leafy"], {
  "decision": {
    "title": "Leafy recovery checklist: diagnose the missing effect",
    "headers": [
      "Observed problem",
      "Check",
      "Useful next action"
    ],
    "rows": [
      [
        "No EP recovery",
        "Vitality Blooms targets Grass-type teammates in range",
        "Move the intended Grass recipient into the circular field; other elements are outside the stated recovery rule."
      ],
      [
        "EP returns but no Turf healing",
        "The field upgrades nearby Turf into Vitality Blooms",
        "Check Turf placement. Cyclone of Leaves creates Turf around Leafy and along its path for 20 seconds."
      ],
      [
        "No off-field Turf",
        "Power of Nature requires Leafy off field and a teammate casting 3 skills",
        "Check those two conditions separately; this is a trait trigger, not a promise that every attack creates Turf."
      ],
      [
        "Vine hit without stun",
        "Affected targets must be on grass",
        "Check target terrain before relying on the 3-second stun. A hit alone does not satisfy the wording."
      ]
    ],
    "note": "Source-based diagnosis for Basic, not a tested team rotation. EP recovery and HP recovery have different terrain requirements."
  },
  "checked": "2026-12-01"
});
Object.assign(detailPlayerGuides["eklue"], {
  "decision": {
    "title": "Eklue control sequence: mark, then choose a follow-up",
    "headers": [
      "Stage",
      "Published condition",
      "Decision"
    ],
    "rows": [
      [
        "Acquire Weakness Mark",
        "Keep the target weakness centered for 0.8 seconds",
        "Finish the targeting requirement before depending on the mark. Mark reduces CRIT resistance by 12% for 20 seconds."
      ],
      [
        "Need a short stun",
        "Arc Strike hits a marked enemy; 10 EP",
        "Use the mark-dependent 2.5-second stun rather than assuming every sweep stuns."
      ],
      [
        "Need movement control",
        "Tactical Kick hits; 20 EP",
        "The hit slows movement by 30% for 10 seconds and Eklue returns to its initial position."
      ],
      [
        "Need party damage support",
        "Judgment Storm triggers when Eklue applies a debuff",
        "The whole-team bonus is 16% Wind damage for 20 seconds. Check the party’s damage element."
      ]
    ],
    "note": "Basic-form descriptions reviewed December 1. This sequence explains conditions; it is not a measured best rotation or a claim that crowd control works on every boss."
  },
  "checked": "2026-12-01"
});
Object.assign(detailPlayerGuides["piopiota"], {
  "decision": {
    "title": "Piopiota Basic vs Nighttime and water setup",
    "headers": [
      "Question",
      "Basic",
      "Nighttime"
    ],
    "rows": [
      [
        "Which elements?",
        "Water · Support",
        "Dark / Water · Support"
      ],
      [
        "Which traversal?",
        "Swim Lv.3",
        "Swim Lv.3"
      ],
      [
        "Who gets Radiant Charm?",
        "Opposite-sex party Aniimo: Water damage +16%",
        "Same displayed trait and restriction"
      ],
      [
        "How to prepare puddles?",
        "Water Cannon creates a puddle; Surf creates four",
        "Same displayed skills in the reviewed record"
      ],
      [
        "What does Nighttime prove?",
        "No habitat listed in this record",
        "No habitat listed; nighttime dating flavor text is not a precise spawn hour or unlock route"
      ]
    ],
    "note": "Both form pages reviewed December 1. For Surge and Dark Tide, check the 10m water-environment condition and available puddles; their healing and BREAK protection are separate effects. No maximum stacking calculation was tested."
  },
  "checked": "2026-12-01"
});
Object.assign(detailPlayerGuides["coraliz"], {
  "decision": {
    "title": "Coraliz Energy recovery: which trigger are you checking?",
    "headers": [
      "Trigger",
      "Expected published effect",
      "If it appears absent"
    ],
    "rows": [
      [
        "Entering battle",
        "Coral Cluster Reef: 4 EP for each Earth-type team member; 15-second cooldown",
        "Count eligible team members and elapsed cooldown. This is separate from the mark."
      ],
      [
        "Mark active for up to 6 seconds",
        "Coral Spike Growth records Earth-damage instances on the target",
        "Check that the marked target actually took the relevant damage during the mark."
      ],
      [
        "Coral Spike removed",
        "0.8 Energy per recorded instance, up to 24, plus the listed extra damage",
        "Record removal timing, form and client build. The November 26 notice claims a fix for this specific missing-recovery case."
      ],
      [
        "Switching Basic to Rainfall",
        "Basic lists Rock / Water; Rainfall Rock; both show Swim Lv.1",
        "Do not copy Basic typing onto Rainfall or infer a weather unlock from the form name."
      ]
    ],
    "note": "Both exact-form pages and the November 26 patch notice re-read December 1. The classification says Rock while the quoted trait/skills say Earth; the labels are retained rather than silently changing the rule."
  },
  "checked": "2026-12-01"
});
Object.assign(detailPlayerGuides["geoclaw"], {
  "decision": {
    "title": "Geoclaw BREAK and Tunnel: choose the next action",
    "headers": [
      "Situation",
      "Published rule",
      "Practical reading"
    ],
    "rows": [
      [
        "Target has 5 Ice Debuff stacks",
        "Extra BREAK requires more than 5",
        "Do not count the 35% bonus yet; recheck the stack indicator."
      ],
      [
        "Target has at least 6 stacks",
        "Frostbite Sunder grants 35% extra BREAK",
        "This is the stated threshold, not a global damage increase."
      ],
      [
        "Need freeze while tunneling",
        "Ice Spikes can be used underground; 20 EP; 2.5-second freeze",
        "The skill then dashes forward and emerges. Do not plan continuous underground protection after it."
      ],
      [
        "Need a barrier",
        "Frost Slam · 15 EP creates an ice wall for 5 seconds",
        "Icy Gravel Dance moves until a wall or target; consider the terrain before using the moving storm."
      ],
      [
        "Incoming pound attack",
        "Tunnel protects against ranged attacks, consumes stamina, and can be knocked up by pound skills",
        "Do not rely on Tunnel as universal invulnerability."
      ]
    ],
    "note": "Basic Wiki re-read December 1. No habitat is listed, so an Alpha cave route cannot be responsibly supplied from this record."
  },
  "checked": "2026-12-01"
});
Object.assign(detailPlayerGuides["somniwing"], {
  "decision": {
    "title": "Somniwing Prismana: control, charging or EP support?",
    "headers": [
      "Goal",
      "Skill / field",
      "Condition to check"
    ],
    "rows": [
      [
        "Stop a target briefly",
        "Hypnotic Spores · 20 EP",
        "Sleep lasts up to 5 seconds, ends on damage, and is ineffective against Grass targets. Coordinate the next hit."
      ],
      [
        "Deal a charged hit",
        "Energy Orb · 10 initial cost",
        "Each additional 0.6-second charge consumes 10 Energy, up to four times. Check the available budget before holding."
      ],
      [
        "Help teammates recover EP",
        "Ethereal Light Wave · 0 EP",
        "Teammates must be along the path for the 24% recovery-rate increase lasting 20 seconds. This is a rate bonus, not an instant refill."
      ],
      [
        "Increase own capacity",
        "Energy Full trait",
        "Maximum EP increases by 10. This is not the Bubble Energy / next-skill mechanic used by Bubbeep and Glameep."
      ],
      [
        "Travel by flight",
        "Fly Lv.2 under Pathfinding",
        "Prismana is the reviewed form. The source supplies no habitat, acquisition gate or comparative flight speed."
      ]
    ],
    "note": "Prismana Wiki re-read December 1. The identically named Energy Full traits do different things on different species; do not transfer one mechanic to another."
  },
  "checked": "2026-12-01"
});
detailPlayerGuides.glameep.sources.push(["Official Glameep Tempest form", "https://wiki.aniimo.com/item/010/tempest-form/300301"]);
detailPlayerGuides.glameep.routeChecklist[1][1] = "Both reviewed Basic forms are Grass / Water and use Bubble Energy. Their pathfinding levels and listed skill options differ. Compare those fields instead of inferring an evolution link from the shared trait.";
detailPlayerGuides.glameep.points.push(["Keep Tempest separate from Basic and event names", "The independently reviewed Tempest page lists Wind / Grass, Heal, Crescent Bay and Swim Lv.2. It displays the same five skill descriptions as Basic. No specific weather trigger or acquisition recipe is supplied; a Tempest Wiki link does not establish that it is the Prismana encounter named by an event."]);
detailPlayerGuides.piopiota.sources.push(["Official Piopiota Nighttime form", "https://wiki.aniimo.com/item/051/nighttime-form"]);
detailPlayerGuides.piopiota.points.push(["Nighttime adds Dark typing", "The separately reviewed Nighttime page lists Dark / Water, Support and Swim Lv.3, with the same displayed trait and four skills as Basic. Neither reviewed record lists a habitat. Its nighttime dating overview does not provide a capture hour, coordinate or transformation recipe."]);

// December 2: form-specific discovery and combat choices. Browser bodies remain deferred.
import { discoveryDetails, discoveryDetailAdditions } from './discovery-details.js';
Object.assign(detailPlayerGuides, discoveryDetails);
for (const [id, { pointsAdd, ...changes }] of Object.entries(discoveryDetailAdditions)) {
 Object.assign(detailPlayerGuides[id], changes);
 detailPlayerGuides[id].points.push(...pointsAdd);
}

import { combatChoiceDetails } from './combat-choice-details.js';
Object.assign(detailPlayerGuides, combatChoiceDetails);

// Season-end acquisition is distinct from the Wiki combat record.
detailPlayerGuides.sparkelf = {
 title: 'Sparkelf after Season 1: Formula, Basic and Prismana routes', checked: '2026-12-03',
 points: [
 ['Check whether you obtained Flame Cookie Formula', 'The collaboration ends with Season 1. The December 3 refreshed wrap-up preserves the following route for players who obtained the Formula: buy Flame Cookies from the Event Vendor and turn them in when nurturing the ecosystem to obtain Sparkelf Basic. It does not announce a new post-event way to obtain the Formula. Check that prerequisite before spending time on the route.'],
 ['Prismana uses RV dispatches', 'The same notice says RV dispatches have a chance to obtain Sparkelf Prismana. It does not publish a probability, dispatch duration or guaranteed number of attempts. The Basic ecosystem route is not a promise of a Prismana reward.'],
 ['Creature availability differs from collaboration cosmetics', 'The notice says there are currently no plans to bring back the Sparkelf accessory, Sparkelf Lamp furniture, Sparkelf Surprise Profile Card, Springing Sparkelf avatar and Prismatic Flame avatar frame. A continued creature-acquisition route does not keep those cosmetics claimable.'],
 ['Use the correct season cutoff', 'Season 1 ends December 9 at 23:00 UTC+0 / 19:00 UTC−4, or December 10 at 07:00 UTC+8. These are the same instant. The Formula continuation is a settlement rule; it is not an extension of every collaboration reward or a precise capture coordinate.']
 ],
 faq: [['Can I still obtain Sparkelf after Season 1?', 'The refreshed settlement notice preserves the Basic ecosystem route for players who obtained Flame Cookie Formula, and says Prismana has a chance through RV dispatches. It does not announce a new way to obtain the Formula after the event.']],
 sources: [['Season settlement refreshed December 3','https://www.aniimo.com/newslist/detail/100359']],
 relatedGuides: [['Season 2 settlement checklist','/guides/aniimo-season-2/'],['Capture routes by current progress','/how-to-catch-aniimo/']]
};

// December 4: exact forms and future event acquisition have independent evidence.
detailPlayerGuides.scrubbit = {
  "title": "Scrubbit: Basic vs Rainfall and the Prismana event",
  "seoTitle": "Scrubbit Location, Rainfall Form and Prismana Event Dates",
  "seoDescription": "Find Scrubbit in Rosy Mirelands, compare Basic and Rainfall skills and stats, and check the December 14–20 Prismana event at two announced areas.",
  "quickAnswer": "Scrubbit Basic and Rainfall both list Rosy Mirelands, Water / BREAK, Fly Lv.1 and Swim Lv.2. The separate Prismana event is announced for December 14–20, 2026 at Rosy Mirelands / Nimbus Fields; it does not establish permanent Prismana habitat or the event form’s combat stats.",
  "pathfinding": "Fly Lv.1; Swim Lv.2",
  "checked": "2026-12-04",
  "decision": {
    "title": "Which Scrubbit record answers your question?",
    "headers": [
      "Record",
      "Verified answer",
      "Limit"
    ],
    "rows": [
      [
        "Basic",
        "Water / BREAK; Rosy Mirelands; Fly Lv.1 / Swim Lv.2",
        "No surveyed capture coordinate"
      ],
      [
        "Rainfall",
        "Same displayed type, role, habitat, traversal and six stats as Basic",
        "Rainy romance lore gives no transformation recipe"
      ],
      [
        "Prismana event",
        "December 14–20; Rosy Mirelands / Nimbus Fields",
        "Dates only; exact hours, odds and combat record unannounced"
      ]
    ],
    "note": "Basic and Rainfall official Wiki pages read December 4. Prismana dates come from the December 3 preview and describe a separate event form."
  },
  "points": [
    [
      "Basic and Rainfall share the displayed numbers",
      "Both reviewed pages display HP 112, BREAK 107, ATK 88, MDEF 80, PDEF 70 and REGEN 85 (total 542). Both list Water Orb for mobility: launch a waterball. This comparison establishes displayed equality for these fields, not identical acquisition requirements or a tested performance ranking."
    ],
    [
      "Read the marks before following up",
      "The pages display Thoughtful Service and Sludge Clearing clauses. The final Basic Attack hit places a far-side mark; hitting that marked side with a skill removes it and deals 35 Might. Thoughtful Service lists healing for 3% of own maximum HP; Sludge Clearing lists six Water Debuff stacks. Inspect the equipped/current trait rather than assuming both clauses always activate together."
    ],
    [
      "Ten Water Debuff stacks change the finisher",
      "Frogs Love Baths displays 40 cost and 120 Power across three hits. At least ten Water Debuff stacks are required for the clause that consumes three stacks and increases Might by 35%. Back Pounding Leaf Strike displays 10 cost / 30 Power; Limber Up Rapid Kicks displays 15 / 30 with 3% own maximum HP healing. Build around the stated trigger, not an unconditional finisher bonus."
    ],
    [
      "Healing reduction and Rainfall unlock are different questions",
      "Rain Pond Leaf Strike displays 10 cost / 20 Power and reduces received healing by 70% for 20 seconds. Rainfall’s rainy romantic moment and bouquet story is not a verified rain hour, weather-spawn rule or evolution recipe. Neither page establishes a Prismana skill kit."
    ],
    [
      "Plan Prismana as a limited phase",
      "The December 3 preview pairs Rosy Mirelands and Nimbus Fields for December 14–20. Nurture the ecosystem in either listed area during the phase, then inspect the current event requirements and exact form. No offering recipe, threshold, precise hour, timezone or guaranteed odds is supplied. This future phase is separate from the Basic/Rainfall habitat record."
    ]
  ],
  "faq": [
    [
      "When and where is the Prismana Scrubbit event?",
      "Basic and Rainfall list Rosy Mirelands. The separate December 14–20 Prismana event pairs Rosy Mirelands / Nimbus Fields. No precise coordinate or permanent Prismana habitat is verified here."
    ],
    [
      "How do I unlock Rainfall Scrubbit?",
      "The reviewed Wiki supplies Rainfall lore and form data, but no exact unlock procedure. Rain-themed lore alone does not establish a weather trigger or recipe."
    ],
    [
      "Does Rainfall Scrubbit have higher stats than Basic?",
      "The six displayed stats are the same on the two reviewed pages. This does not establish acquisition requirements or the separate Prismana form’s combat values."
    ]
  ],
  "sources": [
    [
      "Official Scrubbit Basic",
      "https://wiki.aniimo.com/item/017/basic-form/300301"
    ],
    [
      "Official Scrubbit Rainfall",
      "https://wiki.aniimo.com/item/017/rainfall-form/300301"
    ],
    [
      "Season 2 preview · December 3",
      "https://www.aniimo.com/newslist/detail/100372"
    ]
  ],
  "relatedGuides": [
    [
      "Prismana phase calendar",
      "/guides/aniimo-prismatic-energy/"
    ],
    [
      "Season 2 carry-over checklist",
      "/guides/aniimo-season-2/"
    ]
  ]
};

// Dated event supplements do not refresh the exact-form skill review date.
detailPlayerGuides.glameep.points.push(
  ['Prismana return: November 30–December 7', 'The October 27 Vein Abundance notice returns Prismana Glameep to Crescent Bay / Echoback Landing from November 30 at 04:00 through December 7, 2026 at 03:59 in each server zone. Student II is required. This event pairs two regions; it does not give a permanent Basic spawn pin, a guaranteed catch, or a Tempest transformation recipe.'],
  ['Convert your server deadline before traveling', 'The final event cutoff is December 6 at 19:59 UTC for APAC, December 7 at 03:59 UTC for Europe and December 7 at 07:59 UTC for Americas. Unlike a shared global deadline, these end eight hours and four hours apart. Confirm the event target and form in your own server before investing in the trip. After that cutoff, this particular notice supplies no further Glameep return date.'],
);
detailPlayerGuides.glameep.faq.push(['Does the December 7 Prismana deadline remove Basic Glameep?', 'The deadline belongs to the Vein Abundance Prismana return. The separate Basic Wiki habitat record lists Crescent Bay; that listing supplies neither an event extension nor an exact permanent capture route.']);
detailPlayerGuides.glameep.sources.push(['Official Vein Abundance return schedule (re-read December 5)', 'https://www.aniimo.com/newslist/detail/100244']);
detailPlayerGuides.glameep.relatedGuides.push(['Server-specific activity calendar', '/events/']);

detailPlayerGuides.gracewing.points.push(['Limited reset: check the individual before rebuilding', 'The November 26 notice covers Gracewing obtained before that balance update in Basic, Sea of Flowers, Nighttime or Mountain Woods form. All regional reset cutoffs equal December 10, 2026 at 20:00 UTC: Europe December 10 20:00, Americas December 10 16:00 UTC−4, APAC December 11 04:00 UTC+8. Refunded EXP, Star Up, Awakening and Capafruit development is deducted or reset. The reset is optional; compare the individual preview with the support role you still need. Event eligibility names are quoted from the patch, not inferred from Wiki variant labels.']);
detailPlayerGuides.gracewing.faq.push(['Where can I check the Gracewing refund rules?', 'Use the linked reset checklist for the four eligible pre-update forms, each development refund and the shared December 10 20:00 UTC deadline. Confirm your individual in the client; no automatic refund is announced.']);
detailPlayerGuides.gracewing.relatedGuides.unshift(['Gracewing reset and refund checklist', '/guides/gracewing-reset/']);
detailPlayerGuides.gracewing.sources.push(['Official limited-reset notice (re-read December 5)', 'https://www.aniimo.com/newslist/detail/100312']);
