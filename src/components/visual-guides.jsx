import React, { useMemo, useState } from "react";
import { CheckCircle2, ChevronRight, Plus, ShieldAlert, Sparkles } from "lucide-react";
import { aniimo } from "../../data/content.js";
import {
  ELEMENTS,
  ELEMENT_LABELS,
  analyzeTeamCoverage,
  attackMultiplier,
  counterBreakdown,
  formatMultiplier,
  singleMultiplier,
  suggestCounterAdditions,
} from "../lib/element-chart.js";

const PRESET_TEAMS = [
  {
    id: "whisperwake-core",
    label: "Whisperwake Ice/Water Counter",
    ids: ["emberpup", "fenmane", "bubbeep", "coraliz"],
    note: "Covers Ice, Water, Rock and Fire pressure common in Season 2 Whisperwake areas while pairing Heal and REGEN.",
  },
  {
    id: "s2-meta-consensus",
    label: "Season 2 Community Core",
    ids: ["stellarys", "fenmane", "tromber", "luminelle", "piopiota", "geoclaw"],
    note: "Cross-source Dec 2026 community core blending DPS, BREAK, team-buff Support and sustain.",
  },
  {
    id: "break-sustain",
    label: "Balanced Break & Control",
    ids: ["inferlupa", "geoclaw", "bubbeep", "somniwing"],
    note: "Combines Fire/Dark and Ice BREAK slots with Grass/Water healing and Wind/Grass EP recovery.",
  },
];

function multTone(mult) {
  if (mult >= 2.5) return "double-strong";
  if (mult >= 1.5) return "strong";
  if (mult <= 0.45) return "double-weak";
  if (mult <= 0.7) return "weak";
  return "neutral";
}

