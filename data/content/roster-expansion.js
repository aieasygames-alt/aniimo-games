// Official Wiki pages observed November 30, 2026. Numbers are region-local.
// Skills are those displayed on the linked form page; current-client availability is untested.
export const rosterExpansion = {
  "buffby": {
    "name": "Buffby",
    "no": "021",
    "elements": [
      "Wind"
    ],
    "role": "BREAK",
    "habitats": [
      "Wildwater Gorge"
    ],
    "description": "A burly powerhouse with exceptional strength but none of the brute attitude, it’s gentle at heart and meticulous in action. It patrols tirelessly around the hive, day and night, protecting the swarm.",
    "trait": "Honeydew Hauling: Hitting a target with a skill generates Honeydew that only the caster can pick up. Picking it up restores 4 Energy. After picking up 4 of them, Break Damage dealt is increased by 70%. However, using skills additionally costs 10 Energy, and hits will no longer generate [Honeydew]. These effects last 8s.",
    "skills": [
      [
        "Bee-Powered Tackle",
        "Physical · Cost 10 · Power 25. Charges at the target."
      ],
      [
        "Mighty Boulder Toss",
        "Physical · Cost 30 · Power 95. Picks up a massive boulder and slams it into the target, dealing massive damage."
      ],
      [
        "Majestic Stance",
        "Physical · Cost 20 · Power 20. Deals damage to nearby targets and grants a shield equal to 12% of max HP for 10s."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Physical · Cost 0 · Power 6. (BREAK) Wields the power of wind to attack targets at close range."
      ],
      [
        "Super Mega Spin-Bee",
        "Physical · Cost 0 · Power 150. Leads two Puffbies to rotate, dealing damage over time during the effect, and produces 2 [Honeydew]."
      ]
    ],
    "attributes": {
      "Total": 542,
      "HP": 126,
      "BREAK": 103,
      "ATK": 88,
      "M.DEF": 77,
      "P.DEF": 75,
      "REGEN": 73
    },
    "pathfinding": "",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/021/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "coinwisp": {
    "name": "Coinwisp",
    "no": "007",
    "elements": [
      "Dark"
    ],
    "role": "REGEN",
    "habitats": [
      "Crescent Bay",
      "Rosy Mirelands",
      "Wildwater Gorge"
    ],
    "description": "Coinwisp’s cap looks just like an oversized gold coin. It often hides inside, mischievously luring other creatures into chasing it. When danger strikes, it flings its cap to confuse its opponent, then slips away.",
    "trait": "The More, the Merrier: During battle, each Dark-type Aniimo in the party increases the entire party’s Energy Regeneration Rate by 4%.",
    "skills": [
      [
        "Coin Boost",
        "Support · Cost 0 · Power 0. Applies a [Pennywisp Mark] to the target for 20s. If the target is put in the Break state or defeated during that time, its [Pennywisp Mark] transfers to another nearby target and its duration refreshes, restoring 16 Energy to the applier. Can only trigger once every 15s."
      ],
      [
        "Showhand",
        "Magic · Cost 10 · Power 20. Throws a giant Coinwisp that explodes on hit, dealing AoE damage. The lower the target’s HP, the higher the damage, with bonus damage capped at 100% of Might."
      ]
    ],
    "innateSkills": [
      [
        "Attack",
        "Magic · Cost 0 · Power 6. Wields the power of Dark to attack targets at close range."
      ]
    ],
    "attributes": {
      "Total": 440,
      "HP": 85,
      "BREAK": 45,
      "ATK": 95,
      "M.DEF": 60,
      "P.DEF": 68,
      "REGEN": 87
    },
    "pathfinding": "",
    "mobility": "Tunnel: Enters the Tunneling state, becoming immune to ranged attacks while continuously consuming stamina, but can be knocked into the air by pound skills.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/007/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "crocobask": {
    "name": "Crocobask",
    "no": "019",
    "elements": [
      "Grass",
      "Water"
    ],
    "role": "Support",
    "habitats": [
      "Rosy Mirelands"
    ],
    "description": "It loves to float motionless on the river’s surface, soaking up the sun, and doesn’t mind being used like driftwood to step across. Just don’t stand on its back too long. It might suddenly flip over.",
    "trait": "Withered Wood Rot: Skill and Ultimate damage dealt to a target reduces its Grass Resistance by 17% for 10s.",
    "skills": [
      [
        "Gatorjaw Bite",
        "Physical · Cost 0 · Power 30. Pulls the target in front, then sprays forward, applying [Withered Wood Attachment] to 1 hit target for 15s. When a target with [Withered Wood Attachment] takes 5 instances of Grass-type Damage, triggers an AoE blast at the target’s location equal to 30 Might."
      ],
      [
        "Spring Renewal",
        "Support · Cost 20 · Power 67. Creates a Withered Wood zone underfoot, granting allied deployed Aniimo 16% Damage Reduction. Also, heals the deployed Grass-type Aniimo for 1% of the caster’s Max HP each second for 20s."
      ],
      [
        "Muddy Roll",
        "Physical · Cost 20 · Power 64. Leans its body to the side and rolls in the selected direction. Deals damage once at the end of the roll and leaves behind a wet muddy area, slowing targets that pass through it by 35% for 8s."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Physical · Cost 0 · Power 6. Wields the power of grass to attack targets at close range."
      ],
      [
        "Deepwater Croc King",
        "Physical · Cost 0 · Power 30. Increases the entire team’s Grass Elemental Boost by 16% for 30s. Triggers the [Withered Wood Attachment] effect on nearby targets and resets its duration. At the same time, applies [Withered Wood Attachment] to 1 target without this effect."
      ]
    ],
    "attributes": {
      "Total": 517,
      "HP": 110,
      "BREAK": 50,
      "ATK": 113,
      "M.DEF": 80,
      "P.DEF": 82,
      "REGEN": 82
    },
    "pathfinding": "Swim Lv.2",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/019/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "dewlop": {
    "name": "Dewlop",
    "no": "005",
    "elements": [
      "Water"
    ],
    "role": "Support",
    "habitats": [
      "Crescent Bay"
    ],
    "description": "Dewlop is active around waterways. Its body is almost entirely made of water, letting it shift shapes with ease. Maybe it’s just in its nature. It always wants to blend into any body of water it comes across.",
    "trait": "Dewtide Surge: When a Water-type Aniimo on the team deals damage to a target with at least 10 stacks of Water Debuff, each stack provides 1.2% Water Elemental Boost. Also, the caster permanently gains 20 stacks of [Water Debuff].",
    "skills": [
      [
        "Current Jet",
        "Magic · Cost 10 · Power 25. Continuously deals damage in a straight line ahead. Each hit can consume 2 stacks of the caster's [Water Debuff] to deal additional damage equal to 50% Might."
      ],
      [
        "Rapids Dewdrop",
        "Magic · Cost 10 · Power 20. Fires a dewdrop that creates a rapids field, pulling targets in the area toward the center once. The dewdrop deals damage to targets in the area every second and drains 10 Energy from them each second, lasting 6s."
      ],
      [
        "Whirlpool Dewdrop",
        "Magic · Cost 10 · Power 20. Fires a dewdrop that creates a whirlpool field, pulling targets in the area toward the center once. The dewdrop deals damage to targets in the area every second and applies 1 stack(s) of [Water Debuff], lasting 6s."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Magic · Cost 0 · Power 6. Wields the power of water to attack targets from a distance."
      ]
    ],
    "attributes": {
      "Total": 437,
      "HP": 76,
      "BREAK": 42,
      "ATK": 98,
      "M.DEF": 64,
      "P.DEF": 68,
      "REGEN": 89
    },
    "pathfinding": "Swim Lv.1",
    "mobility": "Water Spray: Sprays water continuously.",
    "forms": [
      "Basic",
      "Waterfall"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/005/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "dewple": {
    "name": "Dewple",
    "no": "006",
    "elements": [
      "Water"
    ],
    "role": "Support",
    "habitats": [
      "Crescent Bay"
    ],
    "description": "Made up of multiple Dewlops, Dewple’s individuals may drift apart now and then, but they never truly separate—always moving in sync as they follow the largest one.",
    "trait": "Dewtide Surge: When a Water-type Aniimo on the team deals damage to a target with at least 10 stacks of Water Debuff, each stack provides 1.2% Water Elemental Boost. Also, the caster permanently gains 20 stacks of [Water Debuff].",
    "skills": [
      [
        "Current Jet",
        "Magic · Cost 10 · Power 25. Continuously deals damage in a straight line ahead. Each hit can consume 2 stacks of the caster's [Water Debuff] to deal additional damage equal to 50% Might."
      ],
      [
        "Whirlpool Dewdrop",
        "Magic · Cost 10 · Power 20. Fires a dewdrop that creates a whirlpool field, pulling targets in the area toward the center once. The dewdrop deals damage to targets in the area every second and applies 1 stack(s) of [Water Debuff], lasting 6s."
      ],
      [
        "Tide Resonance",
        "Support · Cost 0 · Power 0. Grants the entire team 8% increased Water Damage Boost. Each second, applies 1 stacks of [Water Debuff] to targets within range for 15s."
      ],
      [
        "Rapids Dewdrop",
        "Magic · Cost 10 · Power 20. Fires a dewdrop that creates a rapids field, pulling targets in the area toward the center once. The dewdrop deals damage to targets in the area every second and drains 10 Energy from them each second, lasting 6s."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Magic · Cost 0 · Power 6. Wields the power of water to attack targets from a distance."
      ],
      [
        "Super Water Overload",
        "Magic · Cost 0 · Power 100. Deals instant damage to the frontal area and applies 12 stacks of [Water Debuff]."
      ]
    ],
    "attributes": {
      "Total": 515,
      "HP": 105,
      "BREAK": 50,
      "ATK": 115,
      "M.DEF": 75,
      "P.DEF": 80,
      "REGEN": 90
    },
    "pathfinding": "Swim Lv.3",
    "mobility": "Water Spray: Sprays water continuously.",
    "forms": [
      "Basic",
      "Waterfall"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/006/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "dreaple": {
    "name": "Dreaple",
    "no": "019",
    "elements": [
      "Dark"
    ],
    "role": "Support",
    "habitats": [],
    "description": "Their fur that has absorbed dream energy presents a mesmerizing illusion of colors. When the fur is used as a pillow, Pathfinders sink into sweet dreams.",
    "trait": "Counting Sheep: Every 10s, the next skill applies 1 stack of [Drowsiness] to the target. At 3 stacks, the target enters [Nightmare] for 20s. Targets in [Nightmare] have their Dark Resistance reduced by 27% and cannot move or cast skills for 3s. Taking damage removes the control effect.",
    "skills": [
      [
        "Nimbi Attack",
        "Magic · Cost 20 · Power 30. Summons a Nimbi that follows the caster, damaging targets in its path and applying 1 stack of [Drowsiness]. When hitting the caster, the Nimbi charges back toward the target."
      ],
      [
        "Nightmare Devourer",
        "Support · Cost 20 · Power 0. Restores 5% HP to this Aniimo and nearby allies, then absorbs [Nightmare] from nearby targets. Each absorbed [Nightmare] status increases healing by 2%, up to 3 stacks."
      ],
      [
        "Hypnotic Cloud Shot",
        "Magic · Cost 20 · Power 45. Fires a Hypnotic Cloud Shot at the target. After it explodes, it deals damage to targets in the area and applies 1 stack of Drowsiness."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Magic · Cost 0 · Power 6. Wields dark power to attack targets from a distance."
      ],
      [
        "Dream Blast",
        "Magic · Cost 0 · Power 84. Deals damage to targets in range and applies 2 stacks of [Drowsiness]. Increases the whole team’s Dark damage by 20% for 30s."
      ]
    ],
    "attributes": {
      "Total": 520,
      "HP": 100,
      "BREAK": 50,
      "ATK": 110,
      "M.DEF": 103,
      "P.DEF": 77,
      "REGEN": 80
    },
    "pathfinding": "Fly Lv.1",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/019/basic-form",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "ekrim": {
    "name": "Ekrim",
    "no": "029",
    "elements": [
      "Dark"
    ],
    "role": "BREAK",
    "habitats": [
      "Cloudreach Falls"
    ],
    "description": "Elusive Ekrim can skillfully grab treasures with the talon on its tail and then vanish into the darkness without a trace.",
    "trait": "Heart Spike: Landing a CRIT grants 1 stack of [Shadow]. Accumulating 8 stacks of [Shadow] turns the next Basic Attack into an enhanced Tail Hook attack, dealing damage equal to 45 Might to the locked-on target and restoring 3% of the caster’s lost HP.",
    "skills": [
      [
        "Shadow Wing Slash",
        "Physical · Cost 20 · Power 50. Dashes toward the target and slashes with the wings to deal damage. Increases the caster’s Crit Rate by 15% for 20s."
      ],
      [
        "Shadow Avatar",
        "Physical · Cost 30 · Power 104. Blinks to the target and deals damage once. Cast the second stage to slam the ground. If the second-stage damage lands a Crit, immediately gains max stacks of [Shadow] (8 stacks). The second-stage skill grants additional Crit Rate ranging from 0% to 30%; the farther the target, the higher the bonus."
      ],
      [
        "Guilty Hook",
        "Physical · Cost 20 · Power 73. Launches a Hookshot to damage targets in a frontal cone. Then retracts the Hookshot to damage them again and pulls non-Alpha targets in front of the caster."
      ],
      [
        "Flamewing Slash",
        "Physical · Cost 20 · Power 15. Quickly charges toward the target, dealing damage with wing slashes, and applies [Lockdown] on hit, lasting 20s."
      ]
    ],
    "innateSkills": [
      [
        "Honor Among Thieves",
        "Physical · Cost 0 · Power 130. Dives and surges behind the target to deal wide-area damage. Steals 20% BREAK Efficiency from the target for 20s."
      ],
      [
        "ATK",
        "Physical · Cost 0 · Power 6. (BREAK) Wields the power of darkness to attack targets at close range."
      ]
    ],
    "attributes": {
      "Total": 542,
      "HP": 110,
      "BREAK": 108,
      "ATK": 88,
      "M.DEF": 70,
      "P.DEF": 76,
      "REGEN": 90
    },
    "pathfinding": "Fly Lv.2",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/029/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "helion": {
    "name": "Helion",
    "no": "99998",
    "elements": [
      "Light"
    ],
    "role": "DPS",
    "habitats": [],
    "description": "Enthusiastic and confident, they always stand up for their friends at critical moments, displaying amazing power.",
    "trait": "Solar Grace: When not attacking with an advantageous element, final damage increases by 30%. Every 4 basic attacks grants [Solar Halo], enhancing the next skill.",
    "skills": [
      [
        "Light Bombardment",
        "Physical · Cost 20 · Power 62. Dives from the air at the target, causing a Holy Light explosion upon landing. If you have Ring of the Golden Sun, this damage is increased by 30%."
      ],
      [
        "Holy Roar",
        "Physical · Cost 10 · Power 30. Unleashes a lion’s roar imbued with holy power to attack targets. On hit, increases the user’s Light Damage Amp by 6%, stacking up to 3 times for 20s. [Solar Halo] enhances this skill’s effect, applying 3 stacks each time."
      ],
      [
        "Sun-Kissed",
        "Support · Cost 0 · Power 0. Bathes in sunlight and restores 20 EP. [Solar Halo] enhances the skill, restoring an extra 5 EP."
      ],
      [
        "Holy Storm",
        "Physical · Cost 20 · Power 60. Spins and leaps into the air, whipping up a storm that pulls targets toward its center while dealing high BREAK damage based on the Aniimo’s level. [Solar Halo] enhances the skill effect, with the final hit inflicting an additional 1s of stun."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Physical · Cost 0 · Power 6. Wields the power of light to attack targets at close range."
      ],
      [
        "Helios’ Judgment",
        "Physical · Cost 0 · Power 167. Unleashes Helios’ Judgment on nearby targets, dealing massive damage. Evolves into Soleon, increases its own Damage Amp by 15% until leaving combat, and gains Ring of the Golden Sun."
      ]
    ],
    "attributes": {
      "Total": 514,
      "HP": 100,
      "BREAK": 64,
      "ATK": 116,
      "M.DEF": 72,
      "P.DEF": 72,
      "REGEN": 90
    },
    "pathfinding": "",
    "mobility": "Hustle: Enters the Hustle state to move at high speed by continuously consuming stamina.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/99998/basic-form",
    "checked": "2026-11-30",
    "updated": "2026-11-30",
    "sourceCaveat": "The Innate Skills tab describes a transformation lasting through combat. This is skill wording from the linked form page, not verification of a permanent evolution path or unlock requirement."
  },
  "hexxin": {
    "name": "Hexxin",
    "no": "021",
    "elements": [
      "Dark",
      "Grass"
    ],
    "role": "REGEN",
    "habitats": [
      "The Mistwoods"
    ],
    "description": "They make bizarre noises to drive intruders to madness, lower their defenses and even cause them to pass out.",
    "trait": "Prank: Every 18s, the next skill applies [Curse] to enemies hit for 10s. Dark basic attacks restore 0.4 EP when hitting enemies with [Curse].",
    "skills": [
      [
        "Malicious Outburst",
        "Magic · Cost 20 · Power 82. Releases a wide-area energy burst around the target, dealing damage to targets hit and reducing subsequent shield values gained by 44% for 20s."
      ],
      [
        "Euphoric Sonic Blast",
        "Magic · Cost 0 · Power 36. Lets out a special scream, piercing all enemies ahead and restoring 10 Energy."
      ],
      [
        "Shard Impact",
        "Magic · Cost 20 · Power 65. Quickly steps back while leaving an Earthen sigil beneath the target—shrapnel continuously launches from the sigil to strike and Stun them for 2s."
      ],
      [
        "Black Hole Domain",
        "Magic · Cost 20 · Power 65. Quickly backsteps a short distance, leaving a black hole beneath the target that continuously pulls the target in and deals damage."
      ],
      [
        "Oozing Malice",
        "Magic · Cost 20 · Power 82. Releases an energy shock wave around the target, dealing damage to enemies hit and reducing their healing received by 44% for 20s."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Magic · Cost 0 · Power 6. Wields dark power to attack targets from a distance."
      ],
      [
        "Annihilation Bomb",
        "Magic · Cost 0 · Power 197. Gathers annihilation energy in the palm and hurls it toward the target, dealing massive AoE damage."
      ]
    ],
    "attributes": {
      "Total": 554,
      "HP": 115,
      "BREAK": 50,
      "ATK": 100,
      "M.DEF": 90,
      "P.DEF": 84,
      "REGEN": 115
    },
    "pathfinding": "",
    "mobility": "Luminous Seed: Throws luminous seeds that light up the surrounding area when they land.",
    "forms": [
      "Basic",
      "Mountain",
      "Prismana"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/021/basic-form",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "hoptail": {
    "name": "Hoptail",
    "no": "10004",
    "elements": [
      "Wind",
      "Lightning"
    ],
    "role": "DPS",
    "habitats": [],
    "description": "They use their special fur to capture charged particles in the air to produce and store electricity.",
    "trait": "Elastic Potential: Upon entering combat, Hoptail gains 1 stack of [Elasticity] each time it lands a tail attack hit or bounces. At 4 stacks of [Elasticity], gains [Elastic Burst], enhancing its skills.",
    "skills": [
      [
        "Hop Dash",
        "Physical · Cost 20 · Power 58. Gathers lightning power and dashes toward the target. Hold to charge and release; at full charge, the attack range increases and damage is increased by 50%, and also inflicts [Paralysis] for 6s. In the [Elastic Burst] state, releasing without charging will also inflict [Paralysis]."
      ],
      [
        "Spring Thrust",
        "Physical · Cost 20 · Power 68. Blinks near the target and attacks with a rapid series of thrusts. Using this while [Elastic Burst] is active increases the caster's damage by 40% for 20s."
      ],
      [
        "Tail Flick Combo",
        "Physical · Cost 10 · Power 35. Leaps into the air and slams the ground with its spring tail, dealing damage to the target. Can be used 3 times in a row. The third attack can consume [Elastic Burst] to enhance the skill, dealing additional damage equal to 80% Might."
      ]
    ],
    "innateSkills": [
      [
        "Bouncy",
        "Physical · Cost 0 · Power 168. Bounces continuously at high speed, dealing multi-hit damage to targets within range, and immediately gains [Elastic Burst]."
      ],
      [
        "ATK",
        "Physical · Cost 0 · Power 6. Wields the power of wind to attack targets at close range."
      ]
    ],
    "attributes": {
      "Total": 505,
      "HP": 95,
      "BREAK": 50,
      "ATK": 125,
      "M.DEF": 85,
      "P.DEF": 65,
      "REGEN": 85
    },
    "pathfinding": "Climb Lv.3",
    "mobility": "High Jump: Allows you to perform a higher jump.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/10004/basic-form/1000",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "hypnowl": {
    "name": "Hypnowl",
    "no": "003",
    "elements": [
      "Wind"
    ],
    "role": "REGEN",
    "habitats": [
      "Crescent Bay",
      "Wildwater Gorge",
      "Cloudreach Falls"
    ],
    "description": "Keen-eared, it can pick up every tiny sound around it. The moment it senses an intruder, it locks on with its big eyes, then unleashes hypnotic waves to confuse its target.",
    "trait": "Windveil Harvest: Each time an ally deals Wind Crit Damage to a target, they recover 1.5 Energy. Can trigger up to 1 times within 0.5s.",
    "skills": [
      [
        "Mesmerwave Recharge",
        "Magic · Cost 0 · Power 30. The twin eyes release a Bewildering Wave. On hit, increases the whole team’s Energy recovery rate by 16%. When hitting targets affected by [Bewilder] or targets in a Break State, Energy recovery rate is increased to 27% for 20s."
      ],
      [
        "Wind Bomb Therapy",
        "Magic · Cost 10 · Power 30. Fires a wind bomb from its tail that bounces between the target and itself. When the bomb hits the target, it deals damage; when it bounces back to the caster, it heals the entire team for 5% of the caster’s Max HP. The bomb can bounce up to 5 times."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Magic · Cost 0 · Power 6. Wields the power of wind to attack targets from a distance."
      ]
    ],
    "attributes": {
      "Total": 443,
      "HP": 87,
      "BREAK": 43,
      "ATK": 92,
      "M.DEF": 60,
      "P.DEF": 68,
      "REGEN": 93
    },
    "pathfinding": "Fly Lv.2",
    "mobility": "Gust: Flaps the wings to create a rectangular wind field that lasts 5s.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/003/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "hypnyto": {
    "name": "Hypnyto",
    "no": "10006",
    "elements": [
      "Wind"
    ],
    "role": "DPS",
    "habitats": [],
    "description": "Lazy yet sharp, Hypnyto loves to lounge in soft, cozy nests. The pair of eye-like markings on its wings enhance the hypnotic effect when it releases its waves.",
    "trait": "Refracted Feather Array: When a Basic Attack lands a hit, drops 1 [Refracting Feather] behind the target. The feather lasts 15s. This effect can trigger only once every 3s. Up to 3 instances of [Refracting Feather] can exist at the same time. No more feathers will drop while 3 are already present. For each [Refracting Feather] present, increases the caster’s Crit Rate by 6%.",
    "skills": [
      [
        "Featherblade Chase",
        "Magic · Cost 20 · Power 63. Fires a feather to deal damage, dropping [Refracting Feathers] to the left and right of the locked-on target. If there is a [Refracted Feather Array] on the field, move [Refracted Feather Array] to under the target’s feet."
      ],
      [
        "Gale Bind",
        "Magic · Cost 20 · Power 30. Fires a Wind Bomb to deal damage to the targets. Hit targets enter [Lockdown] for 12s."
      ],
      [
        "Gleamwing Chase",
        "Magic · Cost 20 · Power 30. Removes debuffs on the caster, then fires feathers to deal damage and drops [Refracted Feathers] on the left and right sides of the locked-on target. If there is a [Refracted Feather Array] on the field, moves the [Refracted Feather Array] under the target."
      ],
      [
        "Dazzling Prismglare",
        "Magic · Cost 20 · Power 75. Fires a beam forward from both eyes and wings, dealing damage to the target. If there are 3 instances of [Refracting Feather] on the field, relocates them all to the area near the target. Beams link between the [Refracting Feather] to form a closed area, creating a [Refracted Feather Array] that lasts 8s. Every 0.3s, it deals 1 hit with damage equal to 8 Might to targets on the edge of the span."
      ]
    ],
    "innateSkills": [
      [
        "Bewinged Kaleido-Eye",
        "Magic · Cost 0 · Power 165. Pulls targets in the area toward a point 8 m in front. After 1s, it detonates, dealing damage to targets within range and applying [Confused] for 3s."
      ],
      [
        "ATK",
        "Magic · Cost 0 · Power 6. Wields the power of wind to attack targets from a distance."
      ]
    ],
    "attributes": {
      "Total": 520,
      "HP": 103,
      "BREAK": 50,
      "ATK": 130,
      "M.DEF": 70,
      "P.DEF": 70,
      "REGEN": 97
    },
    "pathfinding": "Fly Lv.2",
    "mobility": "Gust: Flaps the wings to create a rectangular wind field that lasts 5s.",
    "forms": [
      "Basic",
      "Prismana"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/10006/basic-form/1000",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "irisalis": {
    "name": "Irisalis",
    "no": "10001",
    "elements": [
      "Grass"
    ],
    "role": "DPS",
    "habitats": [],
    "description": "They absorb the world’s colors as floral raiment, bringing colorful vitality to nature. If petals wither, they can bloom again by returning to the earth’s embrace.",
    "trait": "Bloom Cluster: When casting Whirling Blossom Rain or landing the final hit of a basic attack, all Irisalis clones fire floral beams at the target, each with 15 Might. If an Irisalis clone’s attack hits, this Aniimo gains 1 Dance Power. After accumulating 9 Dance Power, the next skill cast costs 50% less EP. When Fainted, it turns back into a flower and blooms again, restoring vitality. Can trigger once every 180s.",
    "skills": [
      [
        "Whirling Blossom Rain",
        "Magic · Cost 20 · Power 60. Spins and dashes in the chosen direction, firing multiple homing bolts in succession. Also activates all Iris clones to fire floral light beams."
      ],
      [
        "Irisalis Shadow",
        "Magic · Cost 40 · Power 90. After Iris Shot hits a target, summons 1 Iris Clone for 30s. The clone immediately fires a Floral Gleam Beam at the target. Casting the skill again resets the clones."
      ]
    ],
    "innateSkills": [
      [
        "Florae Descent",
        "Magic · Cost 0 · Power 240. Condenses energy into a massive phantom that dives down and slams into the ground, dealing area damage and leaving 1 Irisalis clone that lasts 30s. This clone can coexist with the clone summoned by Irisalis Shadow. Recasting the Ultimate resets the clone."
      ],
      [
        "ATK",
        "Magic · Cost 0 · Power 6. Wields the power of grass to attack targets from a distance."
      ]
    ],
    "attributes": {
      "Total": 540,
      "HP": 90,
      "BREAK": 56,
      "ATK": 130,
      "M.DEF": 78,
      "P.DEF": 78,
      "REGEN": 108
    },
    "pathfinding": "Fly Lv.3",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Prismana"
    ],
    "sourceForm": "Prismana",
    "source": "https://wiki.aniimo.com/item/10001/prismana-form/1000",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "jabster": {
    "name": "Jabster",
    "no": "026",
    "elements": [
      "Dark",
      "Ice"
    ],
    "role": "BREAK",
    "habitats": [
      "Wildwater Gorge"
    ],
    "description": "A master of all kinds of boxing combos, it constantly hones its techniques. With head-bobs and tail-wags as feints to confuse its opponent, it then ricochets its claw-fist forward for a fight-ending blow.",
    "trait": "Knuckle Burst: The first time a skill hits a target, gains 1 Strike Points. After charging, the skill’s first hit grants 2 points. After accumulating 6 Strike Points, enters [Knuckle Burst] for 6s. During [Knuckle Burst], skills can be enhanced without charging, and the first time a skill hits a target, it applies 2 stacks of [Ice Debuff].",
    "skills": [
      [
        "Spring Combo",
        "Physical · Cost 20 · Power 66. Tenses up the pincer arms to charge, then throws a flurry of punches forward; can move while attacking. Deals extra damage equal to 20% Might to targets with more than 5 stacks of [Ice Debuff]. Charging increases the attack range, and the number of attacks by 30%."
      ],
      [
        "Water Spring Fist",
        "Physical · Cost 20 · Power 40. Compresses the arm springs to charge up, and then throws 3 punches. Each hit triggers its trait effect. After charging, increases the caster’s attack range and Might by 30%, and each hit restores 3% of Max HP. The first and second charged attacks knock targets back; if the third charged attack hits, the caster dashes forward."
      ],
      [
        "Lightning Spring Fist",
        "Physical · Cost 20 · Power 62. Compresses the pincer-arm spring to charge up, then throws 3 punches. Each hit triggers its trait effect. After charging, the attack range increases and deals additional equal to 80% Might to shields. The first and second charged attacks knock the target back; after the third charged attack hits, dashes forward."
      ],
      [
        "Spring Fist",
        "Physical · Cost 20 · Power 62. Compresses the pincer-arm spring to charge up, then throws 3 punches. Each hit can trigger the trait effect. Charging increases the attack range and Might by 30%. The 1st and 2nd charged attacks knock the target back; after the 3rd charged attack hits, dashes forward."
      ],
      [
        "Springloaded Hammer Strike",
        "Physical · Cost 20 · Power 40. Swings the pincer arm to charge, then slams the ground to attack enemies in front. On hit, [slows] the target by 30% for 5s. Consumes 5 stacks of [Ice Debuff] on the target to additionally inflict [Freeze] for 3s. Charging increases the attack range and Might by 30%."
      ]
    ],
    "innateSkills": [
      [
        "Icebreaker Shatter Punch",
        "Physical · Cost 0 · Power 160. Tenses the arm springs and launches them forward, dealing heavy damage, inflicting 6 stacks of [Ice Debuff], and gaining 6 [Hit Points]."
      ],
      [
        "ATK",
        "Physical · Cost 0 · Power 6. Wields the power of ice to attack targets at close range."
      ]
    ],
    "attributes": {
      "Total": 542,
      "HP": 99,
      "BREAK": 107,
      "ATK": 88,
      "M.DEF": 70,
      "P.DEF": 92,
      "REGEN": 86
    },
    "pathfinding": "Swim Lv.2",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Basic",
      "Prismana",
      "Rainfall"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/026/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "jaguaraun": {
    "name": "Jaguaraun",
    "no": "10007",
    "elements": [
      "Lightning"
    ],
    "role": "BREAK",
    "habitats": [],
    "description": "Jaguaraun’s neck fur is incredibly thick, brimming with abundant Lightning Element. Like a brewing thundercloud, a dark tide churns beneath it. When it sprints, it tears past with the howl of a thunderstorm.",
    "trait": "Thundercloud Surge: Gains Thunderstorm stacks in combat. Each stack increases Basic Attack Speed by 4%, up to 20 stacks. At max Thunderstorm stacks, enters the [Overcharge] state. While Overcharged, every 0.5s, Basic Attacks consume 3 Energy to trigger an extra thundercloud explosion, dealing Basic Attack Damage equal to 200% Might. The [Overcharge] state lasts 10s.",
    "skills": [
      [
        "Blink Strike",
        "Physical · Cost 10 · Power 15. Blinks forward in a dash, dealing damage to targets along the path. When cast in the [Overcharge] state, inflicts [Lockdown] on hit targets for 15s."
      ],
      [
        "Thunder Rush Claw",
        "Physical · Cost 20 · Power 70. Channels lightning energy into the caster’s foreclaws to deal damage to enemies in a large area ahead; can be cast twice in a row. Hitting a target grants 4 stacks of [Thunderstorm]. While in the [Overcharge] state, this skill is treated as Basic Attack Damage."
      ],
      [
        "Thundercloud Surge",
        "Physical · Cost 20 · Power 35. Jaguaraun unleashes its Thundercloud Energy, dealing damage once to nearby targets and strengthening itself. For 10s, Basic Attacks that hit a target grant 1 stack of [Thunderstorm]."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Physical · Cost 0 · Power 6. (BREAK) Wields the power of lightning to attack targets at close range."
      ],
      [
        "Thunder Rush Call",
        "Physical · Cost 0 · Power 140. Absorbs thundercloud energy, then slams the ground to send surging lightning outward, gaining 10 stacks of [Thunderstorm]. Also gains the [Super Armor] state for 5s."
      ]
    ],
    "attributes": {
      "Total": 540,
      "HP": 110,
      "BREAK": 106,
      "ATK": 90,
      "M.DEF": 72,
      "P.DEF": 77,
      "REGEN": 85
    },
    "pathfinding": "",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/10007/basic-form/1000",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "jeburst": {
    "name": "Jeburst",
    "no": "028",
    "elements": [
      "Water"
    ],
    "role": "BREAK",
    "habitats": [
      "Cloudreach Falls"
    ],
    "description": "The wing membranes sprouting from its forelimbs are airy yet tough. Two well-developed pairs of water storage organs on its wings can jet powerful streams, pushing its body like an arrow to cleave through the water pressure, surge upstream, and vault all the way to the top of the falls.",
    "trait": "Turbo Boost: Using a skill or Ultimate grants the caster 1 stack of [Turbo Boost], causing the next Basic Attack to deal an additional 65% damage and BREAK. Up to 2 stacks can exist at a time. Upon entering combat, Jeburst gains one Ultimate that costs no resources. This refreshes every 120s.",
    "skills": [
      [
        "Aqua Wing Spin",
        "Physical · Cost 10 · Power 15. Spins to slash surrounding targets and reduce their Water resistance by 15% for 20s."
      ],
      [
        "Gale-Wing Spin",
        "Physical · Cost 10 · Power 15. Spins to slash nearby targets. Also reduces the target’s Energy by 5."
      ],
      [
        "Darkwing Spin",
        "Physical · Cost 10 · Power 15. Spins to slash nearby targets, reducing the healing they receive by 70% for 15s."
      ],
      [
        "Waterfall Pool",
        "Physical · Cost 20 · Power 45. Channels water element and slams it into the ground, boosting BREAK Efficiency by 25% for20s."
      ],
      [
        "Rushing Current Strike",
        "Physical · Cost 20 · Power 60. Launches skyward, then slams into the target with full force to deal one instance of damage. This skill can be activated mid-air."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Physical · Cost 0 · Power 6. Wields the power of water to attack targets at close range."
      ],
      [
        "Skyward Torrent",
        "Physical · Cost 0 · Power 30. Enters the [Jet Flight] state for 10s. During this time, basic attacks are enhanced, each dealing damage equal to 30 Might. Exits [Jet Flight] when time runs out or after being hit 15 times."
      ]
    ],
    "attributes": {
      "Total": 542,
      "HP": 104,
      "BREAK": 106,
      "ATK": 88,
      "M.DEF": 80,
      "P.DEF": 80,
      "REGEN": 84
    },
    "pathfinding": "Fly Lv.2; Swim Lv.2",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Basic",
      "Tempest"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/028/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "jeglid": {
    "name": "Jeglid",
    "no": "027",
    "elements": [
      "Water"
    ],
    "role": "BREAK",
    "habitats": [
      "Cloudreach Falls"
    ],
    "description": "As Jeglid bursts from the water’s surface, the flying fins on either side blast out stored water with force, launching it into the air for a glide. Its form is especially agile and strong.",
    "trait": "Turbo Boost: Using a skill or Ultimate grants the caster 1 stack of [Turbo Boost], causing the next Basic Attack to deal an additional 65% damage and BREAK. Up to 2 stacks can exist at a time. Upon entering combat, Jeburst gains one Ultimate that costs no resources. This refreshes every 120s.",
    "skills": [
      [
        "Gale-Wing Spin",
        "Physical · Cost 10 · Power 15. Spins to slash nearby targets. Also reduces the target’s Energy by 5."
      ],
      [
        "Waterfall Pool",
        "Physical · Cost 20 · Power 45. Channels water element and slams it into the ground, boosting BREAK Efficiency by 25% for20s."
      ],
      [
        "Aqua Wing Spin",
        "Physical · Cost 10 · Power 15. Spins to slash surrounding targets and reduce their Water resistance by 15% for 20s."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Physical · Cost 0 · Power 6. Wields the power of water to attack targets at close range."
      ]
    ],
    "attributes": {
      "Total": 455,
      "HP": 80,
      "BREAK": 70,
      "ATK": 80,
      "M.DEF": 77,
      "P.DEF": 77,
      "REGEN": 71
    },
    "pathfinding": "Fly Lv.1; Swim Lv.2",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Basic",
      "Tempest"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/027/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30",
    "sourceCaveat": "The Jeglid page’s Turbo Boost text names Jeburst in its free-Ultimate sentence. That sentence is reproduced as source text; the benefit has not been independently established for Jeglid."
  },
  "lilipole": {
    "name": "Lilipole",
    "no": "016",
    "elements": [
      "Water"
    ],
    "role": "BREAK",
    "habitats": [
      "Rosy Mirelands"
    ],
    "description": "Lively and mischievous, Lilipole loves to swish its long leaf-like tail and play around in the water. Whether it’s one of its own kind or a passing Aniimo, someone’s always getting splashed by its sudden spray.",
    "trait": "Thoughtful Service: The final hit of a Basic Attack marks the target on the farther side with [Sludge]. Hitting the marked side with a skill removes it, dealing damage equal to 35 Might, and heals the caster for 3% Max HP. Sludge Clearing The final hit of a basic attack marks the target on the side farther from the caster with [Bruise]. When a skill hits the [Bruise] side, removes [Bruise], deals damage equal to 35 Might, and applies 6 stacks of [Water Debuff].",
    "skills": [
      [
        "Frogs Love Baths",
        "Physical · Cost 40 · Power 120. Swings forward to deal 3 hits of damage. If the target has at least 10 stacks of [Water Debuff], consumes 3 stacks to increase this skill’s Might by 35%."
      ],
      [
        "Limber-Up Rapid Kicks",
        "Physical · Cost 15 · Power 30. Unleashes consecutive flying kicks forward, and restores 3% of own max HP."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Physical · Cost 0 · Power 6. Wields the power of water to attack targets at close range."
      ]
    ],
    "attributes": {
      "Total": 470,
      "HP": 87,
      "BREAK": 91,
      "ATK": 65,
      "M.DEF": 80,
      "P.DEF": 65,
      "REGEN": 82
    },
    "pathfinding": "Swim Lv.1",
    "mobility": "Water Orb: Launch a Water Ball forward.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/016/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "lunara": {
    "name": "Lunara",
    "no": "99996",
    "elements": [
      "Light"
    ],
    "role": "DPS",
    "habitats": [],
    "description": "Their eyes shimmer with the deep blue light of the moon, and mysterious patterns appear when they wield their power.",
    "trait": "Lunar Power: When not attacking with an advantageous element, final damage increases by 30%.Casting a skill or Ultimate grants 4 stacks of [Silver Moon Mark]. Each basic attack hit consumes 1 stack, deals 100% extra damage, and restores 0.5% HP.",
    "skills": [
      [
        "Moon Impact",
        "Magic · Cost 15 · Power 45. Drops a full moon onto the target, triggering an explosion and dealing damage. If it hits a target with [Fox Mark], deals additional small-area damage around the target equal to 10%."
      ],
      [
        "Moon-Washed",
        "Support · Cost 0 · Power 0. Bathes in moonlight and recovers 20 EP."
      ],
      [
        "Lunar Eclipse",
        "Magic · Cost 20 · Power 60. Pours the power of moonlight onto the target, dealing massive additional BREAK damage based on the Aniimo’s level."
      ],
      [
        "Lumin Bolts",
        "Magic · Cost 20 · Power 55. Fires 3 Light missiles at targets, prioritizing different targets. Applies [Fox Mark] to targets hit, reducing their Light Resistance by 5%. Stacks up to 3 times and lasts 10s."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Magic · Cost 0 · Power 6. Wields the power of light to attack targets from a distance."
      ],
      [
        "Selene’s Judgment",
        "Magic · Cost 0 · Power 167. Unleashes Selene’s Judgment on nearby targets, dealing massive damage, evolves into Fennelun, and increases its Damage Amp by 15% until combat ends. Also gains 4 stacks of Silvermoon Mark."
      ]
    ],
    "attributes": {
      "Total": 514,
      "HP": 100,
      "BREAK": 64,
      "ATK": 116,
      "M.DEF": 72,
      "P.DEF": 72,
      "REGEN": 90
    },
    "pathfinding": "",
    "mobility": "Hustle: Enters the Hustle state to move at high speed by continuously consuming stamina.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/99996/basic-form",
    "checked": "2026-11-30",
    "updated": "2026-11-30",
    "sourceCaveat": "The Innate Skills tab describes a transformation lasting through combat. This is skill wording from the linked form page, not verification of a permanent evolution path or unlock requirement."
  },
  "mesmerowl": {
    "name": "Mesmerowl",
    "no": "004",
    "elements": [
      "Wind"
    ],
    "role": "REGEN",
    "habitats": [
      "Crescent Bay"
    ],
    "description": "Mesmerowl beats its ear-feather wings as it patrols its territory at low altitude. When it unleashes hypnotic waves, its glowing tail tuft swings like a pendulum, leaving its opponent even more dazed.",
    "trait": "Windveil Harvest: Each time an ally deals Wind Crit Damage to a target, they recover 1.5 Energy. Can trigger up to 1 times within 0.5s.",
    "skills": [
      [
        "Wind Bomb Therapy",
        "Magic · Cost 10 · Power 30. Fires a wind bomb from its tail that bounces between the target and itself. When the bomb hits the target, it deals damage; when it bounces back to the caster, it heals the entire team for 5% of the caster’s Max HP. The bomb can bounce up to 5 times."
      ],
      [
        "Mesmerwave Recharge",
        "Magic · Cost 0 · Power 30. The twin eyes release a Bewildering Wave. On hit, increases the whole team’s Energy recovery rate by 16%. When hitting targets affected by [Bewilder] or targets in a Break State, Energy recovery rate is increased to 27% for 20s."
      ],
      [
        "Wind Blade Strikes",
        "Magic · Cost 20 · Power 14. Unleashes wind blades to deal damage to the target. After charging, can fire four additional wind blades. Each hit reduces the target’s Energy recovery rate by 4.8%, stacking up to 5 times and lasting for 10s."
      ]
    ],
    "innateSkills": [
      [
        "Scatterbrained",
        "Magic · Cost 0 · Power 100. Deals AoE damage and applies a 3-second [Confused] effect to hit targets. Restores 22.4 Energy when a target is hit."
      ],
      [
        "ATK",
        "Magic · Cost 0 · Power 6. Wields the power of wind to attack targets from a distance."
      ]
    ],
    "attributes": {
      "Total": 520,
      "HP": 111,
      "BREAK": 50,
      "ATK": 110,
      "M.DEF": 70,
      "P.DEF": 70,
      "REGEN": 109
    },
    "pathfinding": "Fly Lv.2",
    "mobility": "Gust: Flaps the wings to create a rectangular wind field that lasts 5s.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/004/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "nimbi": {
    "name": "Nimbi",
    "no": "017",
    "elements": [
      "Wind"
    ],
    "role": "Support",
    "habitats": [
      "Crescent Bay",
      "Nimbus Fields",
      "The Argent Strait"
    ],
    "description": "Don’t be surprised to see them floating in the clouds in small groups above the grasslands.",
    "trait": "Shrouded in Mist: Gains 1 stack after being off the field for 5s or casting a basic attack. At 4 stacks, enters [Shrouded in Mist] state. Casting a skill consumes this state to enhance the skill’s effects.",
    "skills": [
      [
        "Cloud Orb",
        "Magic · Cost 10 · Power 30. Throws a missile condensed from clouds at the target. If the user is [Shrouded in Mist], the missile creates a larger explosion on hit, dealing damage equal to 180% Might."
      ],
      [
        "Thunder Bolt",
        "Magic · Cost 10 · Power 30. Tosses projectiles formed from thunderclouds to attack the targets. When in the [Shrouded in Mist] state, the projectiles will explode after hitting targets, dealing damage equal to 120% Might and inflicting [Paralysis] on the targets for 5s."
      ],
      [
        "Cloud Shield",
        "Support · Cost 20 · Power 0. Creates a cloud shield to protect itself, absorbing damage up to 15% max HP and reducing stamina consumption by 15% for 20s. While affected by [Shrouded in Mist], the shield absorbs damage up to 18% max HP instead, and stamina consumption is reduced by 18% for 30s."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Magic · Cost 0 · Power 6. Wields the power of wind to attack targets from a distance."
      ]
    ],
    "attributes": {
      "Total": 451,
      "HP": 80,
      "BREAK": 43,
      "ATK": 84,
      "M.DEF": 82,
      "P.DEF": 69,
      "REGEN": 93
    },
    "pathfinding": "Fly Lv.1",
    "mobility": "Puff Up: Puffs up, allowing it to jump higher and perform one dash while airborne.",
    "forms": [
      "Basic",
      "Rainfall",
      "Cloudmist",
      "Plateau"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/017/basic-form",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "pouchwisp": {
    "name": "Pouchwisp",
    "no": "008",
    "elements": [
      "Dark"
    ],
    "role": "REGEN",
    "habitats": [
      "Crescent Bay"
    ],
    "description": "Its body is like a super-springy giant coin pouch, home to a whole swarm of Pennywisps. It may look like it’s generously tossing gold coins everywhere, but it’s really just letting the Pennywisps out to play.",
    "trait": "The More, the Merrier: During battle, each Dark-type Aniimo in the party increases the entire party’s Energy Regeneration Rate by 4%.",
    "skills": [
      [
        "Coin Boost",
        "Support · Cost 0 · Power 0. Applies a [Pennywisp Mark] to the target for 20s. If the target is put in the Break state or defeated during that time, its [Pennywisp Mark] transfers to another nearby target and its duration refreshes, restoring 16 Energy to the applier. Can only trigger once every 15s."
      ],
      [
        "Showhand",
        "Magic · Cost 10 · Power 20. Throws a giant Coinwisp that explodes on hit, dealing AoE damage. The lower the target’s HP, the higher the damage, with bonus damage capped at 100% of Might."
      ],
      [
        "Gold-Siphon Nali",
        "Magic · Cost 20 · Power 33. Pulls in targets within a frontal fan-shaped area, then deals AoE damage and reduces their Movement Speed by 20% for 8s."
      ],
      [
        "High-Roller Toss",
        "Magic · Cost 20 · Power 20. Throws a giant Pennywisp that explodes on hit, dealing AoE damage and applying [Charm] to nearby targets for 3s."
      ]
    ],
    "innateSkills": [
      [
        "Attack",
        "Magic · Cost 0 · Power 6. Wields the power of Dark to attack targets at close range."
      ],
      [
        "Golden Patronage",
        "Support · Cost 0 · Power 100. Throws out a Pennywisp to assist team members for 10s. During this time, applies [Pennywisp Mark] to the last target attacked by the team, and makes [Pennywisp Mark] restore an additional 3.2 Energy to the caster every second."
      ]
    ],
    "attributes": {
      "Total": 520,
      "HP": 101,
      "BREAK": 50,
      "ATK": 110,
      "M.DEF": 70,
      "P.DEF": 80,
      "REGEN": 109
    },
    "pathfinding": "",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/008/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "prawnch": {
    "name": "Prawnch",
    "no": "025",
    "elements": [
      "Ice"
    ],
    "role": "BREAK",
    "habitats": [
      "Wildwater Gorge"
    ],
    "description": "Prawnch trains hard in the rapids, raising its claw-fists high and picking fights with every opponent in sight. It even treats passing creatures as imaginary enemies. The more it gets ignored, the more it itches to throw down.",
    "trait": "Knuckle Burst: The first time a skill hits a target, gains 1 Strike Points. After charging, the skill’s first hit grants 2 points. After accumulating 6 Strike Points, enters [Knuckle Burst] for 6s. During [Knuckle Burst], skills can be enhanced without charging, and the first time a skill hits a target, it applies 2 stacks of [Ice Debuff].",
    "skills": [
      [
        "Spring Fist",
        "Physical · Cost 20 · Power 62. Compresses the pincer-arm spring to charge up, then throws 3 punches. Each hit can trigger the trait effect. Charging increases the attack range and Might by 30%. The 1st and 2nd charged attacks knock the target back; after the 3rd charged attack hits, dashes forward."
      ],
      [
        "Spring Combo",
        "Physical · Cost 20 · Power 66. Tenses up the pincer arms to charge, then throws a flurry of punches forward; can move while attacking. Deals extra damage equal to 20% Might to targets with more than 5 stacks of [Ice Debuff]. Charging increases the attack range, and the number of attacks by 30%."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Physical · Cost 0 · Power 6. Wields the power of ice to attack targets at close range."
      ]
    ],
    "attributes": {
      "Total": 455,
      "HP": 88,
      "BREAK": 81,
      "ATK": 80,
      "M.DEF": 67,
      "P.DEF": 68,
      "REGEN": 71
    },
    "pathfinding": "Swim Lv.1",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/025/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "puffby": {
    "name": "Puffby",
    "no": "020",
    "elements": [
      "Wind"
    ],
    "role": "BREAK",
    "habitats": [
      "Rosy Mirelands",
      "Wildwater Gorge",
      "Cloudreach Falls"
    ],
    "description": "It flits busily through the night, gathering pollen from glowing plants and carefully rolling it into pretty pollen balls to bring back to the hive. When danger strikes, it swings the pollen ball like a weapon to bash its enemies.",
    "trait": "Honeydew Hauling: Hitting a target with a skill generates Honeydew that only the caster can pick up. Picking it up restores 4 Energy. After picking up 4 of them, Break Damage dealt is increased by 70%. However, using skills additionally costs 10 Energy, and hits will no longer generate [Honeydew]. These effects last 8s.",
    "skills": [
      [
        "Bee-Powered Tackle",
        "Physical · Cost 10 · Power 25. Charges at the target."
      ],
      [
        "Pollen Ball Slam",
        "Physical · Cost 30 · Power 95. Swings a Pollen Ball and smashes it into the target, dealing massive damage."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Physical · Cost 0 · Power 6. (BREAK) Wields the power of wind to attack targets at close range."
      ]
    ],
    "attributes": {
      "Total": 459,
      "HP": 112,
      "BREAK": 80,
      "ATK": 76,
      "M.DEF": 66,
      "P.DEF": 65,
      "REGEN": 60
    },
    "pathfinding": "Fly Lv.2",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/020/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "royalby": {
    "name": "Royalby",
    "no": "022",
    "elements": [
      "Wind"
    ],
    "role": "REGEN",
    "habitats": [
      "Wildwater Gorge"
    ],
    "description": "The queen of the swarm and the hive’s highest ruler, she is revered by her kin and lives within the royal nest the workers craft for her, commanding the entire swarm.",
    "trait": "Queen’s Protection: Royalby restores 4 EP when casting a skill. When its own skill damages a target, it restores 2 EP.",
    "skills": [
      [
        "Queen’s Blessing",
        "Support · Cost 20 · Power 0. Restores HP to all allied Wind-type Aniimo. The amount restored equals 9% Max HP of the caster. If [Queen’s Domain] is expanded, it applies to all allies’ Wind-type Aniimo within the domain."
      ],
      [
        "Royal Pressure",
        "Magic · Cost 0 · Power 5. Expands [Queen’s Domain]. When the Wind-type Aniimo switched in uses a skill, it triggers the domain, dealing damage to targets within range. The trigger interval is no less than 0.5s, and the domain lasts 20s."
      ],
      [
        "Puffby Bomb",
        "Magic · Cost 20 · Power 20. Summons a Puffby to move forward. When it reaches the end of the skill path, it drops a Pollen Puff to deal damage and [stun] the target for for 1.5s. Cast the skill again to make it drop the Pollen Puff early."
      ],
      [
        "Puff Lightshot",
        "Magic · Cost 20 · Power 20. Summons a Puffby to move forward. When it reaches the set distance, Puffby drops a Pollen Puff, dealing damage. In addition, within 20s, the target loses 10 Energy upon Aniimo switch. Cast the skill again to drop the Pollen Puff early."
      ]
    ],
    "innateSkills": [
      [
        "All Shall Bow to the Crown",
        "Magic · Cost 0 · Power 100. Restores 8 Energy per second and Twines up to 5 targets within 4 meters, reducing their Movement Speed by 35% and draining 8 Energy per second. If a target is still within range after 3 seconds, it takes Damage and is inflicted with [Stun]3 seconds."
      ],
      [
        "ATK",
        "Physical · Cost 0 · Power 6. Wields the power of wind to attack targets from a distance."
      ]
    ],
    "attributes": {
      "Total": 524,
      "HP": 104,
      "BREAK": 53,
      "ATK": 106,
      "M.DEF": 73,
      "P.DEF": 73,
      "REGEN": 115
    },
    "pathfinding": "Fly Lv.2",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/022/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "salabask": {
    "name": "Salabask",
    "no": "018",
    "elements": [
      "Grass",
      "Water"
    ],
    "role": "Support",
    "habitats": [
      "Rosy Mirelands"
    ],
    "description": "Salabask’s head looks like a piece of driftwood covered in moss. It loves soaking in the water with only its head above the surface, basking in the sun. Sometimes other Aniimo mistake it for a floating plank to cross the river, and one careless step can knock it out cold.",
    "trait": "Withered Wood Rot: Skill and Ultimate damage dealt to a target reduces its Grass Resistance by 17% for 10s.",
    "skills": [
      [
        "Spring Renewal",
        "Support · Cost 20 · Power 67. Creates a Withered Wood zone underfoot, granting allied deployed Aniimo 16% Damage Reduction. Also, heals the deployed Grass-type Aniimo for 1% of the caster’s Max HP each second for 20s."
      ],
      [
        "Gatorjaw Bite",
        "Physical · Cost 0 · Power 30. Pulls the target in front, then sprays forward, applying [Withered Wood Attachment] to 1 hit target for 15s. When a target with [Withered Wood Attachment] takes 5 instances of Grass-type Damage, triggers an AoE blast at the target’s location equal to 30 Might."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Physical · Cost 0 · Power 6. Wields the power of grass to attack targets at close range."
      ]
    ],
    "attributes": {
      "Total": 447,
      "HP": 95,
      "BREAK": 50,
      "ATK": 88,
      "M.DEF": 72,
      "P.DEF": 80,
      "REGEN": 62
    },
    "pathfinding": "Swim Lv.1",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/018/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "saws": {
    "name": "Saws",
    "no": "023",
    "elements": [
      "Water"
    ],
    "role": "DPS",
    "habitats": [
      "Wildwater Gorge",
      "Cloudreach Falls"
    ],
    "description": "The wave-splitting Saws is crazy about chasing creatures through the water. When it dashes, its serrated dorsal fin can quickly slice through anything in the raging current that gets in its way.",
    "trait": "Surging Wave: When a skill deals damage, it additionally inflicts 2 stacks of [Water Debuff]. After moving a total of 40m, enters [Frenzied Assault], gaining a 25% Water Elemental Boost for 10s.",
    "skills": [
      [
        "Wavebreaker Shark Rush",
        "Physical · Cost 20 · Power 70. Leaps and splashes toward the target. When entering or refreshing [Frenzied Assault], this skill becomes a dash that pierces through the target, dealing bonus damage equal to 40% Might. If the target has at least 5 stacks of [Water Debuff], consumes 5 stacks and additionally adds 5 m to the distance moved."
      ],
      [
        "High-Speed Cut",
        "Physical · Cost 20 · Power 60. Spins rapidly, slashing all nearby targets. Reduces the distance required to enter [Frenzied Assault] by 50% for 15s."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Physical · Cost 0 · Power 6. Wields the power of water to attack targets at close range."
      ]
    ],
    "attributes": {
      "Total": 436,
      "HP": 82,
      "BREAK": 40,
      "ATK": 99,
      "M.DEF": 75,
      "P.DEF": 70,
      "REGEN": 70
    },
    "pathfinding": "Swim Lv.3",
    "mobility": "Ride the Waves: Enter Ride the Waves status.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/023/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "scrubbit": {
    "name": "Scrubbit",
    "no": "017",
    "elements": [
      "Water"
    ],
    "role": "BREAK",
    "habitats": [
      "Rosy Mirelands"
    ],
    "description": "Though it’s round and chubby, Scrubbit is surprisingly nimble. That shed long tail-leaf in its hands is both a scrub towel for washing its body and a sharp tool for whipping opponents.",
    "trait": "Thoughtful Service: The final hit of a Basic Attack marks the target on the farther side with [Sludge]. Hitting the marked side with a skill removes it, dealing damage equal to 35 Might, and heals the caster for 3% Max HP. Sludge Clearing The final hit of a basic attack marks the target on the side farther from the caster with [Bruise]. When a skill hits the [Bruise] side, removes [Bruise], deals damage equal to 35 Might, and applies 6 stacks of [Water Debuff].",
    "skills": [
      [
        "Frogs Love Baths",
        "Physical · Cost 40 · Power 120. Swings forward to deal 3 hits of damage. If the target has at least 10 stacks of [Water Debuff], consumes 3 stacks to increase this skill’s Might by 35%."
      ],
      [
        "Back-Pounding Leaf Strike",
        "Physical · Cost 10 · Power 30. Dashes forward and launches upward."
      ],
      [
        "Limber-Up Rapid Kicks",
        "Physical · Cost 15 · Power 30. Unleashes consecutive flying kicks forward, and restores 3% of own max HP."
      ],
      [
        "Rain-Pond Leaf Strike",
        "Physical · Cost 10 · Power 20. Dashes forward and launches upward, reducing the target’s healing received by 70% for 20s."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Physical · Cost 0 · Power 6. Wields the power of water to attack targets at close range."
      ],
      [
        "Bath Shockwave",
        "Physical · Cost 0 · Power 152. Sends rippling waves forward to deal damage, and gains a Shield equal to 15% of own max HP for 20s."
      ]
    ],
    "attributes": {
      "Total": 542,
      "HP": 112,
      "BREAK": 107,
      "ATK": 88,
      "M.DEF": 80,
      "P.DEF": 70,
      "REGEN": 85
    },
    "pathfinding": "Fly Lv.1; Swim Lv.2",
    "mobility": "Water Orb: Launch a Water Ball forward.",
    "forms": [
      "Basic",
      "Rainfall"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/017/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "sparkelf": {
    "name": "Sparkelf",
    "no": "11001",
    "elements": [
      "Fire"
    ],
    "role": "Support",
    "habitats": [],
    "description": "Sparkelves from the SylphIsle can draw energy from interactions with humans and Aniimo. The livelier and more joyful the gathering, the more energized they become.",
    "trait": "Reliable Fire Companion: When in a party, increases party 15% Fire Elemental Boost. When Energy is above 40, the effect increases to 20%.",
    "skills": [
      [
        "Inspiration",
        "Support · Cost 0 · Power 0. Ignites flames to inspire the whole team, increasing team Fire Damage by 15% for 12s."
      ],
      [
        "Treat Feed",
        "Support · Cost 30 · Power 0. Pulls out food to heal the team for 8% of the Sparkelf’s HP. If the unit’s HP is below 50%/25%, instead heals them for 12%/16% of the Sparkelf’s HP."
      ],
      [
        "Leaping Sparks",
        "Magic · Cost 20 · Power 55. Hurls an empowered fireball that explodes on impact, dealing area damage and causing affected targets to take 100% increased damage while shielded for 20s."
      ],
      [
        "Spark Energy",
        "Magic · Cost 20 · Power 50. Hurls an empowered fireball that explodes on impact, dealing area damage and inflicting 2 stacks of [Fire Debuff]."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Magic · Cost 0 · Power 6. Wields the power of fire to attack targets from a distance."
      ],
      [
        "Keep the Fire Bolt Going!",
        "Magic · Cost 0 · Power 90. Passion Heats Up, dealing AoE Damage and increasing nearby allied units' Fire Elemental Boost by 25% for 30 seconds"
      ]
    ],
    "attributes": {
      "Total": 517,
      "HP": 107,
      "BREAK": 50,
      "ATK": 113,
      "M.DEF": 88,
      "P.DEF": 60,
      "REGEN": 99
    },
    "pathfinding": "",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Basic",
      "Prismana"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/11001/basic-form",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "squarrel": {
    "name": "Squarrel",
    "no": "047",
    "elements": [
      "Fire"
    ],
    "role": "BREAK",
    "habitats": [
      "Blitzwood"
    ],
    "description": "Squarrel has a large, fist-shaped tail. When its greasy tail fur is rubbed even slightly, it can burst into flames. Anyone who eyes its stockpiled pinecones will get a taste of its scorching fire fists.",
    "trait": "Raging Fire: After using a skill, the next basic attack used within 10s will directly release the final hit of the basic attack, and its Might is increased from 4 to 25.",
    "skills": [
      [
        "Heavy Tail Strike",
        "Physical · Cost 20 · Power 40. Throws a punch forward. If the target hit has a [Pinecone] Mark, consumes the Mark to deal 50% more damage, launch the target, and stuns it for [Stun]2.5s."
      ],
      [
        "Pinecone Bomb",
        "Physical · Cost 15 · Power 38. Throws a flaming pinecone that bursts on impact, scattering an additional 3 pinecone fragments in all directions. Targets hit are marked with [Pinecone]."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Physical · Cost 0 · Power 6. (BREAK) Wields the power of fire to attack targets at close range."
      ]
    ],
    "attributes": {
      "Total": 455,
      "HP": 53,
      "BREAK": 94,
      "ATK": 80,
      "M.DEF": 72,
      "P.DEF": 79,
      "REGEN": 77
    },
    "pathfinding": "Climb Lv.1",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/047/basic-form",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "sugarfish": {
    "name": "Sugarfish",
    "no": "013",
    "elements": [
      "Ice"
    ],
    "role": "REGEN",
    "habitats": [
      "Rosy Mirelands"
    ],
    "description": "Sugarfish likes to stay in the shade, but once it’s out in the sun, it secretes slime to protect its fragile skin, making it look like it’s melting.",
    "trait": "Sugary Sharing: When an Aniimo in the party applies [Ice Debuff], scatters 1 [Sweet Blob] around it. Picking it up restores 5.6 Energy. Can only trigger once every 8s.",
    "skills": [
      [
        "Sugary Gravity",
        "Magic · Cost 20 · Power 52. Fires a sugar cone to create a slowing zone of Sweet Blob, reducing Movement Speed by 50% for targets within range and blocking jumping for 2s. When the effect ends, pulls targets to the center and deals AoE damage."
      ],
      [
        "Sugar-Rush Tackle",
        "Magic · Cost 0 · Power 30. Charges forward with gusto, applying 5 stacks of [Ice Debuff] to the target. Then tosses 2 [Sweet Blob] around. Picking it up restores 5.6 Energy."
      ]
    ],
    "innateSkills": [
      [
        "ATK",
        "Physical · Cost 0 · Power 6. Wields the power of ice to attack targets at close range."
      ]
    ],
    "attributes": {
      "Total": 439,
      "HP": 80,
      "BREAK": 43,
      "ATK": 96,
      "M.DEF": 57,
      "P.DEF": 60,
      "REGEN": 103
    },
    "pathfinding": "",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/013/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "sugarslime": {
    "name": "Sugarslime",
    "no": "014",
    "elements": [
      "Ice"
    ],
    "role": "REGEN",
    "habitats": [
      "Rosy Mirelands"
    ],
    "description": "Sugarslime is naturally warm and outgoing. It loves to scoop up slime in the shell it carries and share it with other Aniimo, but its odd looks often scare them off. Luckily, it’s so forgetful that the gloom fades fast.",
    "trait": "Sugary Sharing: When an Aniimo in the party applies [Ice Debuff], scatters 1 [Sweet Blob] around it. Picking it up restores 5.6 Energy. Can only trigger once every 8s.",
    "skills": [
      [
        "Enthusiastic Feeding",
        "Magic · Cost 0 · Power 48. Rapidly throws Sweet Blobs at the target with wild enthusiasm. Tap the skill button again to end early."
      ],
      [
        "Sugar-Rush Tackle",
        "Magic · Cost 0 · Power 30. Charges forward with gusto, applying 5 stacks of [Ice Debuff] to the target. Then tosses 2 [Sweet Blob] around. Picking it up restores 5.6 Energy."
      ],
      [
        "Sugary Gravity",
        "Magic · Cost 20 · Power 52. Fires a sugar cone to create a slowing zone of Sweet Blob, reducing Movement Speed by 50% for targets within range and blocking jumping for 2s. When the effect ends, pulls targets to the center and deals AoE damage."
      ]
    ],
    "innateSkills": [
      [
        "Attack",
        "Magic · Cost 0 · Power 6. Wields the power of Ice to attack targets from a distance."
      ],
      [
        "Sugary Downpour",
        "Magic · Cost 0 · Power 100. Overflows with sweetness and tumbles down, dealing AoE damage, leaving behind a slowing field, reducing movement speed of targets within range by 50%, and scattering 4 [Sweet Blob] around itself."
      ]
    ],
    "attributes": {
      "Total": 521,
      "HP": 90,
      "BREAK": 56,
      "ATK": 109,
      "M.DEF": 81,
      "P.DEF": 70,
      "REGEN": 115
    },
    "pathfinding": "",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Basic"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/014/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "sugartini": {
    "name": "Sugartini",
    "no": "015",
    "elements": [
      "Ice"
    ],
    "role": "Support",
    "habitats": [
      "Rosy Mirelands"
    ],
    "description": "Sugartini is all about appearances. To avoid messing up its carefully styled look, it keeps up a graceful demeanor at all times. But if you point out that its “bangs” are actually its nose, it instantly flies into a rage.",
    "trait": "Sugar Overload: When Sugartini deals Skill Damage or Ultimate Damage, immediately increases Ice allies’ Skill Damage by 32% for 6s.",
    "skills": [
      [
        "Sugarfish Wave",
        "Magic · Cost 0 · Power 25. Applies an inheritable [Sugarfish Wave] to the caster for 30s. With [Sugarfish Wave], casting skills will summon a small Sugarfish to rush the target, dealing damage and applying 2 stacks of [Ice Debuff]. This can trigger once every 2s, up to 6 fish."
      ],
      [
        "Bouncy Pudding",
        "Magic · Cost 20 · Power 30. Tosses out a Bouncy Pudding. After it lands, it bounces once; if it hits a target or reaches max range, it explodes and deals damage. The target at the center of the blast will be tightly wrapped by the pudding and enters [Stun] for 3s."
      ],
      [
        "Soft Pudding",
        "Magic · Cost 20 · Power 20. Tosses a pudding to a designated location. It explodes on landing to deal AoE damage. The target at the center of the blast radius deals 50% less Physical Damage for 8s."
      ],
      [
        "Cream Heal",
        "Support · Cost 20 · Power 0. Sends out a sweet, creamy wave to heal the party. Restores HP equal to 8% of Sugartini’s max HP."
      ]
    ],
    "innateSkills": [
      [
        "Attack",
        "Magic · Cost 0 · Power 6. Wields the power of Ice to attack targets from a distance."
      ],
      [
        "Pudding Storm",
        "Magic · Cost 0 · Power 100. Generously unleashes a pudding downpour, dealing area damage and increasing all team members' Ice Elemental Boost by 20% for 20s."
      ]
    ],
    "attributes": {
      "Total": 515,
      "HP": 115,
      "BREAK": 50,
      "ATK": 115,
      "M.DEF": 79,
      "P.DEF": 71,
      "REGEN": 85
    },
    "pathfinding": "",
    "mobility": "No mobility action listed on the reviewed page.",
    "forms": [
      "Basic",
      "Prismana"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/015/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "turbo": {
    "name": "Turbo",
    "no": "018",
    "elements": [
      "Wind"
    ],
    "role": "Support",
    "habitats": [
      "Nimbus Fields"
    ],
    "description": "They like to sleep hidden in the clouds, because with the presence of wind pressure and static electricity, the fluffy wool easily attracts things carried by the winds.",
    "trait": "Shrouded in Mist: Gains 1 stack after being off the field for 5s or casting a basic attack. At 4 stacks, enters [Shrouded in Mist] state. Casting a skill consumes this state to enhance the skill’s effects.",
    "skills": [
      [
        "Nimbi Burst",
        "Magic · Cost 10 · Power 30. Inhales to trigger an explosion that deals AoE damage. Increases the entire team’s damage and BREAK efficiency by 15% for 20s. If the user is [Shrouded in Mist], the damage and BREAK efficiency boost also applies to all nearby allies, with the boost increased to 30%."
      ],
      [
        "Nebula Burst",
        "Magic · Cost 10 · Power 30. Inhales, then slams the ground, triggering an explosion that deals AoE damage in a circular area around itself. Increases party members’ Dark damage by 15% for 20s. If the user is [Shrouded in Mist], the Dark damage boost also applies to all nearby allies, with the boost increased to 30%."
      ],
      [
        "Cloud Orb",
        "Magic · Cost 10 · Power 30. Throws a missile condensed from clouds at the target. If the user is [Shrouded in Mist], the missile creates a larger explosion on hit, dealing damage equal to 180% Might."
      ],
      [
        "Thunder Bolt",
        "Magic · Cost 10 · Power 30. Tosses projectiles formed from thunderclouds to attack the targets. When in the [Shrouded in Mist] state, the projectiles will explode after hitting targets, dealing damage equal to 120% Might and inflicting [Paralysis] on the targets for 5s."
      ],
      [
        "Cloud Shield",
        "Support · Cost 20 · Power 0. Creates a cloud shield to protect itself, absorbing damage up to 15% max HP and reducing stamina consumption by 15% for 20s. While affected by [Shrouded in Mist], the shield absorbs damage up to 18% max HP instead, and stamina consumption is reduced by 18% for 30s."
      ]
    ],
    "innateSkills": [
      [
        "Collectible Drop",
        "Support · Cost 0 · Power 0. Turbo sneezes, shaking 7 collectibles out of its wool. Picking up a collectible restores 6% HP."
      ],
      [
        "ATK",
        "Magic · Cost 0 · Power 6. Wields the power of wind to attack targets from a distance."
      ]
    ],
    "attributes": {
      "Total": 518,
      "HP": 95,
      "BREAK": 50,
      "ATK": 110,
      "M.DEF": 96,
      "P.DEF": 80,
      "REGEN": 87
    },
    "pathfinding": "Fly Lv.1",
    "mobility": "Cloud Float: Float freely among the clouds.",
    "forms": [
      "Basic",
      "Rainfall",
      "Cloudmist",
      "Prismana",
      "Plateau"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/018/basic-form",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  },
  "whirlbite": {
    "name": "Whirlbite",
    "no": "024",
    "elements": [
      "Water"
    ],
    "role": "DPS",
    "habitats": [
      "Wildwater Gorge",
      "Cloudreach Falls"
    ],
    "description": "A ferocious hunter that treats its extendable lower jaw as a weapon, it cruises between the shadows of the waves. The moment its grim dorsal fin breaks the surface, its prey has nowhere left to run.",
    "trait": "Surging Wave: When a skill deals damage, it additionally inflicts 2 stacks of [Water Debuff]. After moving a total of 40m, enters [Frenzied Assault], gaining a 25% Water Elemental Boost for 10s.",
    "skills": [
      [
        "High-Speed Cut",
        "Physical · Cost 20 · Power 60. Spins rapidly, slashing all nearby targets. Reduces the distance required to enter [Frenzied Assault] by 50% for 15s."
      ],
      [
        "Wavebreaker Shark Rush",
        "Physical · Cost 20 · Power 70. Leaps and splashes toward the target. When entering or refreshing [Frenzied Assault], this skill becomes a dash that pierces through the target, dealing bonus damage equal to 40% Might. If the target has at least 5 stacks of [Water Debuff], consumes 5 stacks and additionally adds 5 m to the distance moved."
      ],
      [
        "Serrated Bite",
        "Physical · Cost 20 · Power 50. Unleashes a powerful ripping attack. For 10s, each time a hit target moves 5 m, they take additional damage equal to 12.5 Might."
      ],
      [
        "Bone-Splitting Bite",
        "Physical · Cost 20 · Power 50. Unleashes a powerful ripping attack. For 10s, each time a hit target launches a basic attack or casts a skill, they take additional damage equal to 12.5 Might."
      ]
    ],
    "innateSkills": [
      [
        "Hunter’s Feast",
        "Physical · Cost 0 · Power 167. Extends the spiral teeth and lunges forward to chomp the target, dealing massive area damage, and immediately enters [Frenzied Assault]."
      ],
      [
        "ATK",
        "Physical · Cost 0 · Power 6. Wields the power of water to attack targets at close range."
      ]
    ],
    "attributes": {
      "Total": 508,
      "HP": 90,
      "BREAK": 50,
      "ATK": 122,
      "M.DEF": 90,
      "P.DEF": 70,
      "REGEN": 86
    },
    "pathfinding": "Swim Lv.3",
    "mobility": "Ride the Waves: Enter Ride the Waves status.",
    "forms": [
      "Basic",
      "Prismana"
    ],
    "sourceForm": "Basic",
    "source": "https://wiki.aniimo.com/item/024/basic-form/300301",
    "checked": "2026-11-30",
    "updated": "2026-11-30"
  }
};
