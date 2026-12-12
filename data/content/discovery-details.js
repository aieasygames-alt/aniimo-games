// Source-based player choices, verified December 2, 2026. No gameplay testing claimed.
export const discoveryDetails = {
  "hummin": {
    "headline": "Hummin Location: Basic vs Mountain Form, Skills and BREAK",
    "quickAnswer": "Hummin Basic lists Nimbus Fields, The Mistwoods, The Argent Strait, Forest of Falling Stars and Blitzwood. Mountain Hummin instead lists Sea of Flowers and Berylline Vale; the Wiki describes its skin as mineral-red. Match the form before following a location or identifying a pink-looking encounter.",
    "title": "Hummin: choose the form before the route",
    "points": [
      [
        "Basic and Mountain use different habitat lists",
        "Basic lists five areas, while Mountain lists Sea of Flowers and Berylline Vale. Both reviewed pages label Hummin Grass / BREAK and display the same three combat skills. Shared skills do not make the two habitat lists interchangeable."
      ],
      [
        "Looking for a pink Hummin?",
        "The official Mountain overview calls its skin mineral-red. That makes Mountain a relevant form to inspect when a player describes a reddish or pink-looking Hummin, but color wording alone cannot identify a screenshot, a Sparkling hue or a transformation recipe. Compare the form label in the live Aniilog with the linked illustration."
      ],
      [
        "Use a zero-cost recovery option deliberately",
        "Euphoric Sonic Blast displays Cost 0, Power 30, a frontal cone and restoration of 10 energy. Gravel Tackle and Plant Charge each display Cost 10 and Power 39. Check the target position and current resource bar; the text does not establish a damage-per-second rotation or party-wide Energy recovery."
      ],
      [
        "Read Energized as conditional BREAK scaling",
        "For every 1,000 max HP, Energized increases BREAK damage by 2%. This is a relationship in the trait description, not proof that raising HP is always the best upgrade. No rounding behavior, optimal HP breakpoint or tested comparison with offensive stats is established."
      ],
      [
        "Dig In is not a verified travel tunnel",
        "The Mobility description says roots firmly into the ground. It does not say that Hummin travels underground, blocks ranged attacks or gains Geoclaw’s Tunnel immunity. Keep the two mobility skills separate."
      ]
    ],
    "faq": [
      [
        "Where is Mountain Hummin found?",
        "The reviewed official Mountain-form page lists Sea of Flowers and Berylline Vale. It does not supply a precise coordinate, catch hour or method to transform Basic Hummin."
      ],
      [
        "Is pink Hummin definitely Mountain Form?",
        "Not from color alone. The Mountain overview describes mineral-red skin. Verify the form label and illustration; a pink-looking image does not prove its form or Sparkling hue."
      ]
    ],
    "sources": [
      [
        "Official Hummin Basic",
        "https://wiki.aniimo.com/item/020/basic-form"
      ],
      [
        "Official Hummin Mountain",
        "https://wiki.aniimo.com/item/020/mountain-form"
      ]
    ],
    "decision": {
      "title": "Hummin location and form checks",
      "headers": [
        "Goal or question",
        "What the source says",
        "How to use it"
      ],
      "rows": [
        [
          "Find ordinary Basic Hummin",
          "Five Basic habitats are listed",
          "Choose an accessible area and confirm Basic in the live Aniilog; no exact spawn pin is supplied."
        ],
        [
          "Find the reddish Mountain form",
          "Sea of Flowers / Berylline Vale",
          "Open Mountain’s illustration and form label before using a community marker."
        ],
        [
          "Need Energy during combat",
          "Euphoric Sonic Blast: Cost 0, restores 10 energy",
          "Aim the frontal cone; do not treat this as a documented team heal."
        ],
        [
          "Compare a BREAK investment",
          "Energized scales with max HP",
          "Read the trait separately from skill Power and upgrade costs."
        ]
      ],
      "note": "Both exact forms re-read December 2, 2026. No capture route or transformation method was tested."
    },
    "checked": "2026-12-02",
    "relatedGuides": [
      [
        "Choose a party job",
        "/aniimo-roles/"
      ],
      [
        "Compare exact forms",
        "/compare/aniimo/"
      ],
      [
        "Habitats and location limits",
        "/topics/aniimo-locations/"
      ]
    ]
  },
  "tuckin": {
    "headline": "Tuckin Skills: Hummin Summons, BREAK and Healing Limits",
    "quickAnswer": "Tuckin Basic is Grass / BREAK. Prank Master summons one Hummin on battle entry, then another every 10 seconds up to three. Draw Nourishment supports Tuckin and Hummin rather than documenting a general party heal; the reviewed Basic page lists no habitat.",
    "title": "Tuckin: build around the summoned Hummin, not a general healer",
    "points": [
      [
        "Separate summons from your collection",
        "Prank Master explicitly describes assistance summoned on entering battle. It does not say you must catch three Hummin, put them in three party slots or evolve a captured Hummin to activate the effect. Read summon count in the current encounter rather than assuming a collected roster determines it."
      ],
      [
        "Respect the three-unit ceiling",
        "The trait starts with one Hummin and adds one every 10 seconds up to three. The description does not specify what happens after a summon is defeated or whether leaving battle preserves the timer. Do not spend around a guessed replacement or carry-over mechanic."
      ],
      [
        "Draw Nourishment has different recipients",
        "At Cost 30, it grants self and Hummin 20% BREAK efficiency, instantly restores 50% HP to all Hummins, and heals self and nearby Hummins for 2% HP per second. The instant 50% line is not described as a 50% self-heal. No duration is published in the displayed text; do not calculate a guaranteed full heal."
      ],
      [
        "Choose control or a lower displayed cost",
        "Haunting Choir costs 20, has 47 Power and inflicts a one-second Stun. Noisy Strikes and Off-Key Shock Wave each cost 10 with 39 Power; their damage types differ. All command Hummin movement toward the target. A control requirement can matter more than comparing the Power numbers alone."
      ],
      [
        "A root-themed description is not a catch location",
        "Basic has no named habitat or Mobility entry in this review. Its overview about absorbing nutrients does not establish a forest spawn, an underground route or Mountain acquisition. Use the current Aniilog before planning travel."
      ]
    ],
    "faq": [
      [
        "Does Tuckin heal every party member?",
        "The reviewed Draw Nourishment text names self and Hummin, with different instant and ongoing recovery recipients. It does not describe a general party heal."
      ],
      [
        "Where can I catch Tuckin?",
        "No habitat is displayed on the reviewed Basic-form page. A precise route or evolution requirement is not established here."
      ]
    ],
    "sources": [
      [
        "Official Tuckin Basic",
        "https://wiki.aniimo.com/item/022/basic-form"
      ]
    ],
    "decision": {
      "title": "Tuckin summon and support decisions",
      "headers": [
        "Goal or question",
        "What the source says",
        "How to use it"
      ],
      "rows": [
        [
          "Only one Hummin appears on entry",
          "One initially; another every 10s, maximum three",
          "Check battle duration before assuming all three should appear immediately."
        ],
        [
          "Want immediate recovery",
          "50% HP to all Hummins",
          "Do not transfer that instant amount to Tuckin or unrelated teammates."
        ],
        [
          "Want a short control window",
          "Haunting Choir: 1s Stun, Cost 20",
          "Check whether the target can be stunned; no universal boss strategy is claimed."
        ],
        [
          "Planning a capture trip",
          "No Basic habitat is published",
          "Use live Aniilog evidence rather than the root-themed overview."
        ]
      ],
      "note": "Official Basic page re-read December 2. Summon behavior after defeat and healing duration remain unspecified."
    },
    "checked": "2026-12-02",
    "relatedGuides": [
      [
        "Choose a party job",
        "/aniimo-roles/"
      ],
      [
        "Compare exact forms",
        "/compare/aniimo/"
      ],
      [
        "Habitats and location limits",
        "/topics/aniimo-locations/"
      ]
    ]
  },
  "fentuft": {
    "headline": "Fentuft Location and Skills: Thunderbond, Thunder Field and Fly",
    "quickAnswer": "Fentuft Basic lists Driftwise Meadow, Lightning / DPS and Fly Lv.1. Thunderbond reaches 30 stacks before the next skill or Ultimate activates a ten-second Thunderwing Stance; Thunder Field has a separate eight-second duration and Lightning-hit trigger.",
    "title": "Fentuft: distinguish Thunderbond from Thunder Field",
    "pathfinding": "Fly Lv. 1",
    "points": [
      [
        "Use the source-listed habitat",
        "The exact Basic-form page lists Driftwise Meadow. An older promotional region association or the creature’s flying appearance should not replace this habitat. The source provides no precise pin, time-of-day requirement or guaranteed spawn frequency."
      ],
      [
        "Count hits, then look for the next activation",
        "Thunderbond gains one stack when this Aniimo’s attack hits a target. At 30 stacks, using the next skill or Ultimate enters Thunderwing Stance for 10 seconds. Thirty stacks is the listed activation gate; it is not a published thirty-second timer or a claim about how many stacks every multi-hit skill produces."
      ],
      [
        "Thunder Field needs Lightning hits",
        "Thunder Field costs 20, displays Power 1 and follows the target for eight seconds. A Lightning attack hitting a target inside triggers an additional Lightning attack and Lightning Debuff, no more than once every 0.2 seconds. The displayed Power 1 alone does not describe the total damage of the triggered field."
      ],
      [
        "Do not turn a rate limit into guaranteed damage",
        "The 0.2-second line restricts trigger frequency; it does not guarantee a proc every interval. Actual hits, target position and the current client determine what happens. No tested best rotation or additive damage calculation is supplied."
      ],
      [
        "Keep flight and Scurry separate",
        "Fly Lv.1 is the Pathfinding field. Scurry is a short forward rush under Mobility. Neither field establishes the fastest travel speed, invulnerability or a region unlock. Lightning Dart separately costs 20, has 50 Power and draws targets closer over time."
      ]
    ],
    "faq": [
      [
        "Where is Fentuft found?",
        "The reviewed Basic-form page lists Driftwise Meadow. Exact coordinates and capture conditions are not provided."
      ],
      [
        "Does Thunder Field automatically trigger every 0.2 seconds?",
        "No. A Lightning attack must hit a target within the field, and the text limits triggering to no more than once every 0.2 seconds."
      ]
    ],
    "sources": [
      [
        "Official Fentuft Basic",
        "https://wiki.aniimo.com/item/059/basic-form"
      ]
    ],
    "decision": {
      "title": "Fentuft: choose the relevant ability",
      "headers": [
        "Goal or question",
        "What the source says",
        "How to use it"
      ],
      "rows": [
        [
          "Find a catch area",
          "Driftwise Meadow",
          "Check the live Basic-form entry before traveling."
        ],
        [
          "Activate Thunderwing Stance",
          "30 Thunderbond stacks, then next skill or Ultimate",
          "Do not confuse its 10s duration with Thunder Field’s 8s duration."
        ],
        [
          "Use Thunder Field",
          "Lightning hit on a target inside the field",
          "Read the trigger and rate limit rather than evaluating only Power 1."
        ],
        [
          "Cross a traversal obstacle",
          "Fly Lv.1; Scurry is a different field",
          "Match the live obstacle requirement; no speed comparison is established."
        ]
      ],
      "note": "Official Basic page re-read December 2. Published conditions are not performance measurements."
    },
    "checked": "2026-12-02",
    "relatedGuides": [
      [
        "Choose a party job",
        "/aniimo-roles/"
      ],
      [
        "Compare exact forms",
        "/compare/aniimo/"
      ],
      [
        "Habitats and location limits",
        "/topics/aniimo-locations/"
      ]
    ]
  },
  "tromber": {
    "headline": "Tromber Location and Skills: Fly Lv.2, Waltz and Wind Resistance",
    "quickAnswer": "Tromber Basic lists The Argent Strait, Wind / Support and Fly Lv.2. Take Off evades ground enemies’ attacks but increases damage taken while airborne. Waltz boosts Crit Damage, while Band Member restores EP only to the next Chirpi family member switched in.",
    "title": "Tromber: flight has a defensive tradeoff",
    "pathfinding": "Fly Lv. 2",
    "points": [
      [
        "Start with The Argent Strait",
        "This is the only habitat displayed on the reviewed Basic-form page. Beach and Highland are separately named forms, but their names alone do not give locations or acquisition requirements. No exact catch coordinate is verified."
      ],
      [
        "Take Off is not unconditional safety",
        "Take Off enters the Flying state to evade attacks from ground enemies, but the text says Tromber takes more damage while airborne. That tradeoff matters when attacks still connect. Fly Lv.2 is a separate Pathfinding entry and should not be read as a damage-resistance level."
      ],
      [
        "Keep Band Member within its named family",
        "Switching in battle restores 20 EP to the next Chirpi family member switched in, at most once every 20 seconds. This does not promise restoration to any next party member, nor establish a tested evolution requirement from Chirpi to Tromber."
      ],
      [
        "Use Waltz for its stated buff",
        "Waltz displays Cost 0 and increases Crit Damage by 27% for 20 seconds. With three movement-series buffs active, all effects from those buffs increase by 30%. It is not a Crit Rate bonus; the source does not provide a complete three-buff team rotation or prove that every buff is team-wide."
      ],
      [
        "Spiral Blade has a delayed second hit",
        "It costs 20 with 62 Power. One second after impact, a second explosion deals additional area damage equal to 30% of original Might and lowers Wind Resistance by 3%, up to five stacks, for 20 seconds. The debuff is attached to the second explosion; do not assume it applies before that hit."
      ]
    ],
    "faq": [
      [
        "Can Tromber fly?",
        "Basic Tromber lists Fly Lv.2 under Pathfinding and Take Off under Mobility. Take Off also increases damage taken while airborne."
      ],
      [
        "Does Waltz increase Crit Rate?",
        "The reviewed text says Crit Damage increases by 27% for 20 seconds. Crit Damage and Crit Rate are different properties."
      ]
    ],
    "sources": [
      [
        "Official Tromber Basic",
        "https://wiki.aniimo.com/item/008/basic-form"
      ]
    ],
    "decision": {
      "title": "Tromber flight and party-use checks",
      "headers": [
        "Goal or question",
        "What the source says",
        "How to use it"
      ],
      "rows": [
        [
          "Need flight",
          "Basic: Fly Lv.2",
          "Use the obstacle’s displayed requirement, not an assumed flight-speed rank."
        ],
        [
          "Trying to evade ground attacks",
          "Take Off also increases airborne damage taken",
          "Inspect incoming attacks and the tradeoff before staying airborne."
        ],
        [
          "Need switching EP",
          "Band Member: next Chirpi family member, 20s minimum trigger interval",
          "Do not apply its 20 EP to an arbitrary teammate."
        ],
        [
          "Want Wind resistance reduction",
          "Spiral Blade second explosion",
          "Allow for the one-second delay and check that the follow-up hits."
        ]
      ],
      "note": "Official Basic page re-read December 2. Flight speed, acquisition and a complete buff rotation are not tested."
    },
    "checked": "2026-12-02",
    "relatedGuides": [
      [
        "Choose a party job",
        "/aniimo-roles/"
      ],
      [
        "Compare exact forms",
        "/compare/aniimo/"
      ],
      [
        "Habitats and location limits",
        "/topics/aniimo-locations/"
      ]
    ]
  }
};
export const discoveryDetailAdditions = {
  "emberpup": {
    "headline": "Emberpup Location and Skills: Dodge Counters, Fire Debuff and Hustle",
    "quickAnswer": "Emberpup Basic lists Nimbus Fields, The Mistwoods, The Argent Strait, Echoback Landing and Beast Fang Ridge. Its zero-cost kicks gain extra effects on a successful dodge; Hustle continuously consumes stamina. Scorching Flames applies only against elementally countered targets.",
    "decision": {
      "title": "Emberpup: choose damage, control or movement",
      "headers": [
        "Goal or question",
        "What the source says",
        "How to use it"
      ],
      "rows": [
        [
          "Need a counterattack damage window",
          "Fire Kick: Cost 0, successful dodge adds the stated damage and 20% boost for 20s",
          "Check the successful-dodge condition instead of treating every cast as buffed."
        ],
        [
          "Need Lockdown",
          "Pebble Kick: Cost 0; successful dodge inflicts Lockdown for 8s",
          "Its control outcome differs from Fire Kick’s damage buff."
        ],
        [
          "Want aimed Fire Debuff application",
          "Fire Bolt: Cost 10, two stacks for 5s, hold to aim",
          "Keep its resource cost separate from the zero-cost kicks."
        ],
        [
          "Want faster overland movement",
          "Hustle continuously consumes stamina",
          "Keep a reserve for the next obstacle; no fastest-route claim is established."
        ]
      ],
      "note": "Basic form re-read December 2. Published dodge wording is preserved without deriving an unverified combined multiplier."
    },
    "relatedGuides": [
      [
        "Compare DPS and BREAK jobs",
        "/aniimo-roles/"
      ],
      [
        "Avoid form and reward mistakes",
        "/aniimo-beginner-mistakes/"
      ],
      [
        "Choose a habitat",
        "/topics/aniimo-locations/"
      ]
    ],
    "pointsAdd": [
      [
        "Choose the counter for the outcome you need",
        "Fire Kick adds a damage-buff outcome after a successful dodge; Pebble Kick instead adds Lockdown. When a target needs control, choosing solely by displayed Power can miss the useful effect. These are readings of the two descriptions, without a measured damage or control-resistance test."
      ]
    ],
    "checked": "2026-12-02"
  },
  "chirpi": {
    "headline": "Chirpi Location and Skills: Fly Lv.1, March and Family EP",
    "quickAnswer": "Chirpi Basic lists Nimbus Fields, The Argent Strait, Beast Fang Ridge and Blitzwood, with Fly Lv.1. Band Member restores EP only to the next Chirpi family member switched in. March provides its stated regeneration buff; Water Tornado deducts Energy from targets rather than documenting a transfer.",
    "decision": {
      "title": "Chirpi: flight, regeneration or target control?",
      "headers": [
        "Goal or question",
        "What the source says",
        "How to use it"
      ],
      "rows": [
        [
          "Need low-level flight",
          "Basic Pathfinding: Fly Lv.1",
          "Check the live obstacle requirement; Beach and Highland need their own form evidence."
        ],
        [
          "Want EP after switching",
          "20 EP to next Chirpi family member, at most once every 20s",
          "Do not plan the benefit for an unrelated teammate."
        ],
        [
          "Want March regeneration",
          "0.8% max HP each second for 20s",
          "The three-movement-buff bonus needs three active buffs; no complete setup is established here."
        ],
        [
          "Want a puddle interaction",
          "Leaf Tornado: 100% extra damage on successful nearby-puddle absorption",
          "Keep the terrain condition when comparing it to the other vortex skills."
        ],
        [
          "Want to disrupt enemy Energy",
          "Water Tornado: deducts 4 Energy per hit from target",
          "This is not published as 4 Energy restored to Chirpi."
        ]
      ],
      "note": "Official Basic page re-read December 2. No universal team-wide March effect or flight-speed ranking is inferred."
    },
    "relatedGuides": [
      [
        "Tromber: Waltz and Fly Lv.2",
        "/aniimo/tromber/"
      ],
      [
        "HP recovery versus Energy",
        "/guides/aniimo-healing-vs-regen/"
      ],
      [
        "Traversal ability comparison",
        "/mechanics/twine-abilities/"
      ]
    ],
    "pointsAdd": [
      [
        "Compare March with Tromber’s Waltz",
        "Chirpi March restores HP over time, whereas Tromber Waltz raises Crit Damage. Both mention the condition of three active movement-series buffs. Sharing Band Member and a Wind Support label does not make their buff jobs identical. Choose the missing effect before spending on either form."
      ]
    ],
    "checked": "2026-12-02"
  }
};

