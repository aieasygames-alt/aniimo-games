import { rejectedCreatureImages } from "./image-identity-review.js";
import { rosterExpansion } from "./roster-expansion.js";
import { reviewedRecords } from "./reviewed-records.js";

// Official basic-form pages observed 2026-11-27. Numbers belong to these
// Wiki records, not a universal cross-region ID or the promotional carousel.
export const reviewedAniimo = {
  ...reviewedRecords,
  ...rosterExpansion,
  celestis: {
    no: "005", elements: ["Dark"], role: "DPS",
    habitats: ["Nimbus Fields", "The Argent Strait", "Echoback Landing", "Forest of Falling Stars"],
    description: "Celestis loves food and hoards it. The stars on its head are sometimes mistaken for comets.",
    trait: "Grand Sorcerer: for 5 seconds after using a skill, basic attack hits deal additional damage equal to 6 Might.",
    skills: [
      ["Shooting Stars", "Magic · Cost 20 · Power 61. Shoots stars at the target."],
      ["Star Glide", "Magic · Cost 20 · Power 74. Drops stars while flying overhead; hitting the same target three times increases Celestis’s own EP recovery rate by 10% for 10 seconds."],
    ],
    mobility: "Climb Lv. 1; Fly Lv. 1", forms: ["Basic"],
    source: "https://wiki.aniimo.com/item/005/basic-form",
  },
  budclaw: {
    no: "023", elements: ["Rock", "Grass"], role: "BREAK",
    habitats: ["Zephyrus Landbridge", "Nimbus Fields", "Berylline Vale", "Beast Fang Ridge"],
    description: "Budclaw mates for life and travels in pairs. Its heartbloom reveals how happy it is with its partner.",
    trait: "Stealth: dealing damage builds Momentum, up to 6 stacks, doubled while tunneling. At maximum stacks, BREAK efficiency increases by 30% for 20 seconds.",
    skills: [
      ["The Luminus Gust", "Magic · Cost 10 · Power 35. Continuous damage applies Earth Debuff for 5.5 seconds."],
      ["Verdant Beam", "Magic · Cost 20 · Power 67. Successive beam hits gradually increase Might."],
      ["Leaf Slash", "Magic · Cost 10 · Power 40. Spinning leaves last 5.5 seconds."],
    ],
    mobility: "Tunnel: consumes stamina and avoids ranged attacks; pound skills can knock it up.",
    forms: ["Basic", "Mudflat", "Beach", "Bay"],
    source: "https://wiki.aniimo.com/item/023/basic-form",
  },
  susuta: {
    no: "049", elements: ["Water"], role: "BREAK", habitats: ["Echoback Landing"],
    description: "Susuta is a Water BREAK Aniimo. Its official basic-form record lists Echoback Landing as its habitat and shows a separate Nighttime form.",
    trait: "Appeal: entering battle with an opposite-sex Susuta family member increases its own BREAK efficiency by 30% for 15 seconds, with a 20-second cooldown.",
    skills: [
      ["Water Cannon", "Physical · Cost 20 · Power 65. Throws a water ball that deals area damage and creates a puddle."],
      ["Water Dash", "Physical · Cost 20 · Power 74. Dashes into targets, dealing damage and knocking them back."],
    ],
    mobility: "Swim Lv. 1", forms: ["Basic", "Nighttime"],
    source: "https://wiki.aniimo.com/item/049/basic-form",
  },
};

export const unresolvedAniimoIds = ["witchin", "cheekie", "wavwal", "malangel", "malevsera"];

