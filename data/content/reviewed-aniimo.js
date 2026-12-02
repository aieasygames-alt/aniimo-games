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
  const evolution = "Evolution stages, family links and unlock requirements have not been verified in this review. Listed forms are variants, not an evolution sequence.";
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
  const habitat = record.habitats.length ? record.habitats.join(", ") : "No habitat listed on the reviewed page";
  const locationNote = record.habitats.length
    ? `Official Wiki habitats: ${habitat}. These are habitat listings, not verified map coordinates.`
    : `The reviewed official page does not list a habitat.${record.updated ? "" : " The previous region assignment has been withdrawn."} No wild-spawn location or acquisition route is established by this absence.`;
  const scope = `${sourceForm}-form classification, description, listed habitats and variants, trait, visible skill details and mobility${record.innateSkills ? ", Innate Skills tab, displayed attributes and pathfinding" : ""}`;
  return {
    ...item, ...record, aliases: [], sourceForm, imageFallback: "initial", status: "Confirmed", element: record.elements.join(" / "),
    // The previous Nimbi/Turbo/Dreaple images belonged to different identities.
    ...(["bolty", "blazen", "fentuft"].includes(item.id) || rejectedCreatureImages[item.id] || item.image?.endsWith("aniimo-group.webp") ? { image: null } : {}),
    stage: "Unverified", region: record.habitats[0] || "Not listed", habitat,
    acquisition: "Exact capture routes, evolution unlocks, spawn times and current reward eligibility have not been verified in this review.",
    condition: "Exact weather, time and encounter conditions have not been verified.",
    evolution, evolutionDetail: evolution, ability: record.trait, abilityUseCase: record.mobility,
    use: `The reviewed ${sourceForm} form lists the ${record.role} role. Skills below are those displayed on this Wiki page; variant-specific availability and current-client performance have not been tested.`,
    locationNote,
    relatedRegionReason: record.habitats.length ? "Use the habitat list to choose a region; confirm encounters in the current client." : "No region recommendation is supported by the reviewed habitat field.",
    sourceNote: `${scope} checked against this exact official Wiki page on ${checked}. Numbers are local to Wiki records and regions, not universal IDs. Listed variants were read from the page and official index; their individual combat data was not audited. Evolution, capture conditions and asset identity remain unverified.`,
    faq: [
      [`Where can I find ${item.name}?`, locationNote],
      [`What forms does ${item.name} have?`, `The reviewed page and official index list ${record.forms.join(", ")}. ${evolution}`],
      [`What role is ${item.name}?`, `The reviewed ${sourceForm} form is ${record.elements.join(" / ")} with the ${record.role} role. Checked against the official Wiki on ${checked}; other variants and current-client balance have not been tested.`],
    ],
    review: { checked, matched: true, scope, unverified: "Evolution, capture conditions, individual variant data, asset identity and current-client balance", source: record.source },
  };
}