// Search snippets use the same factual scope as the visible answers.
for (const guide of [...Object.values(discoveryDetails), ...Object.values(discoveryDetailAdditions)]) {
 guide.seoTitle = guide.headline;
}
const snippets = {
 hummin: 'Find Hummin by form: Basic lists five habitats; Mountain lists Sea of Flowers and Berylline Vale. Check the mineral-red description, BREAK trait and skills.',
 tuckin: 'Read Tuckin Basic summons, the three-Hummin limit, BREAK efficiency and healing recipients. Its reviewed official page lists no habitat or catch route.',
 fentuft: 'Fentuft Basic lists Driftwise Meadow and Fly Lv.1. Understand 30-stack Thunderbond, the eight-second Thunder Field and its Lightning-hit trigger.',
 tromber: 'Tromber Basic lists The Argent Strait and Fly Lv.2. Compare Take Off’s airborne damage tradeoff, Waltz Crit Damage and family-restricted EP recovery.',
 emberpup: 'Find Emberpup Basic’s listed habitats, choose Fire Kick or Pebble Kick dodge effects, and check Fire Bolt costs and Hustle stamina use.',
 chirpi: 'Find Chirpi Basic’s habitats and Fly Lv.1. Check March HP regeneration, family-restricted switching EP and Water Tornado’s enemy Energy reduction.',
};
for (const [id, description] of Object.entries(snippets)) (discoveryDetails[id] || discoveryDetailAdditions[id]).seoDescription = description;

discoveryDetailAdditions.emberpup.seoTitle = 'Emberpup Location: Dodge Skills, Fire Debuff & Hustle';
