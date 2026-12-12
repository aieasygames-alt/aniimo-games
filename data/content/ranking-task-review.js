// Source-based decision aids. Bodies are deferred by topicContentPlugin.
const decisions = {
  "aniimo-cross-save": {
    "title": "Missing progress decision tree: stop at the first mismatch",
    "headers": [
      "What you see",
      "Check in this order",
      "Next step"
    ],
    "rows": [
      [
        "PC/mobile login opens an empty character list",
        "Existing Aniimo Pass identity → existing server → character",
        "Return to the original account/server before creating a replacement character."
      ],
      [
        "First PS5/Xbox login offers a link popup",
        "Existing Pass email → eligible console account → server match",
        "Use the first-login linking flow if you intend to retain an existing Pass. The FAQ gives no later universal merge path."
      ],
      [
        "PS5 reaches a different server",
        "PSN registered region → official region/server table",
        "A linked email does not move progress across servers. Resolve the region question before continuing."
      ],
      [
        "Console popup was skipped",
        "Confirm whether a new Pass was registered",
        "Contact official support with platform and first-login choice. Do not apply the Steam beta Email Link exception to consoles."
      ],
      [
        "Character is present but purchased pack is missing",
        "Purchase platform → first claim on that console → mailbox",
        "Claim on the purchasing console before expecting the claimed items on another platform in the same server."
      ]
    ],
    "note": "Official FAQ published September 14, re-read December 1. This diagnoses mismatches; it does not promise account merging, unlinking or restoration."
  },
  "aniimo-system-requirements": {
    "title": "Which requirement should you resolve before downloading?",
    "headers": [
      "Your situation",
      "Compare first",
      "What this establishes"
    ],
    "rows": [
      [
        "PC has 8GB RAM but a different GPU",
        "GTX 970 / RX 5600 minimum plus CPU and 64-bit Windows 10",
        "RAM alone does not establish support. No equivalent-GPU or laptop performance benchmark is supplied here."
      ],
      [
        "Android has enough RAM but will not install",
        "Chipset, Android 10, Vulkan 1.1, then the official store on that device",
        "Minimum chipset examples are Snapdragon 855 / Dimensity 1000; store/device availability remains a separate check."
      ],
      [
        "iPhone 11 has little free space",
        "iOS 16, 4GB RAM and listed 18GB mobile storage",
        "It matches the named minimum device; unpacking/update space and current store eligibility still need checking."
      ],
      [
        "PS5 installation will not use external storage",
        "Official FAQ: PS5 client installs on the internal SSD",
        "The current configuration chart lists 30–35GB console storage; follow the current installer if its requirement differs."
      ],
      [
        "Supported device stutters in one scene",
        "Client build, device, settings and reproducible scene",
        "Check dated issue records. The requirements chart provides no 60fps guarantee or tested best settings."
      ]
    ],
    "note": "Official configuration image observed December 1; PS5 installation rule from the September 14 account/support FAQ. Storage figures are listed requirements rather than measured maximum footprints."
  },
  "aniimo-controller-support": {
    "title": "Controller compatibility by platform and connection",
    "headers": [
      "Platform / controller",
      "Officially listed",
      "Limit or next check"
    ],
    "rows": [
      [
        "PC · PlayStation / Xbox families",
        "PS4, PS5, DualSense Edge; Xbox, Elite, Xbox 360",
        "Chart names families, not every adapter or wired/wireless combination."
      ],
      [
        "PC · Nintendo / other listed models",
        "Switch Pro, Switch 2 Pro, 8BitDo Pro 2, Betop Asura, Machenike G5 Pro",
        "PC support is not evidence of a Nintendo Switch game release or mobile support."
      ],
      [
        "Mobile · PS5 / Xbox",
        "Bluetooth connection",
        "Check exact controller model, phone OS and connection; do not infer all USB combinations."
      ],
      [
        "Mobile · telescopic models",
        "EasySMX M20; GameSir G8+ Apple MFi-certified controller; GameSir X4 Aileron (Android only)",
        "Android telescopic controllers are not supported on iOS. Match the model and OS rather than the brand alone."
      ],
      [
        "Mobile · Switch / Joy-Con / vibration",
        "Switch and Joy-Con controllers unsupported; vibration unsupported",
        "Lack of mobile vibration is a published limitation, not by itself a defective controller."
      ],
      [
        "Steam PC · wrong prompts or native input",
        "Separate Steam Input troubleshooting path",
        "Try the official guidance already cited below: disable Steam Input for Aniimo, restart and retest. This does not fix a mobile pairing problem."
      ]
    ],
    "note": "Configuration chart re-read visually December 1. No physical controller/phone combinations were independently tested. The Steam workaround remains a separately reviewed historical instruction."
  },
  "aniimo-season-2": {
    "title": "Season 2 reservation deadlines converted to UTC",
    "headers": [
      "Milestone",
      "Official UTC+8 time",
      "Same instant in UTC"
    ],
    "rows": [
      [
        "Reservation closes",
        "December 10, 2026 · 14:00",
        "December 10 · 06:00 UTC"
      ],
      [
        "Reward distribution opens",
        "December 10, 2026 · 19:00",
        "December 10 · 11:00 UTC"
      ],
      [
        "Distribution closes",
        "January 21, 2027 · 14:00",
        "January 21 · 06:00 UTC"
      ],
      [
        "Delivered reward mail expires",
        "7 days after delivery",
        "Check each mail’s own expiry; it is not extended to January 21 automatically"
      ]
    ],
    "note": "These conversions apply to the reservation campaign, not a confirmed universal season unlock or maintenance-end hour. Announcement published November 27; campaign rules re-read December 1."
  },
  "aniimo-egg-heist-guide": {
    "title": "Run checklist: prepare → objective → settlement",
    "headers": [
      "Stage",
      "Team Mode",
      "Fair PvP test described October 27"
    ],
    "rows": [
      [
        "Before queueing",
        "Choose difficulty; read its entry/extraction screen; check inventory space",
        "Check current availability and the test’s level/rank gate. Do not pack carried equipment or items."
      ],
      [
        "Before committing resources",
        "Confirm the reward you want is from that difficulty and source",
        "Plan holder/protection roles around the Giga-Egg, not a gear advantage; deployed stats are balanced."
      ],
      [
        "During the run",
        "For the dated collectible bonus, target chests / Umbral Aniimo",
        "Maintain or retake Twine ownership; the holder at 100% activation or match end wins."
      ],
      [
        "At settlement",
        "Read the result and check Inventory Warehouse for gameplay eggs",
        "Winner’s Giga-Egg and qualifying activation chest have separate conditions. Record the exact awarded item."
      ],
      [
        "If something seems missing",
        "Record difficulty, item, settlement result, server and timestamp",
        "Do not assume that early possession guaranteed a win or that a Prismana Egg was guaranteed."
      ]
    ],
    "note": "Source-based preparation, not a tested extraction route. Current Team Mode bonus ends December 9 at 23:59 in each server zone; Season 2’s preview of new maps does not publish replacement rules."
  },
  "egg-heist-rules": {
    "title": "Fair PvP win condition: test the endpoint",
    "headers": [
      "Situation",
      "What the published rule says",
      "Planning consequence"
    ],
    "rows": [
      [
        "Your team held the egg earlier but another team owns Twine at match end",
        "The current Twine team wins at match end",
        "Early possession or accumulated time alone does not guarantee victory."
      ],
      [
        "Activation reaches 100% while your team is in Twine",
        "The current Twine team wins at 100%",
        "Watch activation and current ownership together."
      ],
      [
        "Team earned some activation but did not win",
        "A qualifying activation value can award a chest",
        "The notice does not supply the qualifying numeric threshold. Do not invent a participation guarantee."
      ],
      [
        "You want to bring a farmed loadout",
        "No carried equipment/items; deployed Aniimo stats balanced",
        "Gear preparation for Team Mode should not be copied into this fair PvP test."
      ],
      [
        "You see daily 18:00–24:00 in an old guide",
        "October 27 test hours lack a timezone on that line",
        "Use the current mode screen for scheduling; the Team Mode event’s server zones do not fill that gap."
      ]
    ],
    "note": "Rules published October 27 and re-read December 1. Three teams are specified; this does not independently establish every queue’s current party size or Season 2 matchmaking rules."
  },
  "egg-heist-rewards": {
    "title": "Team Mode collectible bonus: server clocks are different",
    "headers": [
      "Server",
      "Bonus ends on server clock",
      "Same instant in UTC"
    ],
    "rows": [
      [
        "APAC · UTC+8",
        "December 9, 2026 · 23:59",
        "December 9 · 15:59 UTC"
      ],
      [
        "Europe · UTC+0",
        "December 9, 2026 · 23:59",
        "December 9 · 23:59 UTC"
      ],
      [
        "Americas · UTC−4",
        "December 9, 2026 · 23:59",
        "December 10 · 03:59 UTC"
      ]
    ],
    "note": "November 26 notice, published November 23 and re-read December 1. The +100% modifier applies to common/prized collectible drop rates from Team Mode chests and Umbral Aniimo at all difficulties. It is not a guaranteed drop or an egg-rate modifier."
  },
  "aniimo-shiny": {
    "title": "Sparkling troubleshooting: why did the action not do what you expected?",
    "headers": [
      "Expectation",
      "Published boundary",
      "Check before spending again"
    ],
    "rows": [
      [
        "A hue unlocked on one individual appears on all my Aniimo",
        "Hue unlock applies to the same individual",
        "Inspect Hue Swap on the intended individual, not only another member of its species."
      ],
      [
        "A repeat roll must mean pity is closer",
        "Duplicate hue returns Sparkling Sigil ×2",
        "The three-month Reroll Record is a history window; no pity threshold or roll odds are published in this notice."
      ],
      [
        "Legendary Aniipod should improve potential",
        "Its appearance feature leaves Acquired Potential unchanged",
        "It also cannot be used on Irisalis, Helion or Lunara. Check the target before consuming."
      ],
      [
        "A different color should complete a Prismana photo task",
        "Historical tasks required the designated Prismana form and Sparkling Type",
        "Those October notice phases ended November 30 at 03:59 in each server zone. Check the active event, form and already-recorded type; do not spend for an expired task."
      ]
    ],
    "note": "October 27 appearance/event rules re-read December 1. Sparkling, hue and Prismana answer different questions; neither encounter odds nor a current photo phase is inferred."
  },
  "aniimo-known-issues": {
    "title": "Build a useful bug report after one controlled retest",
    "headers": [
      "Symptom",
      "Record the reproduction",
      "Where to check next"
    ],
    "rows": [
      [
        "RV black screen on PS5/Xbox",
        "Updated build → Home → open RV → duration/result",
        "November 26 claims a fix for prolonged RV black screens; other black screens may have a different cause."
      ],
      [
        "Android restarts during background download",
        "Device / OS → download state → put client in background → result",
        "Compare the November 26 background-download fix; distinguish it from a gameplay crash."
      ],
      [
        "Coraliz Energy does not return",
        "Form → Coral Spike Growth mark → Earth-damage instances → mark removal",
        "Check the specific November 26 recovery fix and the Energy trigger in the Coraliz guide."
      ],
      [
        "Creature disappeared from a battle party",
        "Creature/form → team and mode → preceding swap/action → collection presence",
        "Party slot vs collection loss are separate symptoms; no confirmed cause or fix is established for every report."
      ],
      [
        "Character missing after login",
        "Login method → original server → character list",
        "Use account/cross-save checks before treating it as deleted progress."
      ]
    ],
    "note": "Practical reporting workflow, not instructions to force repeated failures. November 26 notice re-read December 1; earlier registry dates remain unchanged and no device fix was independently retested."
  }
};
export function applyRankingTaskReview(topic) {
  if (!decisions[topic.slug]) return;
  topic.decision = decisions[topic.slug];
  topic.updated = "2026-12-01";
  if (topic.slug === "aniimo-system-requirements") {
    topic.links.push(["PS5 internal SSD installation rule", "https://aniimo.com/newslist/detail/100089", "Official September 14 FAQ; re-read December 1."]);
  }
  if (topic.slug === "aniimo-known-issues") {
    topic.links.push(["Coraliz Energy trigger checklist", "/aniimo/coraliz/"]);
  }
  if (topic.slug === "aniimo-season-2") {
    topic.playerWorkflow = true;
    topic.checked = "2026-12-01";
    topic.intro = "Season 2: Echoes of the Singing Sea is announced for December 10, 2026. The reservation campaign closes at 14:00 UTC+8 that day. Reserve for your chosen character, then check the mailbox after distribution opens; the campaign times do not establish a universal server unlock hour.";
    topic.faq[0] = ["Is Season 2 playable before December 10?", "The November 27 announcement schedules December 10. Promotional present tense on the reservation page is not sufficient to confirm early availability; check the release notice and live client."];
    topic.points.push(["Prepare without guessing the new season rules", "Before the reservation deadline, confirm the account, server and chosen character. After the update, check the current release notice, client build and mailbox expiry. The preview names new regions and Egg Heist maps, but does not establish exact entry gates, resets, carry-over rules or item-farming priorities. Keep materials until a published requirement or the live client justifies spending them."]);
    topic.links.push(["Returning player checklist", "/beginner-guide/"], ["Current Egg Heist reward bonus", "/mechanics/egg-heist-rewards/"]);
    topic.sourceType = "November 27 season announcement and official reservation campaign rules; re-read December 1";
  }
}