export function ElementMatchupExplorer({ navigate, compact = false }) {
  const [primary, setPrimary] = useState("Water");
  const [secondary, setSecondary] = useState("None");
  const [selectedCreatureId, setSelectedCreatureId] = useState("");

  const confirmedRoster = useMemo(
    () => aniimo.filter((item) => item.status === "Confirmed" && item.review?.matched && item.elements?.length).sort((a, b) => a.name.localeCompare(b.name)),
    []
  );

  const defenderElements = useMemo(
    () => (secondary !== "None" && secondary !== primary ? [primary, secondary] : [primary]),
    [primary, secondary]
  );

  const breakdown = useMemo(() => counterBreakdown(defenderElements), [defenderElements]);

  const handleCreaturePick = (event) => {
    const id = event.target.value;
    setSelectedCreatureId(id);
    if (!id) return;
    const match = confirmedRoster.find((item) => item.id === id);
    if (!match) return;
    setPrimary(match.elements[0] || "Water");
    setSecondary(match.elements[1] || "None");
  };

  return (
    <section className="visual-guide-box" aria-label="Interactive Aniimo element type chart and counter calculator">
      <div className="visual-guide-head">
        <div>
          <p className="eyebrow">Interactive Combat Tool · 9-Element System</p>
          <h2>Aniimo Element Counter Calculator &amp; Type Chart</h2>
          <p className="section-copy">
            Pick a single or dual-type defender (or choose a reviewed Aniimo) to calculate exact damage multipliers.
            Aniimo uses three base tiers—<strong>1.6×</strong> super effective, <strong>1.0×</strong> neutral, and{" "}
            <strong>0.625×</strong> resisted—with no full immunities. Dual types multiply together up to{" "}
            <strong>2.56×</strong> or down to <strong>0.39×</strong>, and <strong>Dark vs. Dark</strong> hits for{" "}
            <strong>1.0×</strong> neutral.
          </p>
        </div>
      </div>

      <div className="calc-controls">
        <label>
          <span>Defender Primary Element</span>
          <select value={primary} onChange={(e) => { setPrimary(e.target.value); setSelectedCreatureId(""); }}>
            {ELEMENTS.map((el) => (
              <option key={el} value={el}>{ELEMENT_LABELS[el]}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Secondary Element (Dual-Type)</span>
          <select value={secondary} onChange={(e) => { setSecondary(e.target.value); setSelectedCreatureId(""); }}>
            <option value="None">Single-element only</option>
            {ELEMENTS.filter((el) => el !== primary).map((el) => (
              <option key={el} value={el}>{ELEMENT_LABELS[el]}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Or test a reviewed Aniimo</span>
          <select value={selectedCreatureId} onChange={handleCreaturePick}>
            <option value="">Choose creature...</option>
            {confirmedRoster.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} ({item.elements.join(" / ")})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="counter-results" aria-live="polite">
        <div className="counter-tier is-double-strong">
          <strong>2.56× Double Weakness</strong>
          <div className="pill-row">
            {breakdown.doubleWeak.length ? breakdown.doubleWeak.map((el) => <span key={el} className="el-pill strong">{el}</span>) : <span className="muted-note">None for {defenderElements.join(" / ")}</span>}
          </div>
        </div>
        <div className="counter-tier is-strong">
          <strong>1.6× Best Counters</strong>
          <div className="pill-row">
            {breakdown.weak.length ? breakdown.weak.map((el) => <span key={el} className="el-pill strong">{el}</span>) : <span className="muted-note">None</span>}
          </div>
        </div>
        <div className="counter-tier is-weak">
          <strong>0.625× Resisted</strong>
          <div className="pill-row">
            {breakdown.resisted.length ? breakdown.resisted.map((el) => <span key={el} className="el-pill weak">{el}</span>) : <span className="muted-note">None</span>}
          </div>
        </div>
        <div className="counter-tier is-double-weak">
          <strong>0.39× Double Resisted</strong>
          <div className="pill-row">
            {breakdown.doubleResisted.length ? breakdown.doubleResisted.map((el) => <span key={el} className="el-pill weak">{el}</span>) : <span className="muted-note">None</span>}
          </div>
        </div>
      </div>

      {!compact && (
        <div className="matrix-wrap">
          <div className="matrix-caption">
            <strong>9×9 Elemental Matchup Matrix</strong>
            <span>Rows = Attacking skill element · Columns = Defending element · Highlighted column matches your selected primary type</span>
          </div>
          <div className="table-shell matrix-shell">
            <table className="type-matrix">
              <thead>
                <tr>
                  <th scope="col">Atk \ Def</th>
                  {ELEMENTS.map((def) => (
                    <th key={def} scope="col" className={defenderElements.includes(def) ? "col-active" : ""}>
                      {def === "Lightning" ? "Lightn." : def}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ELEMENTS.map((atk) => (
                  <tr key={atk}>
                    <th scope="row">{atk}</th>
                    {ELEMENTS.map((def) => {
                      const mult = singleMultiplier(atk, def);
                      const tone = multTone(mult);
                      return (
                        <td
                          key={def}
                          className={`cell-${tone} ${defenderElements.includes(def) ? "col-active" : ""}`}
                          title={`${atk} attacking ${def}: ${formatMultiplier(mult)}`}
                        >
                          {mult === 1 ? "·" : formatMultiplier(mult)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small">
            Community-verified 9-element combat matrix (Rock is also called Earth and Light is also called Holy in some player guides; cross-checked Dec 2026). Skills carry a single element, while dual-type defenders stack both multipliers.
          </p>
        </div>
      )}

      {navigate && (
        <div className="visual-guide-links">
          <a className="text-link" href="/team-builder/" onClick={(e) => navigate(e, "/team-builder/")}>
            Test full 6-slot team coverage in Team Builder <ChevronRight size={15} />
          </a>
          <a className="text-link" href="/aniimo-tier-list/" onClick={(e) => navigate(e, "/aniimo-tier-list/")}>
            Open Season 2 Tier &amp; Role Guide <ChevronRight size={15} />
          </a>
        </div>
      )}
    </section>
  );
}

export function TeamSynergyPanel({ team, onAdd, onLoadPreset, navigate }) {
  const analysis = useMemo(() => analyzeTeamCoverage(team), [team]);
  const suggestions = useMemo(() => suggestCounterAdditions(team, aniimo, 4), [team]);

  return (
    <section className="visual-guide-box" aria-label="Team elemental synergy and gap analyzer">
      <div className="visual-guide-head">
        <div>
          <p className="eyebrow">Live Synergy Analyzer</p>
          <h2>Offensive Coverage, Weaknesses &amp; Gap Recommendations</h2>
          <p className="section-copy">
            Load a Season 2 starter preset or select your own Aniimo above to inspect which of the 9 elements your party hits for <strong>1.6×</strong> and where shared weaknesses leave you exposed.
          </p>
        </div>
      </div>

      <div className="preset-row" role="group" aria-label="One-click Season 2 team presets">
        <span>Quick presets:</span>
        {PRESET_TEAMS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className="preset-btn"
            title={preset.note}
            onClick={() => {
              const items = preset.ids.map((id) => aniimo.find((entry) => entry.id === id)).filter(Boolean);
              onLoadPreset(items);
            }}
          >
            <Sparkles size={14} /> {preset.label}
          </button>
        ))}
      </div>

      <div className="synergy-grid">
        <div className="synergy-card">
          <h3>Offensive 1.6× Coverage ({analysis.coveredOffense.length} / {ELEMENTS.length})</h3>
          <div className="pill-row">
            {ELEMENTS.map((el) => {
              const covered = analysis.offensiveHits[el]?.length > 0;
              return (
                <span key={el} className={`el-pill ${covered ? "strong" : "missing"}`} title={covered ? `Covered by ${analysis.offensiveHits[el].join(", ")}` : `No 1.6× counter to ${el} yet`}>
                  {covered ? "✓ " : "○ "}{el}
                </span>
              );
            })}
          </div>
          <p className="small">
            {analysis.missingOffense.length
              ? `Coverage gaps: ${analysis.missingOffense.join(", ")}. Adding a counter lets your party trigger 1.6× breaks against those enemies.`
              : "Full 9/9 offensive elemental coverage achieved across your shortlist."}
          </p>
        </div>

        <div className="synergy-card">
          <h3>Defensive Exposure Radar</h3>
          {analysis.defensiveThreats.length ? (
            <ul className="threat-list">
              {analysis.defensiveThreats.slice(0, 4).map((threat) => (
                <li key={threat.element}>
                  <ShieldAlert size={15} />
                  <span>
                    <strong>{threat.element} attacks</strong>:{" "}
                    {threat.doubleWeakMembers.length > 0 && `2.56× vs ${threat.doubleWeakMembers.join(", ")}${threat.weakMembers.length ? "; " : ""}`}
                    {threat.weakMembers.length > 0 && `1.6× vs ${threat.weakMembers.join(", ")}`}
                    {threat.resistMembers.length > 0 ? ` (resisted by ${threat.resistMembers.join(", ")})` : " (no resist on team)"}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="small">
              {team.length ? "No stacked elemental weaknesses (2+ weak slots or 2.56× dual weakness) detected in this shortlist." : "Select 2 or more Aniimo to check for stacked weaknesses and 2.56× dual-type vulnerabilities."}
            </p>
          )}
        </div>
      </div>

      {suggestions.length > 0 && team.length < 6 && (
        <div className="gap-suggestions">
          <h3>Recommended Additions to Plug Gaps</h3>
          <div className="suggestion-grid">
            {suggestions.map(({ item, reasons }) => (
              <article key={item.id} className="suggestion-card">
                <div>
                  <strong>{item.name}</strong>
                  <small>{item.elements.join(" / ")} · {item.role}</small>
                  <p>{reasons.join(" · ")}</p>
                </div>
                <div className="suggestion-actions">
                  <button type="button" className="mini-action" onClick={() => onAdd(item)}>
                    <Plus size={14} /> Add
                  </button>
                  {navigate && (
                    <a className="text-link" href={`/aniimo/${item.id}/`} onClick={(e) => navigate(e, `/aniimo/${item.id}/`)}>
                      Dex
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export function SeasonTwoEvolutionDiagram({ navigate }) {
  return (
    <section className="visual-guide-box" aria-label="Season 2 Whisperwake split evolution and Tempestra unlock flowchart">
      <div className="visual-guide-head">
        <div>
          <p className="eyebrow">Season 2 Visual Guide · Updated December 13, 2026</p>
          <h2>Season 2 Spotlight: Malangel Split Evolution &amp; Tempestra Unlock Path</h2>
          <p className="section-copy">
            Season 2: <em>Echoes of the Singing Sea, Part I</em> (launched December 10, 2026) adds 69 Whisperwake Isles creatures, a headline Ice split-evolution family starting from <strong>Malangel</strong>, and the event-exclusive Legendary Water DPS <strong>Tempestra</strong> opening December 18.
          </p>
        </div>
      </div>

      <figure className="svg-diagram-card">
        <svg viewBox="0 0 880 340" role="img" aria-label="Diagram showing Malangel evolving into Frostwingel or Malevsera, alongside the Tempestra December 18 event unlock path">
          <defs>
            <linearGradient id="iceCard" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#edf8f7" />
              <stop offset="100%" stopColor="#dff0f5" />
            </linearGradient>
            <linearGradient id="seaCard" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e8f3ff" />
              <stop offset="100%" stopColor="#dce8ff" />
            </linearGradient>
            <marker id="arrowGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1f6d55" />
            </marker>
          </defs>

          <rect x="8" y="8" width="552" height="324" rx="14" fill="#f7fbf8" stroke="#c8dfd3" strokeWidth="1.5" />
          <text x="26" y="34" fontSize="12" fontWeight="700" fill="#1f6d55" letterSpacing="0.8">MALANGEL ICE SPLIT-EVOLUTION TREE (WHISPERWAKE ISLES)</text>

          <rect x="26" y="114" width="184" height="122" rx="12" fill="url(#iceCard)" stroke="#1f6d55" strokeWidth="2" />
          <text x="42" y="140" fontSize="16" fontWeight="800" fill="#17201d">Malangel</text>
          <text x="42" y="160" fontSize="12" fontWeight="700" fill="#1f6d55">Ice · BREAK · Lumin</text>
          <text x="42" y="182" fontSize="11.5" fill="#43514b">Habitat: Tidehaze Isle &amp;</text>
          <text x="42" y="198" fontSize="11.5" fill="#43514b">Icewind Coast (BST 465)</text>
          <text x="42" y="218" fontSize="11" fill="#52615b">Trait: Vicious Streak</text>

          <path d="M 210 156 C 248 156, 250 104, 294 104" fill="none" stroke="#1f6d55" strokeWidth="2.2" markerEnd="url(#arrowGreen)" />
          <path d="M 210 194 C 248 194, 250 248, 294 248" fill="none" stroke="#1f6d55" strokeWidth="2.2" markerEnd="url(#arrowGreen)" />

          <rect x="298" y="50" width="244" height="114" rx="12" fill="#ffffff" stroke="#2c7a7b" strokeWidth="1.8" />
          <text x="314" y="75" fontSize="15.5" fontWeight="800" fill="#17201d">Frostwingel</text>
          <text x="466" y="75" fontSize="11" fontWeight="700" fill="#2c7a7b">Ice · DPS</text>
          <text x="314" y="96" fontSize="11.5" fill="#1f6d55" fontWeight="700">Lv. 62 + Freeze Stone + Frostwingel Soul</text>
          <text x="314" y="116" fontSize="11.5" fill="#43514b">AoE blizzard DPS &amp; crowd-control freeze</text>
          <text x="314" y="134" fontSize="11.5" fill="#43514b">Also featured in Companion Handbook</text>
          <text x="314" y="151" fontSize="11" fill="#52615b">(Prismana variant &amp; evo materials)</text>

          <rect x="298" y="186" width="244" height="122" rx="12" fill="#ffffff" stroke="#7c3aed" strokeWidth="1.8" />
          <text x="314" y="211" fontSize="15.5" fontWeight="800" fill="#17201d">Malevsera</text>
          <text x="454" y="211" fontSize="11" fontWeight="700" fill="#6d28d9">Ice · BREAK</text>
          <text x="314" y="232" fontSize="11.5" fill="#6d28d9" fontWeight="700">Attack / Break branch · BST 546 (106 Break)</text>
          <text x="314" y="252" fontSize="11.5" fill="#43514b">Low-HP scaling damage + Vicious Streak</text>
          <text x="314" y="270" fontSize="11.5" fill="#43514b">Prismana Malevsera via Season Achievements</text>
          <text x="314" y="288" fontSize="11" fill="#52615b">Umbral variant guards Crystal Mine Cavern</text>

          <rect x="576" y="8" width="296" height="324" rx="14" fill="url(#seaCard)" stroke="#2563eb" strokeWidth="1.6" />
          <text x="594" y="34" fontSize="12" fontWeight="700" fill="#1d4ed8" letterSpacing="0.8">LEGENDARY EVENT CHASE (DEC 18)</text>
          <text x="594" y="66" fontSize="18" fontWeight="800" fill="#17201d">Tempestra</text>
          <text x="594" y="86" fontSize="12" fontWeight="700" fill="#1d4ed8">Legendary Water · DPS · Not Wild Spawn</text>

          <rect x="594" y="104" width="260" height="44" rx="8" fill="#ffffff" stroke="#bfdbfe" />
          <text x="606" y="123" fontSize="11.5" fontWeight="700" fill="#1d4ed8">1. Reach Student I Rank</text>
          <text x="606" y="139" fontSize="11" fill="#43514b">Event runs Dec 18, 2026 – Mar 4, 2027</text>

          <rect x="594" y="160" width="260" height="44" rx="8" fill="#ffffff" stroke="#bfdbfe" />
          <text x="606" y="179" fontSize="11.5" fontWeight="700" fill="#1d4ed8">2. Earn Echoes of the Sea</text>
          <text x="606" y="195" fontSize="11" fill="#43514b">Craft Legendary Aniipod: Tempestra</text>

          <rect x="594" y="216" width="260" height="44" rx="8" fill="#ffffff" stroke="#bfdbfe" />
          <text x="606" y="235" fontSize="11.5" fontWeight="700" fill="#1d4ed8">3. Enter Tempestra’s Rift Realm</text>
          <text x="606" y="251" fontSize="11" fill="#43514b">Recruit Tempestra &amp; unlock Transmog</text>

          <text x="594" y="294" fontSize="11" fill="#334155">Source scope: Dec 10 official Season 2</text>
          <text x="594" y="310" fontSize="11" fill="#334155">notice + cross-checked community guides.</text>
        </svg>
        <figcaption className="small">
          Season 2 Whisperwake Isles split-evolution summary (Malangel → Frostwingel / Malevsera) and Tempestra event path. Verify exact item costs in your live client before consuming Freeze Stones or Souls.
        </figcaption>
      </figure>

      <div className="detail-panels">
        <article className="info-panel">
          <h3>Frostwingel vs. Malevsera: Which branch fits your team?</h3>
          <dl>
            <div>
              <dt>Pick Frostwingel (Ice DPS)</dt>
              <dd>Best if you need ranged blizzard AoE, freeze crowd control, and a direct progression path backed by Companion Handbook evolution materials (Lv. 62 + Freeze Stone + Frostwingel Soul).</dd>
            </div>
            <div>
              <dt>Pick Malevsera (Ice BREAK)</dt>
              <dd>Best if your squad lacks a high-Break specialist (106 base Break / 546 BST) and can support a high-risk low-HP damage-scaling bruiser with shields or healing. Season Achievements also award Prismana Malevsera.</dd>
            </div>
            <div>
              <dt>Prepare for Tempestra (Dec 18)</dt>
              <dd>Tempestra is not a regular wild spawn. Reach Student I rank before December 18 so you can immediately farm Echoes of the Sea and craft the Legendary Aniipod: Tempestra for Rift Realm recruitment.</dd>
            </div>
          </dl>
        </article>
      </div>

      {navigate && (
        <div className="visual-guide-links">
          <a className="text-link" href="/events/" onClick={(e) => navigate(e, "/events/")}>
            Check server-local Dec 18 Tempestra &amp; Starfrost times <ChevronRight size={15} />
          </a>
          <a className="text-link" href="/team-builder/" onClick={(e) => navigate(e, "/team-builder/")}>
            Plan Ice &amp; Water counters in Team Builder <ChevronRight size={15} />
          </a>
        </div>
      )}
    </section>
  );
}

const RV_CHECKLIST_KEY = "aniimo-rv-s2-checklist-v1";
const RV_TASKS = [
  { id: "starfrost-gate", label: "Confirm RV Lv. 10 & Act Seven: Festivals of Astra for Starfrost Ode entry" },
  { id: "worker-lock", label: "Lock core Aniimo workers to primary facilities so queues do not stall" },
  { id: "agave-fix", label: "Switch Agave Syrup production from Plain Fresh Water to Natural Mineral Spring" },
  { id: "rv23", label: "RV Lv. 23 (48 Cap): Upgrade Carousel Mill Lv.8, Claw Game Cooker Lv.8, Jukebox Dryer Lv.9, Simmering Pot Lv.8" },
  { id: "rv24", label: "RV Lv. 24 (49 Cap): Upgrade Blazing Stove Lv.7 (Sorghum Flatbread), Phonolfactory Table Lv.8, Pickling Jar Lv.7" },
  { id: "rv25", label: "RV Lv. 25 (50 Cap): Stockpile 152.97M Home Coins, 830 Faux-Wood Frames & 520 Ceramoclast Components for Bouncy Brew Keg Lv.7" },
];

export function RvProgressionRoadmap() {
  const [checked, setChecked] = useState(() => {
    if (typeof window === "undefined") return {};
    try {
      return JSON.parse(window.localStorage.getItem(RV_CHECKLIST_KEY) || "{}") || {};
    } catch {
      return {};
    }
  });

  const toggleTask = (id) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(RV_CHECKLIST_KEY, JSON.stringify(next));
        } catch {
          // ignore storage quota errors
        }
      }
      return next;
    });
  };

  const doneCount = RV_TASKS.filter((task) => checked[task.id]).length;

  return (
    <section className="visual-guide-box" aria-label="Season 2 RV 23 to 25 upgrade roadmap and checklist">
      <div className="visual-guide-head">
        <div>
          <p className="eyebrow">Season 2 Homeland Roadmap · Interactive Tracker</p>
          <h2>RV Levels 23–25 Facility Unlocks &amp; Endgame Economy Roadmap</h2>
          <p className="section-copy">
            Season 2 raises the RV cap from Lv. 22 to <strong>Lv. 25</strong>, expanding your Homeland worker cap to{" "}
            <strong>50 Aniimo</strong> and doubling Home Load. Track your facility upgrades below—progress saves locally in your browser.
          </p>
        </div>
      </div>

      <figure className="svg-diagram-card">
        <svg viewBox="0 0 880 230" role="img" aria-label="Timeline showing RV Level 23 with 48 Aniimo cap, RV Level 24 with 49 Aniimo cap, and RV Level 25 max level with 50 Aniimo cap">
          <rect x="8" y="8" width="864" height="214" rx="14" fill="#f7fbf8" stroke="#c8dfd3" strokeWidth="1.5" />
          <line x1="80" y1="54" x2="800" y2="54" stroke="#1f6d55" strokeWidth="3" strokeDasharray="6 4" />

          <circle cx="150" cy="54" r="16" fill="#1f6d55" />
          <text x="150" y="59" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">23</text>
          <rect x="26" y="82" width="248" height="122" rx="10" fill="#ffffff" stroke="#b9d6c8" />
          <text x="40" y="105" fontSize="14.5" fontWeight="800" fill="#17201d">RV Level 23 · Cap 48</text>
          <text x="40" y="125" fontSize="11.5" fill="#1f6d55" fontWeight="700">Carousel Mill Lv.8 · Cooker Lv.8</text>
          <text x="40" y="143" fontSize="11.5" fill="#43514b">Jukebox Dryer Lv.9 · Simmering Pot Lv.8</text>
          <text x="40" y="163" fontSize="11" fill="#52615b">Key formulas: Ground Coffee, Conch</text>
          <text x="40" y="179" fontSize="11" fill="#52615b">Sand, Starfruit Jam, Crystal Jelly</text>

          <circle cx="440" cy="54" r="16" fill="#1f6d55" />
          <text x="440" y="59" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">24</text>
          <rect x="316" y="82" width="248" height="122" rx="10" fill="#ffffff" stroke="#b9d6c8" />
          <text x="330" y="105" fontSize="14.5" fontWeight="800" fill="#17201d">RV Level 24 · Cap 49</text>
          <text x="330" y="125" fontSize="11.5" fill="#1f6d55" fontWeight="700">Blazing Stove Lv.7 · Pickling Jar Lv.7</text>
          <text x="330" y="143" fontSize="11.5" fill="#43514b">Phonolfactory Table Lv.8</text>
          <text x="330" y="163" fontSize="11" fill="#52615b">Key formulas: Sorghum Flatbread,</text>
          <text x="330" y="179" fontSize="11" fill="#52615b">Crystal Jelly Salad, Honey Balm</text>

          <circle cx="730" cy="54" r="16" fill="#0f5132" />
          <text x="730" y="59" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">25</text>
          <rect x="606" y="82" width="248" height="122" rx="10" fill="#eef7ef" stroke="#1f6d55" strokeWidth="1.8" />
          <text x="620" y="105" fontSize="14.5" fontWeight="800" fill="#17201d">RV Level 25 (Max) · Cap 50</text>
          <text x="620" y="125" fontSize="11.5" fill="#1f6d55" fontWeight="700">Bouncy Brew Keg Lv.7 (Iced Americano)</text>
          <text x="620" y="143" fontSize="11.5" fill="#43514b">Cost: 152.97M Coins · 830 Faux-Wood</text>
          <text x="620" y="161" fontSize="11.5" fill="#43514b">Frames · 520 Ceramoclast Components</text>
          <text x="620" y="181" fontSize="11" fill="#52615b">Top chains: Flatbread, Coffee, Cones</text>
        </svg>
        <figcaption className="small">
          Cross-checked Season 2 RV 23–25 milestones (Dec 2026 community &amp; patch-note data). Community RV 25 setups centered on Sorghum Flatbread, Ground Coffee, and Sugar Core Sweet Cones report strong hourly Home Coin yields—verify active order rates in your client.
        </figcaption>
      </figure>

      <div className="rv-checklist">
        <div className="rv-checklist-head">
          <h3>Your Season 2 Homeland Checklist</h3>
          <span>{doneCount} / {RV_TASKS.length} completed</span>
        </div>
        <ul>
          {RV_TASKS.map((task) => (
            <li key={task.id}>
              <label className={checked[task.id] ? "is-done" : ""}>
                <input type="checkbox" checked={Boolean(checked[task.id])} onChange={() => toggleTask(task.id)} />
                <CheckCircle2 size={16} />
                <span>{task.label}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const S2_CONSENSUS = [
  {
    name: "Stellarys",
    id: "stellarys",
    tier: "S+ Consensus",
    element: "Dark",
    role: "DPS",
    reason: "Top-cited endgame DPS across Mobalytics and LDShop for clone-summon damage windows and safe CC repositioning.",
  },
  {
    name: "Fenmane",
    id: "fenmane",
    tier: "S Consensus",
    element: "Lightning",
    role: "DPS",
    reason: "Favored for chaining Lightning bursts into delayed coordinated strikes and punishing Water/Wind Season 2 threats.",
  },
  {
    name: "Frostwingel",
    id: null,
    tier: "S Consensus (New S2)",
    element: "Ice",
    role: "DPS",
    reason: "Season 2 Malangel evolution (Lv. 62 + Freeze Stone + Frostwingel Soul) prized for AoE blizzard DPS and freeze control.",
  },
  {
    name: "Malevsera",
    id: null,
    tier: "S Consensus (New S2)",
    element: "Ice",
    role: "BREAK",
    reason: "High-Break Malangel branch (546 BST, 106 Break) with low-HP scaling damage; Prismana version available via Season Achievements.",
  },
  {
    name: "Tromber",
    id: "tromber",
    tier: "S Consensus",
    element: "Wind",
    role: "Support",
    reason: "High-HP Support buffer frequently recommended in MetaBot and community builds for sustained team amplification.",
  },
  {
    name: "Luminelle & Piopiota",
    id: "luminelle",
    tier: "S Consensus",
    element: "Lightning / Water",
    role: "Support / Sustain",
    reason: "Core sustain and energy-battery picks highlighted for safer late-game Sanctums and Crystal Mine Cavern Egg Heists.",
  },
];

export function SeasonTwoTierVisual({ navigate }) {
  return (
    <section className="visual-guide-box" aria-label="Season 2 community meta consensus snapshot">
      <div className="visual-guide-head">
        <div>
          <p className="eyebrow">Cross-Source Meta Snapshot · December 2026</p>
          <h2>Season 2 Community Meta Consensus (Separate from Official Source Order)</h2>
          <p className="section-copy">
            While the reviewed candidate grid below stays strictly in official database order rather than inventing internal DPS scores, players searching for a Season 2 starting point often want to know which Aniimo dominate public December 2026 community discussions (Mobalytics, MetaBot, EnjoyGM, and Games.gg). Treat this snapshot as community consensus to test—not a fixed universal ranking.
          </p>
        </div>
      </div>

      <div className="consensus-grid">
        {S2_CONSENSUS.map((entry) => (
          <article key={entry.name} className="consensus-card">
            <div className="consensus-top">
              <strong>{entry.name}</strong>
              <span className="tier-badge">{entry.tier}</span>
            </div>
            <small>{entry.element} · {entry.role}</small>
            <p>{entry.reason}</p>
            <div className="consensus-links">
              {entry.id ? (
                <>
                  <a className="text-link" href={`/aniimo/${entry.id}/`} onClick={(e) => navigate?.(e, `/aniimo/${entry.id}/`)}>
                    Dex guide <ChevronRight size={14} />
                  </a>
                  <a className="text-link" href={`/team-builder/?ids=${entry.id}`} onClick={(e) => navigate?.(e, `/team-builder/?ids=${entry.id}`)}>
                    + Team Builder
                  </a>
                </>
              ) : (
                <a className="text-link" href="/evolution/" onClick={(e) => navigate?.(e, "/evolution/")}>
                  Malangel evolution guide <ChevronRight size={14} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
