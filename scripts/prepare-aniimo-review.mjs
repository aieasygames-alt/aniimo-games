// Offline normalization of visible official Wiki pages captured through the browser.
// This script never contacts the network.
import fs from "node:fs";

const root = "research/aniimo-2026-11-27/";
const pages = JSON.parse(fs.readFileSync(`${root}pages.json`, "utf8"));
const { links } = JSON.parse(fs.readFileSync(`${root}index.json`, "utf8"));
const baseline = JSON.parse(fs.readFileSync(`${root}baseline.json`, "utf8"));
if (pages.length !== 82 || new Set(pages.map((r) => r.name)).size !== 82) throw new Error("Expected 82 distinct matched records");
const records = Object.fromEntries(pages.map((r) => {
  const id = r.name.toLowerCase();
  if (!baseline.some((item) => item.id === id)) throw new Error(`Unexpected name: ${r.name}`);
  const index = links.filter((link) => link.label === `NO.${r.no}\n${r.name}`);
  if (!index.some((link) => link.url === r.source)) throw new Error(`Source mismatch: ${r.name}`);
  const role = r.tags.at(-1);
  const elements = r.tags.slice(0, -1);
  if (!elements.length || !["DPS", "BREAK", "Support", "Heal", "REGEN"].includes(role)) throw new Error(`Invalid classification: ${r.name}`);
  const skills = [...r.skills.replace(/^Combat Skills\nInnate Skills\n/, "").matchAll(/([^\n]+)\n([^]*?)\nElement:\nType:\n([^\n]+)\nCost:\n([^\n]+)\nPower:\n([^\n]+)/g)].map((m) => [m[1], `${m[3]} · Cost ${m[4]} · Power ${m[5]}. ${m[2]}`]);
  if (!skills.length || !r.description || !r.trait) throw new Error(`Incomplete capture: ${r.name}`);
  const forms = [...new Set([...r.forms.map((f) => f.replace(/ Form$/, "")), ...(index.some((link) => link.url.includes("/prismana-form")) ? ["Prismana"] : [])])];
  return [id, {
    no: r.no, elements, role, habitats: r.habitats, description: r.description,
    trait: r.trait.replace(/\n/, ": "), skills,
    mobility: r.mobility.replace(/\n/g, ": ") || "No mobility entry was displayed on the reviewed page. This does not establish that the Aniimo has no mobility ability.",
    forms, sourceForm: r.source.includes("/prismana-form") ? "Prismana" : "Basic", source: r.source,
  }];
}));
fs.writeFileSync("data/content/reviewed-records.js", `// Generated from browser-observed official pages on 2026-11-27.\n// Rebuild offline: node scripts/prepare-aniimo-review.mjs\nexport const reviewedRecords = ${JSON.stringify(records, null, 2)};\n`);
console.log(`Prepared ${pages.length} form-specific reviewed records from saved browser evidence.`);