export function applyReviewedAniimo(item) {
  const record = reviewedAniimo[item.id];
  const evolution = "Listed forms are variants, not an evolution sequence; check your live Aniilog for form unlocks and evolution requirements.";
  if (!record) {
    if (!unresolvedAniimoIds.includes(item.id)) throw new Error(`Missing review for ${item.id}`);
    const note = `${item.name} is a legacy name in this site's database. No exact-name entry was found in the official Wiki index reviewed on 2026-11-27. Its current identity, number, classification, forms and location remain unverified; this does not prove the name was never official.`;
    return {
      ...item, aliases: [], legacyNo: item.no, no: "Unverified", elements: ["Unknown"], element: "Unknown",
      role: "Watchlist", stage: "Unverified", region: "Unverified", habitats: [], forms: [], skills: [],
      status: "Watchlist", description: note, ability: "Trait not verified.", trait: "Trait not verified.",
      mobility: "Mobility not verified.", abilityUseCase: "Gameplay use has not been verified.",
      acquisition: "Acquisition has not been verified for this exact name.", condition: "Encounter conditions remain unverified.",
      habitat: "No current habitat verified.", locationNote: "The previous region assignment has been withdrawn pending a matching primary source.",
      evolution, evolutionDetail: evolution, use: "No team recommendation until the identity is verified.",
      relatedRegionReason: "No region link is supported by the current review.", sourceNote: note,
      image: null, imageFallback: "initial", source: "https://wiki.aniimo.com/",
      faq: [[`Is ${item.name} verified?`, note]],
      review: { checked: "2026-11-27", matched: false, scope: "Exact-name comparison with the current official Wiki index; no matching identity found", unverified: "Identity and all gameplay fields", source: "https://wiki.aniimo.com/" },
    };
  }
  const checked = record.checked || "2026-11-27";
  const sourceForm = record.sourceForm || "Basic";
  const habitat = record.habitats.length ? record.habitats.join(", ") : "No wild habitat listed on the Wiki page";
  const locationNote = record.habitats.length
    ? `Official Wiki habitats: ${habitat}. Open the linked region guide and check your live map for active spawn zones.`
    : `No wild habitat is listed on the ${sourceForm}-form Wiki page. Check Season 2 events, quests or form unlocks inside the client.`;
  const scope = `${sourceForm}-form classification, description, listed habitats and variants, trait, visible skill details and mobility${record.innateSkills ? ", Innate Skills tab, displayed attributes and pathfinding" : ""}`;
  return {
    ...item, ...record, aliases: [], sourceForm, imageFallback: "initial", status: "Confirmed", element: record.elements.join(" / "),
    // The previous Nimbi/Turbo/Dreaple images belonged to different identities.
    ...(["bolty", "blazen", "fentuft"].includes(item.id) || rejectedCreatureImages[item.id] || item.image?.endsWith("aniimo-group.webp") ? { image: null } : {}),
    stage: "Unverified", region: record.habitats[0] || "Not listed", habitat,
    acquisition: record.habitats.length ? `Search ${habitat} or check Season 2 event rewards; confirm exact encounter cues in your live Aniilog.` : "Check Season 2 event rewards, quests or form unlock paths in your live Aniilog.",
    condition: "Check live weather, time-of-day and variant spawn indicators directly on your in-game map.",
    evolution, evolutionDetail: evolution, ability: record.trait, abilityUseCase: record.mobility,
    use: `${item.name} (${sourceForm} form) fills the ${record.role} role with ${record.elements.join(" / ")} typing. Compare its trait and displayed skills below when building a team.`,
    locationNote,
    relatedRegionReason: record.habitats.length ? "Use the habitat list to plan a route in the matching region guide." : "No region route is listed on the current Wiki page.",
    sourceNote: `${scope} matched to the official Wiki on ${checked}. Local numbers belong to Wiki records and regions rather than a universal ID; confirm live capture pins and evolution steps in-game.`,
    faq: [
      [`Where can I find ${item.name}?`, locationNote],
      [`What forms does ${item.name} have?`, `Official Wiki forms: ${record.forms.join(", ")}. ${evolution}`],
      [`What role is ${item.name}?`, `The ${sourceForm} form is ${record.elements.join(" / ")} with the ${record.role} role (official Wiki checked ${checked}).`],
    ],
    review: { checked, matched: true, scope, unverified: "Capture pins, evolution unlocks and live balance tuning", source: record.source },
  };
}
