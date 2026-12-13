export const ELEMENTS = [
  "Fire",
  "Water",
  "Grass",
  "Ice",
  "Lightning",
  "Rock",
  "Wind",
  "Light",
  "Dark",
];

export const ELEMENT_LABELS = {
  Fire: "Fire",
  Water: "Water",
  Grass: "Grass",
  Ice: "Ice",
  Lightning: "Lightning",
  Rock: "Rock (Earth)",
  Wind: "Wind",
  Light: "Light (Holy)",
  Dark: "Dark",
};

// Cross-checked community 9-element matrix (1.6x super-effective, 0.625x resisted, 1.0x neutral).
// Dark is the sole mirror exception: Dark hits Dark for 1.0x neutral instead of 0.625x.
const STRONG_AGAINST = {
  Fire: ["Grass", "Ice"],
  Water: ["Fire", "Rock"],
  Grass: ["Water", "Rock"],
  Ice: ["Water", "Lightning"],
  Lightning: ["Water", "Wind"],
  Rock: ["Fire", "Ice"],
  Wind: ["Grass", "Dark"],
  Light: ["Wind", "Dark"],
  Dark: ["Grass", "Lightning", "Light"],
};

const RESISTED_BY = {
  Fire: ["Fire", "Water", "Rock", "Light"],
  Water: ["Water", "Grass", "Ice", "Light"],
  Grass: ["Fire", "Grass", "Light"],
  Ice: ["Fire", "Ice", "Rock"],
  Lightning: ["Ice", "Lightning", "Rock"],
  Rock: ["Water", "Grass", "Rock", "Dark"],
  Wind: ["Lightning", "Wind"],
  Light: ["Lightning", "Light"],
  Dark: ["Water", "Wind"],
};

export function normalizeElement(value) {
  if (!value) return null;
  const key = String(value).trim().toLowerCase();
  const map = {
    fire: "Fire",
    water: "Water",
    grass: "Grass",
    ice: "Ice",
    lightning: "Lightning",
    electric: "Lightning",
    rock: "Rock",
    earth: "Rock",
    ground: "Rock",
    wind: "Wind",
    light: "Light",
    holy: "Light",
    dark: "Dark",
  };
  return map[key] || null;
}

export function singleMultiplier(attackElement, defendElement) {
  const atk = normalizeElement(attackElement);
  const def = normalizeElement(defendElement);
  if (!atk || !def) return 1;
  if (STRONG_AGAINST[atk]?.includes(def)) return 1.6;
  if (RESISTED_BY[atk]?.includes(def)) return 0.625;
  return 1;
}

export function attackMultiplier(attackElement, defenderElements) {
  const list = (Array.isArray(defenderElements) ? defenderElements : [defenderElements])
    .map(normalizeElement)
    .filter(Boolean);
  const unique = [...new Set(list)];
  if (!unique.length) return 1;
  const raw = unique.reduce((acc, def) => acc * singleMultiplier(attackElement, def), 1);
  return Math.round(raw * 100) / 100;
}

export function formatMultiplier(value) {
  if (value >= 2.5) return "2.56×";
  if (value >= 1.5) return "1.6×";
  if (value <= 0.45) return "0.39×";
  if (value <= 0.7) return "0.625×";
  return "1×";
}

export function counterBreakdown(defenderElements) {
  const groups = { doubleWeak: [], weak: [], neutral: [], resisted: [], doubleResisted: [] };
  for (const atk of ELEMENTS) {
    const mult = attackMultiplier(atk, defenderElements);
    if (mult >= 2.5) groups.doubleWeak.push(atk);
    else if (mult >= 1.5) groups.weak.push(atk);
    else if (mult <= 0.45) groups.doubleResisted.push(atk);
    else if (mult <= 0.7) groups.resisted.push(atk);
    else groups.neutral.push(atk);
  }
  return groups;
}

export function analyzeTeamCoverage(team) {
  const validTeam = (team || []).filter((item) => item && Array.isArray(item.elements));
  const teamElements = [...new Set(validTeam.flatMap((item) => item.elements.map(normalizeElement)).filter(Boolean))];
  const teamRoles = [...new Set(validTeam.map((item) => item.role).filter(Boolean))];

  const offensiveHits = {};
  for (const defender of ELEMENTS) {
    const attackers = teamElements.filter((atk) => singleMultiplier(atk, defender) >= 1.5);
    offensiveHits[defender] = attackers;
  }

  const coveredOffense = ELEMENTS.filter((el) => offensiveHits[el].length > 0);
  const missingOffense = ELEMENTS.filter((el) => offensiveHits[el].length === 0);

  const defensiveThreats = ELEMENTS.map((atk) => {
    const doubleWeakMembers = [];
    const weakMembers = [];
    const resistMembers = [];
    for (const member of validTeam) {
      const mult = attackMultiplier(atk, member.elements);
      if (mult >= 2.5) doubleWeakMembers.push(member.name);
      else if (mult >= 1.5) weakMembers.push(member.name);
      else if (mult <= 0.7) resistMembers.push(member.name);
    }
    return {
      element: atk,
      doubleWeakMembers,
      weakMembers,
      resistMembers,
      riskScore: doubleWeakMembers.length * 3 + weakMembers.length - resistMembers.length,
    };
  })
    .filter((entry) => entry.doubleWeakMembers.length > 0 || entry.weakMembers.length >= 2)
    .sort((a, b) => b.riskScore - a.riskScore);

  const missingRoles = ["DPS", "BREAK", "Heal", "Support", "REGEN"].filter((role) => !teamRoles.includes(role));

  return {
    teamElements,
    teamRoles,
    offensiveHits,
    coveredOffense,
    missingOffense,
    defensiveThreats,
    missingRoles,
  };
}

export function suggestCounterAdditions(team, roster, limit = 4) {
  const analysis = analyzeTeamCoverage(team);
  const selectedIds = new Set((team || []).map((item) => item.id));
  const candidates = (roster || []).filter(
    (item) => item.status === "Confirmed" && item.review?.matched && !selectedIds.has(item.id) && item.elements?.some(normalizeElement)
  );
  const topThreat = analysis.defensiveThreats[0]?.element || null;

  return candidates
    .map((item) => {
      const normalized = item.elements.map(normalizeElement).filter(Boolean);
      const newlyCovered = analysis.missingOffense.filter((def) =>
        normalized.some((atk) => singleMultiplier(atk, def) >= 1.5)
      );
      const resistsTopThreat = topThreat ? attackMultiplier(topThreat, normalized) <= 0.7 : false;
      const addsRole = analysis.missingRoles.includes(item.role);
      const score = newlyCovered.length * 3 + (resistsTopThreat ? 3 : 0) + (addsRole ? 2 : 0) + (item.image ? 1 : 0);
      const reasons = [];
      if (newlyCovered.length) reasons.push(`Hits ${newlyCovered.join(", ")} for 1.6×`);
      if (resistsTopThreat) reasons.push(`Resists ${topThreat} pressure`);
      if (addsRole) reasons.push(`Adds ${item.role} role`);
      return { item, score, reasons };
    })
    .filter((entry) => entry.score > 1 && entry.reasons.length > 0)
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name))
    .slice(0, limit);
}
