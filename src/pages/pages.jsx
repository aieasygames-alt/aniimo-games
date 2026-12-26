import { seasonTwoNotesForPath, seasonTwoOverview, seasonTwoReviewed } from "../../data/content/season-two.js";
import { eventServers } from "../../data/content/freshness.js";
import { rolloverDeadlines, rolloverSource } from '../../data/content/season-deadlines.js';
import { mapCreatureMatches } from "../lib/map-habitat-search.js";
import { beginnerChecklist, beginnerFaq, mapSearchFaq } from "../../data/content/search-hubs.js";
import { CopyButton } from "../components/copy-button.jsx";
import { ElementMatchupExplorer, RvProgressionRoadmap, SeasonTwoEvolutionDiagram, SeasonTwoTierVisual, TeamSynergyPanel } from "../components/visual-guides.jsx";
import { useCollectionTracker } from "../hooks/use-collection-tracker.js";
import { collectionBreakdown, collectionProgress, parseCollectionBackup } from "../lib/collection-state.js";
import { eventServerStates } from "../../data/content/freshness.js";
import { collectionGuide, collectionAuditDate } from "../../data/content/collection-guides.js";
import { choiceHub, choiceCandidates, choiceReviewDate, comparisonFields, selectedAniimo, compareSelectionPath } from "../../data/content/choice-guides.js";
import { habitatGuide, playerGuideDate } from "../../data/content/player-guides.js";
import { currentGuideLinks, novemberReviewDate } from "../../data/content/november-refresh.js";
import React, { useEffect, useState } from "react";
import { fieldNotesForPath, updateOutlook } from "../../data/content/october-field-notes.js";
import { BookOpen, CalendarDays, CheckCircle2, ChevronRight, Compass, Download, Gift, Map, Search, Sparkles, Plus, X, Copy, Download as DownloadIcon } from "lucide-react";
import { aniimo, beginnerTopics, choiceTopics, codeRewardTopics, codeVerificationTemplate, codes, conversionTopics, currentPatch, downloadTopics, editorialGuides, eventSchedule, eventStatus, faqs, freshnessPages, freshnessWatchlist, gameInfo, glossaryTopics, gscLatestObservations, gscObservationTemplate, issueReviewDate, launchDayCommandCenter, launchEvidenceQueues, launchPriorityPages, launchRewards, launchStatusEntries, launchTracker, liveIssueRegistry, liveSupportStatus, liveUpdate, localizedTopics, mapGuide, mechanicDeepDiveTopics, mechanics, mediaDetailTopics, mediaGalleryItems, newsTopics, officialLinks, officialPitchTopics, platformStatusByName, platformUnlockQueue, platforms, postLaunchEvidence, refreshPlanningTopics, regions, releaseInfo, searchIntentStatus, searchPriorityAniimoIds, searchSuggestionTopics, seoGuides, siteLastUpdated, socialDiscussionResearch, socialIntentTopics, sourceArchiveItems, sourceLastChecked, spawnVerificationQueue, statuses, troubleshootingTopics, updates, updateWorkflowMatrix, verificationTemplates } from "../../data/content.js";
import { aniimoPath, beginnerTopicPath, choiceTopicPath, codeRewardTopicPath, conversionTopicPath, downloadTopicPath, elementPath, freshnessPagePath, glossaryTopicPath, isIndexableAniimo, localizedTopicPath, locationTopicPath, mechanicDeepDiveTopicPath, mediaDetailTopicPath, newsTopicPath, officialPitchTopicPath, refreshPlanningTopicPath, regionPath, rolePath, searchSuggestionTopicPath, socialIntentTopicPath, stagePath, staticRoutes, statusPath, troubleshootingTopicPath } from "../lib/routes.js";
import { AnswerStatus, CreatureImage, EditorialBlock, EvidenceCard, FaqBlock, FreshnessNotice, GuideItem, InfoPanel, LaunchStatusPanel, QuickCard, RegionImage, RelatedAniimo, RelatedRegions, SectionTitle, Select, SeoGuideBlock, SourcePanel, StatusBadge, TaxonomyLinks } from "../components/ui.jsx";



function HabitatGuide({ navigate }) {
  return <section className="field-note" id="crescent-bay" aria-label={habitatGuide.title}>
    <p className="eyebrow">Official habitat and event review · {playerGuideDate}</p>
    <h2>{habitatGuide.title}</h2>
    <dl>{habitatGuide.points.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
    <div className="hero-actions">{habitatGuide.links.map(([label, href]) => <a className="secondary-action" key={href} href={href} onClick={href.startsWith("/") ? (event) => navigate(event, href) : undefined}>{label}</a>)}</div>
  </section>;
}

function DecisionTable({ data }) {
  if (!data) return null;
  return <section className="decision-guide" aria-label={data.title}>
    <h2>{data.title}</h2>
    <div className="table-shell topic-comparison" role="region" aria-label={data.title} tabIndex={0}>
      <table><caption>{data.title}</caption><thead><tr>{data.headers.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody>{data.rows.map(([label, ...cells]) => <tr key={label}><th scope="row">{label}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
    <p className="small">{data.note}</p>
  </section>;
}

function DetailPlayerGuide({ item }) {
  const guide = item.playerGuide;
  if (!guide) return null;
  return <section className="field-note" aria-label={guide.title}>
    <p className="eyebrow">Focused official-source review · {guide.checked || playerGuideDate}</p>
    <h2>{guide.title}</h2>
    <DecisionTable data={guide.decision} />
    <dl>{guide.points.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
    {guide.routeChecklist && <><h3>Before you travel or build</h3><dl>{guide.routeChecklist.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl></>}
    {guide.relatedGuides && <nav aria-label={`${item.name} next steps`}><ul>{guide.relatedGuides.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></nav>}
    <p>Skill advice interprets published descriptions; performance and capture routes have not been tested.</p>
    <div className="hero-actions">{guide.sources.map(([label, href]) => <a className="secondary-action" href={href} key={href} target="_blank" rel="noreferrer">{label}</a>)}</div>
    {item.habitats.includes("Crescent Bay") && <a className="text-link" href="/map/#crescent-bay">Crescent Bay habitat and event checklist</a>}
  </section>;
}

function FieldNotes({ path, outlook = false }) {
  const current = seasonTwoNotesForPath(path);
  const notes = outlook ? [seasonTwoOverview] : current.length ? current : fieldNotesForPath(path);
  return notes.map((note) => <section className="field-note" key={note.title} aria-label={note.title}>
    <p className="eyebrow">{note.checked ? `${note.sourceLabel || "Official source reviewed"} ${note.checked}` : "Practical checklist · unverified values excluded"}</p>
    <h2>{note.title}</h2>
    <dl>{note.points.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
    <a className="text-link" href={note.source} target="_blank" rel="noreferrer">{note.linkLabel || (note.checked ? "Read the official announcement" : "Official game information")} <ChevronRight size={16} /></a>
  </section>);
}

function CurrentGuides({ navigate }) {
  return <section className="section compact-section" aria-label="Season 2 guide updates"><p className="eyebrow">Season 2 live · Updated December 13, 2026</p><LinkGroup title="Season 2: codes, activities & builds" items={[["Redeem codes (Dec 2026)", "/codes/"], ["Season 2 guide", "/guides/aniimo-season-2/"], ["Regional events", "/events/"], ["Egg Heist", "/guides/aniimo-egg-heist-guide/"], ["Home and Starfrost", "/guides/aniimo-homeland-guide/"], ["Known issues", "/troubleshooting/aniimo-known-issues/"]]} navigate={navigate} /></section>;
}

function priorityAniimoPages() {
  return searchPriorityAniimoIds
    .map((id) => aniimo.find((item) => item.id === id))
    .filter(isIndexableAniimo);
}

function gscWatchlistPath(query) {
  const value = query.toLowerCase();
  if (value.includes("switch") || value.includes("nintendo")) return "/compare/is-aniimo-on-switch/";
  if (value.includes("ps4")) return "/topics/aniimo-ps4/";
  if (value.includes("maintenance") || value.includes("downtime") || value.includes("down") || value.includes("network") || value.includes("login") || value.includes("loading") || value.includes("bug") || value.includes("issue") || value.includes("error")) return "/troubleshooting/aniimo-server-status/";
  if (value.includes("somniwing")) return "/aniimo/somniwing/";
  if (value.includes("character") || value.includes("aniimo characters")) return "/aniimo/";
  if (value.includes("controller")) return "/topics/aniimo-controller-support/";
  if (value.includes("discord")) return "/topics/aniimo-discord/";
  if (value.includes("reddit")) return "/topics/aniimo-reddit/";
  if (value.includes("blitzwood")) return "/regions/blitzwood/";
  if (value.includes("mistwoods")) return "/regions/mistwoods/";
  if (value.includes("eko location")) return "/aniimo/eko/";
  if (value.includes("geschenkcode")) return "/codes/";
  if (value.includes("reroll")) return "/aniimo-reroll-guide/";
  if (value.includes("celestis")) return "/aniimo/celestis/";
  if (value.includes("inferlupa")) return "/aniimo/inferlupa/";
  if (value.includes("glacy")) return "/aniimo/glacy/";
  if (value.includes("junior")) return "/rewards/";
  if (value.includes("milestone")) return "/rewards/";
  if (value.includes("server")) return "/troubleshooting/aniimo-server-status/";
  if (value.includes("logo")) return "/media/aniimo-logo/";
  if (value.includes("demo")) return "/topics/aniimo-demo/";
  if (value.includes("developer")) return "/compare/aniimo-developer/";
  if (value.includes("carried items") || value.includes("held items")) return "/topics/aniimo-carried-items/";
  if (value.includes("google play") || value.includes("android")) return "/platforms/android/";
  if (value.includes("mobile")) return "/platforms/mobile/";
  if (value.includes("pre registro")) return "/pt-br/aniimo-pre-registro/";
  if (value.includes("pre register")) return "/launch/aniimo-pre-register-guide/";
  if (value.includes("shiny") || value.includes("forms") || value.includes("rare")) return "/topics/aniimo-shiny/";
  if (value.includes("mmo")) return "/topics/aniimo-mmo/";
  if (value.includes("ai")) return "/compare/aniimo-ai/";
  if (value.includes("wiki") || value.includes("list")) return "/topics/aniimo-wiki-dex/";
  if (value.includes("map")) return "/map/";
  if (value.includes("codes")) return "/codes/";
  return "/site-index/";
}

export function HomePage(props) {
  const activeEventCount = liveUpdate.events.filter((event) => eventStatus(event) === "Active").length;
  return (
    <>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Independent Aniimo Season 2 companion</p>
            <h1>Aniimo Season 2 Guide, Codes &amp; Creature Database</h1>
            <p>Explore Echoes of the Singing Sea with December 2026 redeem codes, a 125-creature Aniimo Dex, Whisperwake Isles map guides, team builder and role comparisons.</p>
            <div className="hero-actions">
              <a className="primary-action" href="/codes/" onClick={(event) => props.navigate(event, "/codes/")}>
                <Gift size={18} />
                Active redeem codes
              </a>
              <a className="secondary-action" href="/aniimo/" onClick={(event) => props.navigate(event, "/aniimo/")}>
                <Search size={18} />
                Browse Aniimo Dex
              </a>
              <a className="secondary-action" href="/best-aniimo/" onClick={(event) => props.navigate(event, "/best-aniimo/")}>
                <Sparkles size={18} />
                Builds &amp; tier guide
              </a>
              <a className="secondary-action" href="/map/" onClick={(event) => props.navigate(event, "/map/")}>
                <Map size={18} />
                Map &amp; regions
              </a>
            </div>
          </div>
          <div className="hero-scene" aria-hidden="true">
            <img className="hero-image" src={gameInfo.heroImage} alt="" width="960" height="640" fetchPriority="high" />
          </div>
        </section>

        <section className="section launch-answer-strip" aria-label="Quick Aniimo answers">
          <div className="answer-card"><strong>Checked</strong><span>server status: {liveSupportStatus.lastChecked}</span><a href="/troubleshooting/aniimo-server-status/" onClick={(event) => props.navigate(event, "/troubleshooting/aniimo-server-status/")}>Check status <ChevronRight size={15} /></a></div>
          <div className="answer-card"><strong>Live</strong><span>PC and console platforms</span><a href="/download/" onClick={(event) => props.navigate(event, "/download/")}>Open download guide <ChevronRight size={15} /></a></div>
          <div className="answer-card"><strong>{activeEventCount}</strong><span>published activity windows open now</span><a href="/events/" onClick={(event) => props.navigate(event, "/events/")}>Check events <ChevronRight size={15} /></a></div>
          <div className="answer-card"><strong>{aniimo.length}</strong><span>Aniimo Dex entries tracked</span><a href="/aniimo/" onClick={(event) => props.navigate(event, "/aniimo/")}>Open Aniimo Dex <ChevronRight size={15} /></a></div>
        </section>

        <CurrentGuides navigate={props.navigate} compact />

        <section className="section" aria-label="Core player tasks">
          <SectionTitle icon={<CheckCircle2 />} kicker="Start with a task" title="Answer the urgent question first" />
          <div className="quick-grid">
            <QuickCard icon={<CheckCircle2 />} title="Is Aniimo down?" text="See the dated status, maintenance history and what to check when only your account is affected." href="/troubleshooting/aniimo-server-status/" navigate={props.navigate} />
            <QuickCard icon={<BookOpen />} title="Known issue or bug?" text="Match login, loading, update, reward and controller symptoms to a safe next step." href="/troubleshooting/aniimo-known-issues/" navigate={props.navigate} />
            <QuickCard icon={<Download />} title="Where can I play?" text="Compare confirmed PC, console and mobile paths, including the unconfirmed Switch and PS4 questions." href="/download/" navigate={props.navigate} />
            <QuickCard icon={<Search />} title="Open the Aniimo Dex" text="Search and filter source-reviewed forms, then track wanted and captured Aniimo in your local collection." href="/aniimo/" navigate={props.navigate} />
          </div>
        </section>

        <section className="section player-desk" aria-label="Player field desk">
          <SectionTitle icon={<Compass />} kicker="Player field desk" title="A clear next step, not another rumor feed" />
          <div className="player-desk-grid">
            <article><span className="eyebrow">01 / This week's windows</span><h2>Check before traveling</h2><p>Source-dated activities, weekly opening times and windows that need a client check.</p><a href="/events/">Open event calendar <ChevronRight size={16} /></a></article>
            <article><span className="eyebrow">02 / Something went wrong</span><h2>Find the right fix</h2><p>Separate server maintenance from account, device and client issues.</p><a href="/troubleshooting/aniimo-known-issues/">Troubleshoot an issue <ChevronRight size={16} /></a></article>
            <article><span className="eyebrow">03 / Go deeper</span><h2>Make your next run count</h2><p>Read the official Egg Heist explanation or optimize a useful Homeland.</p><a href="/mechanics/egg-heist-rules/">Egg Heist rules <ChevronRight size={16} /></a><a href="/guides/aniimo-homeland-guide/">Homeland optimizer <ChevronRight size={16} /></a></article>
          </div>
          <FieldNotes path="/" />
        </section>

        <section className="section sources-band">
          <SectionTitle icon={<Compass />} kicker="Launch Guide" title="Popular Aniimo Questions" />
          <InfoPanel title="What Players Need" rows={[
            ["Is Aniimo down?", "Start with Server Status for a dated, source-labeled outage or maintenance answer."],
            ["Cannot log in or see the game?", "Use Known Issues to separate account, platform, region, store and client-version problems from a global outage."],
            ["Where can I download Aniimo?", "PC, Steam, Epic, PS5, Xbox, iOS and Android are live; check storefront availability by country and device."],
            ["Looking for an Aniimo?", `Browse ${aniimo.length} Aniimo Dex entries by name, element, role, habitat and stage. The collection progress counts only entries matched to reviewed official Wiki records.`],
          ]} />
          <div className="site-index-grid">
            <LinkGroup title="Launch Answers" items={[
              ["Server Status", "/troubleshooting/aniimo-server-status/", "Check a dated outage and maintenance answer."],
              ["Known Issues", "/troubleshooting/aniimo-known-issues/", "Resolve login, store, update and reward problems."],
              ["Release Date", "/release-date/", "Check PC, console and mobile launch dates."],
              ["Download", "/download/", "Use official Steam, Epic, console and mobile paths."],
              ["Launch Day", "/launch-day/", "Track status, codes, current updates and common fixes."],
              ["Events", "/events/", "Check official event schedules and unlock requirements."],
              ["Codes", "/codes/", "Check active-code verification and reward status."],
            ]} navigate={props.navigate} />
            <LinkGroup title="Risky Search Safety" items={[
              ["Aniimo Discord", "/topics/aniimo-discord/", "Find the source-safe official community path."],
              ["APK Safety", "/topics/aniimo-apk/", "Route Android APK searches toward official sources."],
              ["Torrent Safety", "/topics/aniimo-torrent/", "Explain why unofficial installers are unsafe."],
              ["Beta Key Safety", "/topics/aniimo-beta-key/", "Avoid key buying and fake test access."],
              ["Official Website", "/topics/aniimo-official-website/", "Find verified site, Wiki and storefront links."],
            ]} navigate={props.navigate} />
            <LinkGroup title="International Entrypoints" items={[
              ...["pt", "fr", "de", "es"].map((loc) => localizedTopics.find((item) => item.locale === loc)).filter(Boolean).map((item) => [
                item.title,
                localizedTopicPath(item),
                item.description,
              ]),
              ["All language guides", "/site-index/", `Browse all ${localizedTopics.length} localized pages in the site index.`],
            ]} navigate={props.navigate} />
            <LinkGroup title="Popular Aniimo Now" items={priorityAniimoPages().map((item) => [
              item.name,
              aniimoPath(item),
              `${item.element} ${item.role} page with location, evolution and source notes.`,
            ])} navigate={props.navigate} />
          </div>
        </section>

        <DatabasePage compact {...props} />
        <UpdatesPage compact navigate={props.navigate} />
    </>
  );
}

export function DatabasePage({ query, setQuery, element, setElement, region, setRegion, role, setRole, stage, setStage, statusFilter, setStatusFilter, sortBy, setSortBy, elements, regionNames, roles, stages, filteredAniimo, navigate, compact }) {
  const statusFilteredAniimo = (statusFilter === "All" ? filteredAniimo : filteredAniimo.filter((item) => item.status === statusFilter)).slice().sort((a, b) => sortBy === "Name" ? a.name.localeCompare(b.name) : (Number(a.no) || Infinity) - (Number(b.no) || Infinity));
  const dataStatuses = [...new Set(aniimo.map((item) => item.status))].sort();
  const { state: tracked, update: track, storageMessage } = useCollectionTracker();
  const progress = collectionProgress(tracked, aniimo);
  const setTracking = (item, value) => track(item.id, value);
  return (
        <section id="database" className="section">
          <SectionTitle icon={<Search />} kicker="Index" title={compact ? "Aniimo Database" : "Aniimo Dex: Search, Filter and Track Your Collection"} as={compact ? "h2" : "h1"} />
          <p className="section-copy">
            Browse {aniimo.length} tracked site entries, including {progress.reviewed} records matched to the reviewed official Wiki and five unresolved legacy names. Search and filter the forms with source-reviewed data; this is the site's verified coverage, not a claim that the full game roster is complete.
          </p>
          {!compact && <section className="dex-summary" aria-label="Personal collection progress">
            <div><strong>{progress.completed} / {progress.reviewed}</strong><span>reviewed entries captured or personally verified</span></div>
            <div><strong>{progress.percent}%</strong><span>personal progress within reviewed coverage</span></div>
            <div><strong>{progress.wanted}</strong><span>wanted entries</span></div>
            <a className="secondary-action" href="/collection-tracker/" onClick={event => navigate(event, "/collection-tracker/")}>Open collection tracker <ChevronRight size={16} /></a>
          </section>}
          <details className="filter-drawer" open>
            <summary>Filter the creature list</summary>
          <div className="filters">
            <label className="search-field">
              <Search size={18} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search Aniimo database" placeholder="Name, number, role or skill" />
            </label>
            <Select label="Element" value={element} onChange={setElement} options={elements} />
            <Select label="Region" value={region} onChange={setRegion} options={regionNames} />
            <Select label="Role" value={role} onChange={setRole} options={roles} />
            <Select label="Stage" value={stage} onChange={setStage} options={stages} />
            <Select label="Data status" value={statusFilter} onChange={setStatusFilter} options={["All", ...dataStatuses]} />
            <Select label="Sort" value={sortBy} onChange={setSortBy} options={["Number", "Name"]} />
          </div>
          </details>
          {!compact && <InfoPanel title="What the data status means" rows={[
            ["Confirmed", "Matched to a named page in the official Wiki index reviewed on 2026-11-27. Element, role and listed habitats come from that exact-form source; evolution, capture conditions and current-client balance remain unverified."],
            ["Watchlist", "Five legacy names (Witchin, Cheekie, Wavwal, Malangel, Malevsera) had no exact-name match in that official Wiki index. Their identity, number, classification and location stay unverified. This does not prove the names were never official."],
            ["Progress", "Personal collection progress counts only confirmed, source-matched entries. Legacy names are shown for reference and never counted as captured or complete."],
          ]} />}
          <div className="filter-summary-row"><p className="filter-summary" aria-live="polite">{compact && statusFilteredAniimo.length > 6 ? `Previewing 6 of ${statusFilteredAniimo.length} matching Aniimo (${aniimo.length} total)` : `Showing ${statusFilteredAniimo.length} of ${aniimo.length} Aniimo`}</p><button type="button" className="mini-action" onClick={() => { setQuery(""); setElement("All"); setRegion("All"); setRole("All"); setStage("All"); setStatusFilter("All"); setSortBy("Number"); }}>Clear filters</button></div>
          {storageMessage && <p role="status">{storageMessage}</p>}
          {!statusFilteredAniimo.length && <InfoPanel title="No matching creatures" rows={[["Try this", "Clear a filter or search by name, region, element, role or stage."], ["Browse instead", "Open the full creature list or use the popular search shortcuts below."]]} />}
          {!compact && <div className="query-shortcuts" aria-label="Popular database searches">
            <span>Popular searches</span>
            {["Somniwing", "Infergon", "Celestis", "Eko", "all Aniimo"].map((term) => <button key={term} type="button" onClick={() => setQuery(term === "all Aniimo" ? "" : term)}>{term}</button>)}
            <a href="/topics/aniimo-locations/" onClick={event => navigate(event, "/topics/aniimo-locations/")}>Aniimo locations</a>
          </div>}
          <div className="aniimo-grid">
            {(compact ? statusFilteredAniimo.slice(0, 6) : statusFilteredAniimo).map((item) => (
              <article className="aniimo-card" key={item.id}>
                <CreatureImage item={item} />
                <div>
                  <div className="card-heading">
                    <h3>{item.name}</h3>
                    <StatusBadge status={item.status} />
                  </div>
                  <p>{item.description}</p>
                  <dl>
                    <dt>Region</dt>
                    <dd>{item.region}</dd>
                    <dt>Element</dt>
                    <dd>{item.element}</dd>
                    <dt>Role</dt>
                    <dd>{item.role}</dd>
                    <dt>Stage</dt>
                    <dd>{item.stage}</dd>
                    <dt>No.</dt>
                    <dd>{item.no}</dd>
                  </dl>
                  <div className="aniimo-card-status" aria-label={`${item.name} answer status`}>
                    <span><strong>Location</strong>{item.region}</span>
                    <span><strong>Variants</strong>{item.forms.length ? "Listed" : "Unverified"}</span>
                    <span><strong>Checked</strong>{item.review?.checked || sourceLastChecked}</span>
                  </div>
                  {isIndexableAniimo(item) ? (
                    <a className="text-link" href={aniimoPath(item)} onClick={(event) => navigate(event, aniimoPath(item))}>
                      View Aniimo guide <ChevronRight size={16} />
                    </a>
                  ) : <p className="small">Legacy identity unresolved: no matching entry found in the current official index.</p>}
                  <div className="card-actions">{isIndexableAniimo(item) && <a className="text-link" href={`/team-builder/?ids=${item.id}`} onClick={(event) => navigate(event, `/team-builder/?ids=${item.id}`)}><Plus size={15} /> Add to team</a>}{["captured", "verified"].includes(tracked[item.id]) ? <a className="text-link" href="/collection-tracker/" onClick={event => navigate(event, "/collection-tracker/")}>{tracked[item.id] === "captured" ? "Captured" : "Verified"} · edit tracker</a> : <button type="button" className="mini-action" aria-pressed={tracked[item.id] === "wanted"} onClick={() => setTracking(item, tracked[item.id] === "wanted" ? "none" : "wanted")}><CheckCircle2 size={15} /> {tracked[item.id] === "wanted" ? "Wanted" : "Track"}</button>}</div>
                </div>
              </article>
            ))}
          </div>
          {compact && (
            <a className="section-more" href="/aniimo/" onClick={(event) => navigate(event, "/aniimo/")}>
              Browse all Aniimo <ChevronRight size={17} />
            </a>
          )}
          {!compact && <InfoPanel title="Featured reviewed forms" rows={priorityAniimoPages().slice(0, 5).map((item) => [item.name, `${item.habitats?.length ? `${item.habitats.join(", ")} habitat` : "No habitat listed"}, ${item.role} role. Open the detail page for reviewed facts and verification boundaries.`])} />}
          <div className="answer-strip database-answer-strip" aria-label="Database quick answers">
            <div><strong>{aniimo.length}</strong><span>tracked Aniimo Dex entries</span></div>
            <div><strong>Search</strong><span>name, form, skill, element or habitat</span></div>
            <div><strong>Sources</strong><span>matched, watchlist or unresolved</span></div>
          </div>
          {!compact && <EvidenceCard conclusion={`${progress.reviewed} official Wiki identities matched; five legacy identities unresolved`} status="Watchlist" source={officialLinks.officialWiki} checked="2026-11-30" next="The percentage above measures your progress only across source-matched site entries. New-game roster announcements are not counted until individual identities and core fields are reviewed." />}
          {!compact && <LinkGroup title="Location and Map Shortcuts" items={regions.filter((item) => item.map).map((item) => [item.name, regionPath(item), `Open the ${item.name} guide, community map and route-planning checklist.`])} navigate={navigate} />}
          <TaxonomyLinks navigate={navigate} />
          {!compact && <LinkGroup title="Popular Search Paths" items={[["Aniimo Tier List", "/aniimo-tier-list/", "Compare provisional roles and evidence."], ["Aniimo Elements", "/aniimo-elements/", "Browse element-based entries."], ["Aniimo Roles", "/aniimo-roles/", "Find DPS, support and healer roles."], ["Aniimo Discord", "/topics/aniimo-discord/", "Check official community-source guidance."], ["Aniimo AI Use", "/compare/aniimo-ai/", "Review official AI disclosure checks."]]} navigate={navigate} />}
          {!compact && (
            <InfoPanel title="How to use the database" rows={[
              ["Search fields", "Search by name, local Wiki number, element, role, region, listed form or skill. Combine words to narrow the results."],
              ["Read the form scope", "Detail pages identify the reviewed form and separate sourced traits and skills from unknown capture and evolution conditions."],
              ["Verification rule", "Exact spawn points stay pending until official or in-game evidence confirms them."],
            ]} />
          )}
          {!compact && (
            <section className="related-section">
              <h2>Popular Aniimo To Check First</h2>
              <div className="related-grid">
                {[...priorityAniimoPages(), ...["celestis", "inferlupa", "glacy"].map((id) => aniimo.find((item) => item.id === id))].filter((item, index, list) => item && list.findIndex((candidate) => candidate.id === item.id) === index).slice(0, 8).map((item) => (
                  <a className="related-card" key={item.id} href={aniimoPath(item)} onClick={(event) => navigate(event, aniimoPath(item))}>
                    <span className="related-mark">{item.no}</span>
                    <strong>{item.name}</strong>
                    <span>{item.element} / {item.role} / {item.region}</span>
                  </a>
                ))}
              </div>
            </section>
          )}
          {!compact && <FaqBlock items={faqs.database} />}
        </section>
  );
}

export function CollectionPage({ type, value, navigate }) {
  const guide = collectionGuide(aniimo, type, value);
  const { items, label } = guide;
  const typeLabel = { element: "Element", role: "Role", stage: "Stage", status: "Data Status" }[type];
  return <section className="section">
    <SectionTitle as="h1" icon={<BookOpen />} kicker="Reviewed collections" title={guide.headline || `${label} Aniimo ${typeLabel} Guide`} />
    <p className="section-copy">{guide.intro}</p>
    <p className="small">Collection membership audited {collectionAuditDate}. Individual source review dates are shown on the cards.</p>
    <div className="field-note"><h2>How to use this collection</h2><dl>{guide.points.map(([title,text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl></div>
    <div className="hero-actions"><a className="primary-action" href={compareSelectionPath(guide.candidates ? guide.candidates.map(id => items.find(item => item.id === id)).filter(Boolean) : items)} onClick={event => navigate(event, compareSelectionPath(guide.candidates ? guide.candidates.map(id => items.find(item => item.id === id)).filter(Boolean) : items))}>Compare {guide.candidates ? "these examples" : `first ${Math.min(4,items.length)} forms`}</a><a className="secondary-action" href="/team-builder/" onClick={event => navigate(event, "/team-builder/")}>Build a party shortlist</a></div>
    <DecisionTable data={guide.decision} />
    <TaxonomyLinks navigate={navigate} />
    <div className="aniimo-grid">{items.map(item => <article className="aniimo-card" key={item.id}>
      <CreatureImage item={item} /><div><div className="card-heading"><h3>{item.name}</h3><StatusBadge status={item.status} /></div>
      <dl><dt>Reviewed form</dt><dd>{item.sourceForm}</dd><dt>Elements</dt><dd>{item.element}</dd><dt>Role</dt><dd>{item.role}</dd><dt>Listed habitats</dt><dd>{item.habitats.join(", ") || "No habitat listed"}</dd></dl>
      <p>{item.ability}</p><p className="small">Source reviewed {item.review.checked}</p>
      <a className="text-link" href={aniimoPath(item)} onClick={event => navigate(event, aniimoPath(item))}>View exact-form guide <ChevronRight size={16} /></a>
      <a className="text-link" href={item.source} target="_blank" rel="noreferrer">Official {item.sourceForm}-form source</a>
      </div></article>)}</div>
    <FaqBlock items={guide.faq} />
  </section>;
}

export function MapPage({ compact, navigate }) {
  const mapParams = new URLSearchParams(typeof window === "undefined" ? "" : window.location.search);
  const [query, setQuery] = useState(mapParams.get("q") || "");
  const [regionFilter, setRegionFilter] = useState(mapParams.get("region") || "All");
  const mappedRegions = regions.filter((item) => item.map);
  const filteredRegions = regions.filter((item) => {
    const text = `${item.name} ${item.theme} ${item.aniimo.join(" ")} ${item.mechanics.join(" ")}`.toLowerCase();
    return text.includes(query.trim().toLowerCase()) && (regionFilter === "All" || item.name === regionFilter);
  });
  const selectedRegion = regions.find(item => item.name === regionFilter);
  const creatureMatches = mapCreatureMatches(aniimo.filter(isIndexableAniimo), query, selectedRegion);
  const habitatSearchActive = Boolean(query.trim() || selectedRegion);
  const databasePath = `/aniimo/?q=${encodeURIComponent(query.trim())}&region=${encodeURIComponent(selectedRegion?.wikiHabitat || selectedRegion?.name || "All")}`;
  return (
        <section id="map" className="section">
          <SectionTitle icon={<Compass />} kicker="World" title="Aniimo Map: Creature Locations, Habitats and Region Guides" as={compact ? "h2" : "h1"} />
          {!compact && <p className="section-copy">Search an Aniimo name for its exact-form habitat record, or select one of the six regional guides. These tools cover part of the world; a listed habitat is a starting region, not a verified capture coordinate.</p>}
          {!compact && <div className="map-toolbar"><label className="search-field"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search map regions" placeholder="Search regions, Aniimo or mechanics" /></label><Select label="Region" value={regionFilter} onChange={setRegionFilter} options={["All", ...regions.map((item) => item.name)]} /><CopyButton label="Copy map link" getText={() => `${window.location.origin}/map/?q=${encodeURIComponent(query)}&region=${encodeURIComponent(regionFilter)}`} /></div>}
          {!compact && <p role="status" className="filter-summary">Showing {filteredRegions.length} of {regions.length} regional guides</p>}
          {!compact && habitatSearchActive && <section aria-label="Creature habitat matches"><h2>{creatureMatches.length} matching creature {creatureMatches.length === 1 ? "guide" : "guides"}</h2><div className="related-grid">{creatureMatches.slice(0, 6).map(item => <a className="related-card" key={item.id} href={aniimoPath(item)} onClick={event => navigate(event, aniimoPath(item))}><strong>{item.name} · {item.sourceForm}</strong><span>{item.habitats.join(", ") || "No habitat listed on the reviewed source"}</span></a>)}</div>{creatureMatches.length > 6 && <a href={databasePath} onClick={event => navigate(event, databasePath)}>See all matches in the database</a>}</section>}
          {!compact && <InfoPanel title="Choose the right location tool" rows={[
            ["I know the creature name", "Search the name above. Creature cards show the reviewed exact form and source-listed habitats, including places outside the six regional guides."],
            ["I want creatures in one region", "Select a region with the search box empty. Open a creature card or the full filtered database; add a name to narrow the same region."],
            ["My search returns no regional guide", "A creature result can still be useful: Crescent Bay and Rosetower Woods are examples outside this six-guide coverage. Clear Region if it excludes your target."],
            ["I need an exact pin", "Use the external community map where available, then verify its form, layer and current encounter in the client. This site’s habitat lookup does not supply surveyed coordinates."],
          ]} />}
          {!compact && <FieldNotes path="/map/" />}
          {!compact && <section className="field-note" aria-label="Season 2 event areas versus habitats"><h2>Searching for a Season 2 Prismana location?</h2><p>Scrubbit’s December 14–21 event pairs Rosy Mirelands / Nimbus Fields. Later phases pair Jartillary with Tidehaze Isle / Zephyrus Landbridge, Stashix with Sunset Shoals / Argent Strait and Stromp with Frostbound Reaches / Beast Fang Ridge. These limited event areas are separate from the permanent exact-form habitat lookup above.</p><p>Some announced areas are outside the six regional guides. A missing card here does not mean the area or event is absent from the game. The December update supplies server-specific phase hours in Events; surveyed pins and food thresholds still require verification.</p><a className="text-link" href="/guides/aniimo-prismatic-energy/">Check phase dates and paired areas</a> · <a className="text-link" href="https://www.aniimo.com/newslist/detail/100372" target="_blank" rel="noreferrer">Official December 3 preview · reviewed December 4</a></section>}
          <div className="region-grid">
            {filteredRegions.map((item) => (
              <article className="region-card" key={item.id}>
                <RegionImage region={item} />
                <h3>{item.name}</h3>
                <p>{item.theme}</p>
                <p className="small">Known Aniimo: {item.aniimo.join(", ")}</p>
                <p className="small">Mechanics: {item.mechanics.join(", ")}</p>
                <StatusBadge status={item.status} />
                {item.map && <p className="map-available"><Map size={15} /> Community map available</p>}
                <a className="text-link" href={regionPath(item)} onClick={(event) => navigate(event, regionPath(item))}>
                  View region guide <ChevronRight size={16} />
                </a>
                {item.map && <a className="text-link" href={item.map.mapUrl} target="_blank" rel="noreferrer">Open community map <ChevronRight size={16} /></a>}
              </article>
            ))}
          </div>
          {!filteredRegions.length && <p>No matching regional tools. A creature guide above may still list other habitats; try another name or select All regions.</p>}
          {!compact && <SeoGuideBlock items={seoGuides.map} />}
          {!compact && (
            <InfoPanel title="Map Size Status" rows={[
              ["Current map-size answer", "No final measured world size is confirmed on Aniimo.games yet."],
              ["Site coverage", `${regions.length} regional tools; this is not a complete world-region count.`],
              ["Island access", "Whisperwake Isles entry: Level 50, Wayfarer III and A New Journey, per the November 26 notice."],
            ]} />
          )}
          {!compact && <HabitatGuide navigate={navigate} />}
          {!compact && <AnswerStatus status="Watchlist" checked={sourceLastChecked} sourceType="Official region material and source review" next="Search a region or creature, then use its guide before relying on a precise route, weather or time condition." />}
          {!compact && <FreshnessNotice subject="Map routes" checked={sourceLastChecked} sourceType="official region material and live-client verification policy" message="External map markers are route-planning aids; weather, time and exact spawn details remain unconfirmed until reproduced in the current client." />}

          {!compact && <p className="section-copy map-answer">A creature’s habitat record can name places outside these {regions.length} regional tools. Search Bolty for Blitzwood or Grizbo for Rosetower Woods, then check the linked exact-form source before traveling. No final measured world size is confirmed here.</p>}
          {!compact && <section className="action-priority" aria-label="Choose a regional route"><div><span className="eyebrow">Choose a region</span><h2>Pick a region, then choose a target.</h2><p>Choose a target, then open a dedicated route guide before loading a full marker layer.</p></div><div className="hero-actions">{["sea-of-flowers", "forest-of-falling-stars", "blitzwood"].map((id) => { const region = regions.find((item) => item.id === id); return region ? <a className="secondary-action" key={id} href={regionPath(region)} onClick={(event) => navigate(event, regionPath(region))}><Map size={16} /> {region.name}</a> : null; })}</div></section>}
          {!compact && <InfoPanel title="Map and Location Answer" rows={[["Find a region", "Search the map by region, Aniimo name or mechanic, then open the region guide."], ["Find a creature", "Region pages connect Celestis, Eko, Sherro and other listed Aniimo to current source-labeled location notes."], ["Exact spawns", "Coordinates, weather and time conditions stay unconfirmed until supported by official or reproducible evidence."]]} />}
          {!compact && <section className="map-tool-summary" aria-label="Community map availability"><div><span className="eyebrow">Route tools</span><h2>{mappedRegions.length} regions have a usable community map</h2><p>Open these planning tools for markers and route building, then use the live game to verify final encounters.</p></div><div>{mappedRegions.map((item) => <a className="secondary-action" key={item.id} href={item.map.mapUrl} target="_blank" rel="noreferrer"><Map size={16} /> {item.name}</a>)}</div></section>}
          {!compact && <LinkGroup title="Map and Activity Guides" items={[["Whisperwake entry", "/guides/whisperwake-isles-unlock/", "Check level, title and story requirements."], ["Prismatic Energy", "/guides/aniimo-prismatic-energy/", "Check whose world receives Energy and where spawns appear."], ["Pathfinder Challenge", "/guides/aniimo-pathfinder-challenge/", "Distinguish Rematch markers and rewardless repeats."], ["Aniimo Locations", "/topics/aniimo-locations/", "Check exact forms, reviewed habitats and timed appearances."], ["Evolution List", "/topics/aniimo-evolution-list/", "Browse creature forms and evolution coverage."]]} navigate={navigate} />}
          {!compact && (
            <div className="guide-columns map-notes">
              {mapGuide.map(([title, text]) => (
                <GuideItem key={title} title={title} text={text} />
              ))}
            </div>
          )}
          {!compact && <LinkGroup title="Map update sources" items={[["November 12 marker fixes", "https://www.aniimo.com/newslist/detail/100298", "Published November 9; reviewed November 28."], ["November 26 access and interface changes", "https://www.aniimo.com/newslist/detail/100312", "Published November 23; reviewed November 28."]]} navigate={navigate} />}
          {!compact && <FaqBlock items={mapSearchFaq} />}
          {!compact && <EditorialBlock title="Reading the map records" items={editorialGuides.wiki} />}
        </section>
  );
}

export function EvolutionPage({ navigate }) {
  return (
        <section id="evolution" className="section sources-band">
          <SectionTitle as="h1" icon={<Sparkles />} kicker="Forms & Season 2" title="Evolution & Forms" />
          <p className="section-copy">
            Compare the Season 2 Whisperwake split-evolution spotlight below with the reviewed site forms table.
            In the forms table, named variants displayed by reviewed Wiki pages are not an evolution sequence unless confirmed by current-season notices.
          </p>
          <SeasonTwoEvolutionDiagram navigate={navigate} />
          <h2>Reviewed Aniimo Form Variants Index</h2>
          <div className="table-shell">
            <table>
              <thead>
                <tr>
                  <th>Aniimo</th>
                  <th>Element</th>
                  <th>Listed variants</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {aniimo.map((item) => (
                <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.element}</td>
                    <td>{item.forms.join(", ")}</td>
                    <td>{item.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
  );
}

export function CodesPage({ navigate }) {
  return <section id="codes" className="section sources-band">
    <SectionTitle as="h1" icon={<Gift />} kicker="Rewards" title="Aniimo Codes: December 2026 List & Redemption Guide" />
    <p className="section-copy">Season 2 launched December 10, 2026 and several gift codes are circulating in December guides. Strings below are labeled by verification status: media-reported codes have not been independently redeemed by this site in a live client and remain case-sensitive. Last editorial review: December 13, 2026.</p>
    <InfoPanel title="Reported December 2026 gift codes (verify in client)" rows={[
      ["aniimoseason2", "200 Glimmer, 2 Vein Essence, 4 Tumbler (Season 2 · media-reported Dec 2026; case-sensitive)."],
      ["ANIIMOGIFT", "10 Glimmer, 20,000 Credits, 10 Growth Flowers, 5 Aniipod Pro (media-reported; all caps)."],
      ["Aniimo2026", "20 Glimmer (media-reported; case-sensitive)."],
      ["aniimofreetoplay", "50 Glimmer, 5 Growth Flowers, 5 Aniipod Pro (media-reported; case-sensitive)."],
      ["aniimowelcome", "50 Glimmer, 5 Growth Flowers, 5 Aniipod Pro (media-reported; case-sensitive)."],
      ["Verification note", "Check expiry, server and one-time account limits inside your client; Season 2 reservation mail and store packs remain separate from typed gift codes."],
    ]} />
    <section id="how-to-redeem"><h2>How to redeem Aniimo gift codes in-game</h2>
      <ol><li>Finish the early tutorial quest <strong>Chasing the Clouds</strong> to unlock the Settings menu and Mailbox.</li>
      <li>Open <strong>Settings</strong> (gear icon) from the main menu, then switch to the <strong>Account</strong> tab and choose <strong>Gift Code Redemption</strong>.</li>
      <li>Enter or paste the exact string (codes are strictly case-sensitive; do not use unofficial third-party redemption sites).</li>
      <li>Open your in-game <strong>Mailbox</strong> on the same character and server to claim delivered items before mail expiry.</li></ol>
    </section>
    <section id="homeland-codes"><h2>Gift codes vs. Homeland Blueprint &amp; Combo codes</h2>
      <InfoPanel title="Do not enter Homeland build codes in Gift Code Redemption" rows={[
        ["Promotional Gift Codes", "Entered in Settings → Account → Gift Code Redemption for Glimmer, Credits, Growth Flowers and Aniipods."],
        ["Homeland Blueprint Codes", "Used inside Home Design to import complete player-built homestead layouts—entering them in Gift Code Redemption returns an invalid-code error."],
        ["Combo / Set Codes", "Used via the Home Design Import Set tool to place pre-arranged furniture clusters around your RV."],
      ]} />
    </section>
    <section id="not-working"><h2>If redemption fails</h2>
      <InfoPanel title="Match the error to the next step" rows={[
        ["Invalid string", "Copy from the original announcement; check spaces and similar-looking characters. If no original source can be found, stop rather than trying lists of guesses."],
        ["Expired or ineligible", "Compare the published deadline and timezone, account history, server and platform. Changing device does not establish campaign eligibility."],
        ["Already used", "Check the original account and character. Do not assume a one-time reward can be repeated on another platform."],
        ["Accepted but no item", "Check the campaign's stated delivery period and mail. Save the acceptance message, campaign URL, platform, server and time for official support."],
      ]} />
      <p>For account or delivery problems, contact <a href="mailto:support_en@aniimo.com">support_en@aniimo.com</a>, published in the official PC/console FAQ. Never include passwords, recovery codes or payment-card details.</p>
    </section>
    <h2>What we require before adding a code</h2>
    <p>A published entry needs the exact string, original source, reward description and stated restrictions. An official announcement confirms what was offered; a successful redemption would only confirm that specific account, client and time. Neither proves that every player remains eligible.</p>
    <p>Do not install files, buy access keys or sign into unofficial sites to claim a code. A video title or community comment alone does not establish that a string works.</p>
    <FaqBlock items={faqs.codes} />
    <LinkGroup title="Sources and next steps" items={[
      ["Official Aniimo website", officialLinks.website, "Find announcements and campaign links at their original source."],
      ["Official PC and console support FAQ", officialLinks.pcConsoleSupport, "September 14 account, server and purchase-delivery rules; reviewed November 30."],
      ["Campaign rewards and missing items", "/rewards/", "Distinguish codes from reservation, mail and store purchases."],
      ["Report a supported correction", "/contact/", "Send the original announcement URL and the exact field that needs changing."],
    ]} navigate={navigate} />
  </section>;
}

export function RewardsPage({ navigate }) {
  return <section id="rewards" className="section sources-band">
    <SectionTitle as="h1" icon={<Gift />} kicker="Rewards" title="Aniimo Rewards: Eligibility, Accounts and Missing Items" />
    <p className="section-copy">Identify the campaign before troubleshooting a missing item. Reservation rewards, event claims, console purchases and redeem codes have different conditions. An old reward announcement does not prove that new players can claim it today.</p>
    <CurrentGuides navigate={navigate} rewards />
    <section id="claim-checklist"><h2>Check these details before changing accounts</h2>
      <ol><li>Save the original campaign URL and confirm its eligibility, participation period, claim deadline and server timezone.</li>
      <li>Check which Aniimo Pass, platform account, server and character participated. Different servers have independent progress even when the account is the same.</li>
      <li>Use the delivery method specified in the rules: a reservation webpage, in-game event, mail or purchasing console. Do not assume there is a redeem string.</li>
      <li>Record the result, relevant mail and time. If the published delivery period has passed, send the evidence to official support.</li></ol>
    </section>
    <section id="console-purchases"><h2>Console purchase rewards have an extra claim step</h2>
      <p>The official PC/console FAQ, published September 14 and reviewed November 30, says console pre-order pack items are sent by mail to the first character created with the purchasing console account. The player must first log in on that console to claim them. Linking accounts alone does not perform this claim.</p>
      <p>After linking, items can be used across platforms on the same server. This explains the historical purchase-delivery rule; it does not establish that a pre-order pack is still sold or that a new purchase qualifies.</p>
      <InfoPanel title="Account-linking distinction" rows={[
        ["Console first login", "The FAQ allows linking an existing Aniimo Pass only through the first-login popup. Skipping creates a new Pass that cannot later be linked to the existing one under the documented rule."],
        ["Steam beta account", "The FAQ describes a later in-game Email Link option if the initial Steam beta-account prompt was skipped. Do not apply this Steam exception to console accounts."],
        ["PSN server", "PSN region determines server assignment. Check that it matches the server containing your existing character before linking."],
      ]} />
    </section>
    <section id="historical-rewards"><h2>Historical launch rewards: Junior Wayfarer, Susuta egg and milestones</h2>
      <p>These names belong to the original registration and launch campaigns. They are retained here to help identify an older claim, rather than presented as current offers. A listed milestone or pictured egg does not establish your eligibility, a remaining claim window or a universal redemption code.</p>
      <p>If you participated, locate the original rules and use the participating account and server. If the original claim period is unclear, ask support with the campaign name and participation evidence before creating another account or expecting a replacement item.</p>
    </section>
    <section id="missing-reward"><h2>What to send when an item is missing</h2>
      <p>Send the campaign URL, item name, platform, server, character identifier requested by support, participation or purchase time, exact error and a redacted screenshot to <a href="mailto:support_en@aniimo.com">support_en@aniimo.com</a>. Include a purchase receipt only through the official support process and conceal unrelated personal information.</p>
      <p>For a website correction, use our <a href="/contact/">editorial contact</a>. Aniimo.games cannot access game accounts or issue rewards.</p>
    </section>
    <LinkGroup title="Original rules and related help" items={[
      ["Official PC and console FAQ", officialLinks.pcConsoleSupport, "Dated source for account linking, server boundaries and console purchase delivery."],
      ["Season 2 reservation", "/guides/aniimo-season-2/", "Read the recorded reservation rules and distinguish the upcoming season from current-client content."],
      ["Official announcements", officialLinks.website, "Check the campaign's own participation and claim terms."],
      ["Redeem-code help", "/codes/", "Code verification and error checks, separate from campaign rewards."],
    ]} navigate={navigate} />
  </section>;
}

export function DownloadPage({ navigate }) {
  const [device, setDevice] = useState("PC");
  const deviceOptions = ["PC", "PS5", "Xbox", "iOS", "Android"];
  const platformAnswers = [
    ["PC", "Available", "Steam and Epic Games Store", "/platforms/steam/"],
    ["PS5", "Available", "Official PlayStation 5 listing", "/platforms/ps5/"],
    ["Xbox", "Available", "Official Xbox listing", "/platforms/xbox/"],
    ["iPhone and iPad", "Available", "Official App Store listing", "/platforms/ios/"],
    ["Android", "Available", "Official Google Play listing", "/platforms/android/"],
    ["Nintendo Switch", "Not confirmed", "No official Switch or Switch 2 listing is tracked", "/compare/is-aniimo-on-switch/"],
    ["PS4", "Not confirmed", "PS5 is tracked; no official PS4 listing is confirmed", "/topics/aniimo-ps4/"],
  ];
  const deviceConfig = {
    PC: { stores: ["Steam", "Epic Games Store"], title: "PC is live", note: "Install through Steam or Epic Games Store. Check the official store page for the current client and PC requirements." },
    PS5: { stores: ["PlayStation 5"], title: "PS5 is live", note: "Install through the official PlayStation listing. Your PSN region determines the server assignment." },
    Xbox: { stores: ["Xbox"], title: "Xbox is live", note: "Install through the official Xbox listing and use the current store page for regional access details." },
    iOS: { stores: ["App Store"], title: "iOS is live", note: "Use the official App Store listing. Check your country, account and device before treating a missing install button as an outage." },
    Android: { stores: ["Google Play"], title: "Android is live", note: "Use the official Google Play listing. Check your country, account and device; avoid APK mirrors." },
  };
  const selectedDevice = deviceConfig[device];
  const visiblePlatforms = platforms.filter((item) => selectedDevice.stores.includes(item.name));
  return (
        <section id="download" className="section split-section download-band">
          <div>
            <SectionTitle as="h1" icon={<Download />} kicker="Platforms" title="Choose Your Official Download" />
            <p className="section-copy">
              Pick your device first. This page shows the official path, current status and the
              next check for that platform.
            </p>
            <section className="platform-answer-matrix" aria-label="Aniimo platform availability">
              <div>
                <span className="eyebrow">Platform answer</span>
                <h2>Where can you play Aniimo?</h2>
                <p>Use a confirmed storefront when one is listed. Switch and PS4 are not presented as available until an official listing confirms them.</p>
              </div>
              <div className="platform-answer-list">
                {platformAnswers.map(([platform, status, detail, href]) => <a key={platform} href={href} onClick={(event) => href.startsWith("/") && navigate(event, href)}><span><strong>{platform}</strong><small>{detail}</small></span><span className={status === "Available" ? "availability confirmed" : "availability watchlist"}>{status}</span></a>)}
              </div>
            </section>
            <EvidenceCard conclusion={selectedDevice.title} status="Verified" source={officialLinks.website} checked={sourceLastChecked} next={selectedDevice.note} />
            <InfoPanel title={selectedDevice.title} rows={[["Official path", selectedDevice.stores.join(" or ")], ["Current guidance", selectedDevice.note], ["Account rule", "Use the Aniimo account and server you intend to keep. PC and mobile share data with the same Aniimo account; different servers are independent."]]} />
            <div className="device-picker device-decision-picker" role="group" aria-label="Choose your platform">{deviceOptions.map((item) => <button key={item} type="button" className={device === item ? "active" : ""} onClick={() => setDevice(item)}>{item}</button>)}</div>
            <div className="platform-list platform-decision-list">
              {visiblePlatforms.map((item) => (
                <article key={item.name} className="platform-card">
                  <div>
                    <h3>{item.name}</h3>
                    <p className="platform-action">{item.action}</p>
                    <p>{item.note}</p>
                    <a className="primary-action" href={item.url} target="_blank" rel="noreferrer">Open official {item.name} <ChevronRight size={16} /></a>
                  </div>
                  <div><StatusBadge status={platformStatusByName[item.name]?.status || item.status} /><p className="small">Checked {item.lastChecked}</p></div>
                </article>
              ))}
            </div>
            <InfoPanel title="Wishlist or install?" rows={[["Play now", "Use the live official store’s play, get or install option for your supported device and country."], ["Save a listing", "A wishlist or saved-store entry tracks interest; it does not install the game or link your Aniimo account."], ["Claim a reward", "Check the original campaign eligibility and claim window. Wishlisting does not establish a reward entitlement."]]} />
            <details className="download-details">
              <summary>More platform, reward and troubleshooting details</summary>
              <InfoPanel title="Page Status" rows={[["Last reviewed", sourceLastChecked], ["Platform status", "PC, consoles and mobile are live; mobile storefront visibility can vary by country and device."], ["Safe install path", "Use the official website and platform stores only."]]} />
            <InfoPanel title="Mobile Search Answer" rows={[["Android", "Check the official Google Play listing by country and device"], ["iOS", "Check the official App Store listing by country and device"], ["Date", releaseInfo.mobile], ["Safety", "Use official stores only; avoid APK mirrors"]]} />
            <p className="section-copy download-answer">For Aniimo game download searches, use the official store links below. There is no safe reason to use an APK mirror or torrent.</p>
            <div className="answer-strip download-answer-strip" aria-label="Download quick answers">
              <div><strong>PC</strong><span>Steam and Epic paths</span></div>
              <div><strong>Console</strong><span>PS5 and Xbox listings</span></div>
              <div><strong>Mobile</strong><span>App Store and Google Play</span></div>
            </div>

            <LinkGroup title="Official download guides" items={[["Aniimo Mobile Download", "/platforms/mobile/", "Check iOS and Android store availability."], ["Aniimo Steam Download", "/platforms/steam/", "Open the official PC storefront path."], ["Aniimo Android Download", "/platforms/android/", "Check Google Play and APK safety guidance."], ["Aniimo Release Date", "/release-date/", "Compare PC, console and mobile dates."]]} navigate={navigate} />
            <div className="hero-actions section-actions mobile-store-actions">
              <a className="primary-action" href="/platforms/mobile/" onClick={(event) => navigate(event, "/platforms/mobile/")}><Download size={18} /> Open mobile store guide</a>
              <a className="secondary-action" href="/platforms/android/" onClick={(event) => navigate(event, "/platforms/android/")}><Search size={18} /> Android status</a>
            </div>
            <LaunchStatusPanel title="Platform Availability Status" entries={launchStatusEntries.filter((entry) => ["pc-console", "mobile", "server"].includes(entry.id))} />
            <SeoGuideBlock items={seoGuides.download} compact />
            <div className="date-grid">
              <InfoPanel title="Release Dates" rows={[["PC and consoles", releaseInfo.pcConsole], ["Mobile", releaseInfo.mobile], ["Closed beta", releaseInfo.closedBeta], ["Beta signup deadline", releaseInfo.betaSignupDeadline]]} />
            </div>
            <EvidenceQueue queue={launchEvidenceQueues.download} />
            <LinkGroup title="Download Search Safety" items={[
              ["Android Google Play", "/platforms/android/", "Check Google Play availability and safe Android installation guidance."],
              ["Mobile App Stores", "/platforms/mobile/", "Check App Store, Google Play and mobile launch-window notes."],
              ["Portuguese Pre-Register", "/pt-br/aniimo-pre-registro/", "Answer Brazil pre-registro reward and storefront searches."],
              ["APK Safety", "/topics/aniimo-apk/", "Use official Android paths instead of APK mirrors."],
              ["Torrent Safety", "/topics/aniimo-torrent/", "Avoid unofficial installers and reposted clients."],
              ["Official Website", "/topics/aniimo-official-website/", "Find verified site, Wiki and storefront links."],
              ["Region Availability", "/troubleshooting/aniimo-region-availability/", "Check account, country and storefront availability."],
              ["Download Not Available", "/troubleshooting/aniimo-download-not-available/", "Troubleshoot missing install buttons or delayed store rollout."],
            ]} navigate={navigate} />
            <LinkGroup title="Platform Intent" items={[
              ["Steam Deck", "/topics/aniimo-steam-deck/", "Read the December Steam Deck compatibility update."],
              ["Game Pass", "/topics/aniimo-game-pass/", "Separate Xbox availability from Game Pass catalog claims."],
              ["PS4", "/topics/aniimo-ps4/", "Answer PS4 searches while PlayStation tracking stays PS5-focused."],
              ["Nintendo Switch", "/compare/is-aniimo-on-switch/", "Check the explicit Switch and Switch 2 availability status."],
              ["Crossplay", "/compare/aniimo-crossplay/", "Track crossplay, cross-save and account-linking questions."],
            ]} navigate={navigate} />
            <EditorialBlock title="Download Checklist" items={editorialGuides.download} />
            <FaqBlock items={faqs.download} />
            </details>
          </div>
        </section>
  );
}

export function ReleaseDatePage() {
  return (
    <section id="release-date" className="section split-section download-band">
      <div>
        <SectionTitle as="h1" icon={<CalendarDays />} kicker="Launch" title="Aniimo Release Date" />
        <p className="section-copy">{releaseInfo.note}</p>
        <SeoGuideBlock items={seoGuides.release} compact />
        <InfoPanel title="Official Timeline" rows={[["PC and consoles", releaseInfo.pcConsole], ["Mobile", releaseInfo.mobile], ["Closed beta", releaseInfo.closedBeta], ["Beta signup deadline", releaseInfo.betaSignupDeadline], ["Timezone note", releaseInfo.timezoneNote], ["Source", releaseInfo.source]]} />
        <InfoPanel title="Release Questions" rows={[
          ["when does Aniimo come out", "Answered by the official PC, console and mobile date split."],
          ["Aniimo date de sortie", "French searchers can use the localized release page."],
          ["wann kommt Aniimo raus", "German searchers can use the localized release page."],
          ["Aniimo PS5 release date", "Console date is tracked with platform-specific storefront timing still pending."],
          ["Aniimo Xbox release date", "Xbox date uses the console launch window until storefront timing is verified."],
        ]} />
        <EditorialBlock title="Release Notes" items={editorialGuides.release} />
        <div className="hero-actions section-actions">
          <a className="secondary-action" href="/fr/aniimo-date-de-sortie/" onClick={(event) => navigate(event, "/fr/aniimo-date-de-sortie/")}><Search size={18} /> Date de sortie</a>
          <a className="secondary-action" href="/de/wann-kommt-aniimo/" onClick={(event) => navigate(event, "/de/wann-kommt-aniimo/")}><Search size={18} /> Wann kommt Aniimo</a>
          <a className="secondary-action" href="/pt-br/aniimo-data-de-lancamento/" onClick={(event) => navigate(event, "/pt-br/aniimo-data-de-lancamento/")}><Search size={18} /> Data de lancamento</a>
          <a className="secondary-action" href="/es/aniimo-fecha-de-lanzamiento/" onClick={(event) => navigate(event, "/es/aniimo-fecha-de-lanzamiento/")}><Search size={18} /> Fecha de lanzamiento</a>
        </div>
      </div>
      <div className="timeline-list">
        {releaseInfo.timeline.map(([date, label]) => (
          <article className="update-item" key={date}>
            <time>{date}</time>
            <div>
              <h3>{label}</h3>
              <p>{date > "2026-09-20" ? "Upcoming official milestone." : "Past official milestone."}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function BeginnerPage({ navigate }) {
  return (
        <section id="guides" className="section guide-band">
          <SectionTitle icon={<BookOpen />} kicker="Guide" title="Aniimo Beginner Guide: Start, Build and Progress" as="h1" />
      <FieldNotes path="/beginner-guide/" />
      <p className="section-copy">Start with the right account and server, learn catching and one useful Twine ability, then choose a party and activity for your current level. Use the steps below to avoid spending materials on a role or upgrade you cannot use yet.</p>
      <InfoPanel title="New player or returning for Season 2?" rows={[
        ["New account", "Confirm platform, account and server first. On a console’s first login, read the linking popup before continuing; a skipped existing-Pass link has a specific restriction."],
        ["Returning character", "Verify the original server and character before creating another. Resume the story and title gate relevant to your level rather than assuming a version change removed it."],
        ["Returning after December 10", "Restart the updated client, check your original server and read the current Season 2 entry requirements and known issues."],
        ["Choosing an activity today", "Check current level, title and the mode screen. The Team Mode collectible bonus and the historical fair PvP test have different entry and reward rules."],
        ["Deciding what to spend", "Read the recipient, terrain and resource conditions of your current party’s skills. A preview of new Aniimo does not establish which materials or items Season 2 requires."],
      ]} />
      <div className="hero-actions"><a className="secondary-action" href="/guides/aniimo-season-2/" onClick={event => navigate(event, "/guides/aniimo-season-2/")}>Season 2 deadlines and preparation</a><a className="secondary-action" href="/guides/aniimo-egg-heist-guide/" onClick={event => navigate(event, "/guides/aniimo-egg-heist-guide/")}>Choose an Egg Heist mode</a></div>
      <p className="small">Returning-player decisions revised December 1, 2026 using the November 27 season announcement and September 14 account FAQ. The linked season guide now includes resets and carry-over rules from the December 2 wrap-up, reviewed December 3. Exact new-region unlock gates still need their own source.</p>
      <InfoPanel title="Your next useful steps" rows={beginnerChecklist} />
      <div className="hero-actions"><a className="primary-action" href="/aniimo-first-hour-guide/" onClick={event => navigate(event, "/aniimo-first-hour-guide/")}>Starting today: first-hour steps</a><a className="secondary-action" href="/topics/aniimo-evolution-list/" onClick={event => navigate(event, "/topics/aniimo-evolution-list/")}>Stuck leveling: check the gate</a></div>
      <LinkGroup title="Start Playing" items={[
        ["First Hour Guide", "/aniimo-first-hour-guide/", "Follow a source-aware first-session checklist."],
        ["Catching Basics", "/how-to-catch-aniimo/", "Learn confirmed Aniipod and trap basics."],
        ["What Is Twine?", "/what-is-twine/", "Understand the core transformation-style system."],
        ["Account & Cross-Save", "/topics/aniimo-cross-save/", "Check the same-account and server rules."],
        ["Codes & Rewards", "/codes/", "Check official code status separately from campaign rewards."],
      ]} navigate={navigate} />
      <div className="guide-columns">
            {mechanics.map((item) => (
              <GuideItem key={item.title} title={item.title} text={item.text} />
            ))}
      </div>
      <EditorialBlock title="Wiki Workflow" items={editorialGuides.wiki} />
      <LinkGroup title="Choose your next problem" items={[["Travel ability", "/guides/aniimo-twine-guide/", "Compare flying, swimming, climbing and stamina limits."], ["Damage partner", "/roles/dps/", "Choose a trigger you can maintain."], ["BREAK partner", "/roles/break/", "Compare shields, Momentum and skill conditions."], ["Play alone", "/topics/aniimo-solo/", "Check level gates and manual claims."]]} navigate={navigate} />
      <LinkGroup title="Published rules behind this checklist" items={[["September 14 account FAQ", "https://aniimo.com/newslist/detail/100089", "Same-server progress and first-login console linking; re-read December 1."], ["October 27 systems notice", "https://aniimo.com/newslist/detail/100244", "Ascension, title caps, solo modes and reward delivery; re-read December 1."], ["November 27 Season 2 announcement", "https://www.aniimo.com/newslist/detail/100342", "Season date and reservation deadline; re-read December 1."]]} />
      <FaqBlock items={beginnerFaq} />
        </section>
  );
}

export function GuideSummary() {
  return (
    <section className="section sources-band">
      <SectionTitle icon={<BookOpen />} kicker="Wiki" title="Aniimo Guide Coverage" />
      <div className="guide-columns">
        {editorialGuides.wiki.map(([title, text]) => (
          <GuideItem key={title} title={title} text={text} />
        ))}
      </div>
    </section>
  );
}

export function StatusGuide() {
  return (
        <section className="section status-guide">
          <SectionTitle icon={<CheckCircle2 />} kicker="Trust" title="Official Data Notes" />
          <div className="status-grid">
            {Object.entries(statuses).map(([label, text]) => (
              <article key={label}>
                <StatusBadge status={label} />
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
  );
}

function RewardGrid() {
  const groups = [
    ["Pre-registration", launchRewards.filter((item) => /pre|junior|susuta/i.test(`${item.title} ${item.reward}`))],
    ["Milestones", launchRewards.filter((item) => /milestone|\d+M/i.test(`${item.title} ${item.reward}`))],
    ["Launch events", launchRewards.filter((item) => /launch event/i.test(item.title))],
  ];
  return (
    <div className="reward-groups">
      {groups.map(([label, items]) => <section className="reward-group" key={label}><h2>{label}</h2><div className="reward-grid">{items.map((item) => (
        <article className="reward-card" key={item.title}>
          <div>
            <h3>{item.title}</h3>
            <p>{item.reward}</p>
          </div>
          <StatusBadge status={item.status} />
        </article>))}</div></section>)}
    </div>
  );
}

function PlayerActionStatus({ navigate, focus = "code" }) {
  const irisalisEvent = liveUpdate.events.find((event) => event.name === "Legendary Journey: A Legendary Reunion");
  const codeAction = {
    title: "I have a redeem code",
    status: "Watchlist",
    answer: "Enter a string only after the official announcement or the current client confirms it. The current site does not mark a public code as official.",
    href: "/codes/",
    action: "Open redemption steps",
  };
  const rewardAction = {
    title: "A campaign reward is missing",
    status: "Confirmed",
    answer: "Check the same account, server, platform and in-game mail used for the campaign before changing accounts or reinstalling.",
    href: "/troubleshooting/aniimo-pre-registration-not-working/",
    action: "Resolve missing reward",
  };
  const actions = focus === "reward" ? [rewardAction, codeAction] : [codeAction, rewardAction];
  return (
    <section className="section compact-section" aria-label="Player reward actions">
      <SectionTitle icon={<CheckCircle2 />} kicker="Do this now" title="Choose the path that matches your situation" />
      <div className="detail-panels">
        {actions.map((item) => <article className="info-panel" key={item.title}><div className="info-panel-heading"><h2>{item.title}</h2><StatusBadge status={item.status} /></div><p>{item.answer}</p><a className="text-link" href={item.href} onClick={(event) => navigate(event, item.href)}>{item.action} <ChevronRight size={16} /></a></article>)}
        {irisalisEvent && <article className="info-panel"><div className="info-panel-heading"><h2>I want to revisit Legendary Journeys</h2><StatusBadge status={eventStatus(irisalisEvent)} /></div><p>{irisalisEvent.requirements} {irisalisEvent.detail}</p><a className="text-link" href="/events/" onClick={(event) => navigate(event, "/events/")}>Check event status <ChevronRight size={16} /></a></article>}
      </div>
    </section>
  );
}

function SeasonRolloverPanel() {
  return <section className="field-note" aria-label="Season 1 settlement checklist">
    <p className="eyebrow">Official December 2 wrap-up · reviewed December 3</p>
    <h2>Before Season 1 ends: claim Sim rewards and expiring mail</h2>
    <p>Unclaimed Holo-Battle Sim rewards become unavailable; previous-period Interlink rewards are mailed. Redeem wanted Stamp Shop and Homeland furniture stock before closing. Season 2 begins December 10 after maintenance.</p>
    <DecisionTable data={rolloverDeadlines} />
    <div className="hero-actions"><a className="secondary-action" href="/guides/aniimo-season-2/">Season 2 carry-over checklist</a><a className="secondary-action" href="/mechanics/egg-heist-rewards/">Eggs, boxes and rank resets</a><a className="text-link" href={rolloverSource} target="_blank" rel="noreferrer">Read official settlement notice</a></div>
  </section>;
}

export function UpdatesPage({ navigate, compact = false }) {
  return (
    <section className="section updates-band">
      <SectionTitle icon={<CalendarDays />} kicker="Current Game" title="Aniimo Updates, Events & Player Guides" as={compact ? "h2" : "h1"} />
      {!compact && <CurrentGuides navigate={navigate} compact />}
      <p className="section-copy">Season 2 Part I is live: review Egg Heist tide mechanics, Home facility locks, the updated Aniipod Ultra guarantee and December 10 known issues.{compact ? "" : " The site changelog and source-monitoring detail remain below for readers who need them."}</p>
      <FieldNotes path="/updates/" />
      <section className="current-update-callout" aria-label="Current Aniimo update">
        <div>
          <span className="eyebrow">Current update</span>
          <h2>{currentPatch.title}</h2>
          <p>{currentPatch.summary}</p>
          <a className="primary-action" href={currentPatch.source} target="_blank" rel="noreferrer"><CalendarDays size={18} /> Read official patch notes</a>
        </div>
        <dl>
          <div><dt>Scheduled update</dt><dd>{currentPatch.date}</dd></div><div><dt>Notice published</dt><dd>{currentPatch.published}</dd></div><div><dt>Source checked</dt><dd>{currentPatch.checked}</dd></div>
          <div><dt>Start here</dt><dd>Restart the client, then check events or current issues.</dd></div>
          <div><dt>Player impact</dt><dd>Four new areas, 69 Aniimo, Egg Heist, Home and platform changes are covered in the current notes.</dd></div>
        </dl>
      </section>
      <LinkGroup title="Latest official announcements" items={newsTopics.filter((topic) => topic.checked).map((topic) => [topic.title, newsTopicPath(topic), topic.summary])} navigate={navigate} />
      {compact ? (
        <a className="section-more" href="/updates/" onClick={(event) => navigate?.(event, "/updates/")}>
          View all updates &amp; changelog <ChevronRight size={17} />
        </a>
      ) : (
        <>
          <div className="site-index-grid player-update-links">
        <LinkGroup title="Play Now" items={[["Current Events", "/events/", "Check active event requirements, time windows and official details."], ["Known Issues", "/troubleshooting/aniimo-known-issues/", "Check current login, loading, reward and platform fixes."], ["Official Download", "/download/", "Open the right official store for your device."], ["Map and Locations", "/map/", "Find a region guide and use a source-labeled route workflow."]]} />
        <LinkGroup title="Track the Game" items={[["Official News", "/updates/official-news/", "Review official announcements and affected guides."], ["Source Archive", "/source-archive/", "See the primary sources used for current claims."], ["Site Changelog", "/updates/site-changelog/", "Review material Aniimo.games updates."], ["Known Issues", "/troubleshooting/aniimo-known-issues/", "Check current login, loading and reward fixes."]]} />
      </div>
      <InfoPanel title="Current data snapshot" rows={[["Last source check", sourceLastChecked], ["Public Aniimo tracked", `${aniimo.length} entries`], ["Regions tracked", `${regions.length} regions`], ["Data policy", "Unverified balance, routes and coordinates remain clearly labeled."]]}/>
      <div className="freshness-grid">
        {freshnessPages.map((item) => (
          <article className="freshness-card" key={item.slug}>
            <p>{item.sourceType}</p>
            <h3>{item.title}</h3>
            <span>{item.description}</span>
            <a className="text-link" href={freshnessPagePath(item)}>
              Open tracker <ChevronRight size={16} />
            </a>
          </article>
        ))}
      </div>
      <div className="table-shell freshness-table">
        <table>
          <thead>
            <tr>
              <th>Watchlist</th>
              <th>Check</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {freshnessWatchlist.map(([label, check, action]) => (
              <tr key={label}>
                <td>{label}</td>
                <td>{check}</td>
                <td>{action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="table-shell freshness-table">
        <table>
          <thead>
            <tr>
              <th>Update Type</th>
              <th>Pages to Refresh</th>
              <th>Evidence Needed</th>
            </tr>
          </thead>
          <tbody>
            {updateWorkflowMatrix.map(([type, pages, evidence]) => (
              <tr key={type}>
                <td>{type}</td>
                <td>{pages}</td>
                <td>{evidence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="table-shell freshness-table">
        <table>
          <thead>
            <tr>
              <th>Social Topic</th>
              <th>Observed Signal</th>
              <th>Next Content</th>
            </tr>
          </thead>
          <tbody>
            {socialDiscussionResearch.map((item) => (
              <tr key={item.topic}>
                <td>{item.topic}</td>
                <td>{item.signals}</td>
                <td>{item.contentOpportunity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="update-list">
        {updates.map((item) => (
          <article key={`${item.date}-${item.title}`} className="update-item">
            <time>{item.date}</time>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </div>
        </>
      )}
    </section>
  );
}

function SeasonPlanningPanel() {
  return <section className="field-note" aria-label="Season 2 session priorities">
    <p className="eyebrow">December 3 official preview · reviewed December 4</p>
    <h2>Choose your next session by the opening date</h2>
    <InfoPanel title="Before and after the December 10 update" rows={[
      ["Before settlement", "Claim Holo-Battle Sim rewards, inspect expiring mail and redeem wanted seasonal stock. Use the server-specific cutoff below."],
      ["After December 10 maintenance", "Check Field Research: Investigate the Anomaly, labeled a Weekly Event. Its reset hour, end date and task rewards have not been published."],
      ["December 14–20", "Prismana Scrubbit: Rosy Mirelands / Nimbus Fields. Check the event form; Basic and Rainfall habitat records are separate."],
      ["From December 18", "A Legendary Reunion and Tempestra’s Legendary Journey are separate entries, both announced through March 3. Inspect each event’s requirements."],
      ["Later Vein Abundance phases", "Jartillary December 21–27; Stashix December 28–January 3; Stromp January 4–10. Do not plan these as opening-day claims."],
    ]} />
    <p>These are preview dates, with no exact opening hours or time zone supplied. Maintenance completion and the updated client determine actual access.</p>
    <div className="hero-actions"><a className="secondary-action" href="/guides/aniimo-prismatic-energy/">Prismana dates and paired areas</a><a className="secondary-action" href="/aniimo/scrubbit/">Scrubbit form comparison</a><a className="text-link" href="https://www.aniimo.com/newslist/detail/100372" target="_blank" rel="noreferrer">Official December 3 preview</a></div>
  </section>;
}

export function EventsPage({ navigate }) {
  const [server, setServer] = useState("Apac");
  const status = (event) => eventStatus(event, new Date(), server);
  const schedule = (event) => eventSchedule(event, server);
  const eventOrder = { Active: 0, "Check in client": 1, Upcoming: 2, "Closed this week": 3, Ended: 4 };
  const orderedEvents = liveUpdate.events.filter((event) => !event.archived).sort((left, right) => eventOrder[status(left)] - eventOrder[status(right)] || new Date(left.startsAt || left.startDate) - new Date(right.startsAt || right.startDate));
  const activeEvents = orderedEvents.filter((event) => status(event) === "Active");
  const upcomingEvents = orderedEvents.filter((event) => status(event) === "Upcoming");
  return (
    <section className="section updates-band">
      <SectionTitle as="h1" icon={<CalendarDays />} kicker="Official sources" title="Aniimo events: current windows and what to check" />
      <p className="section-copy">Season 2 Part I opens four Whisperwake Isles areas and new Home, Legendary and collection activities. Choose your server for its published event windows. Scheduled availability still requires your character to meet the entry conditions.</p>
      <FieldNotes path="/events/" />
      <label className="filter-label">Event server<select value={server} onChange={(event) => setServer(event.target.value)}>{eventServers.map((name) => <option key={name} value={name}>{name === "Apac" ? "APAC (UTC+8)" : name === "Europe" ? "Europe (UTC+0)" : "Americas (UTC-4)"}</option>)}</select></label>
      <AnswerStatus status="Confirmed" checked={seasonTwoReviewed} sourceType="Official December 8 Season 2 update notice" next="Recheck the official notice after maintenance or before publishing changed event times, eligibility or rewards." />
      <FreshnessNotice subject="Season 2 event schedule" checked={seasonTwoReviewed} sourceType="official update and known-issue notices" message="The published windows use each server's stated time zone. Permanent activities and mode-opening checks are listed separately from limited-time events." />
      <div className="detail-panels">
        <InfoPanel title="Recorded Current Update" rows={[["Update", liveUpdate.title], ["Notice published", liveUpdate.published], ["Update date", liveUpdate.date], ["Time standard", "Choose APAC, Europe or Americas above; records without regional windows retain their recorded schedule."], ["Mobile", "The December update reduces the mobile package and improves downloads. Check the current store and device requirements before updating."]]} />
        <InfoPanel title="Last Recorded Resource Update" rows={[["Patch", `${currentPatch.title} (${currentPatch.date})`], ["Player action", currentPatch.summary], ["Eligibility", currentPatch.eligibility]]} />
      </div>
      <IrisalisJourneyPanel navigate={navigate} />
      <div className="event-summary-grid">
        <article>
          <span className="eyebrow">Active now</span>
          <strong>{activeEvents.length}</strong>
          <p>{activeEvents.map((event) => event.name).join(" · ")}</p>
        </article>
        <article>
          <span className="eyebrow">Up next</span>
          <strong>{upcomingEvents.length || "-"}</strong>
          <p>{upcomingEvents.length ? upcomingEvents.map((event) => `${event.name}: ${schedule(event)}`).join(" · ") : "No upcoming event window is currently listed."}</p>
        </article>
      </div>
      <div className="table-shell freshness-table">
        <table>
          <thead><tr><th>Event</th><th>Status</th><th>Schedule</th><th>Requirements</th><th>Official details</th></tr></thead>
          <tbody>{orderedEvents.filter((event) => status(event) !== "Ended").map((event) => <tr key={event.name}><td>{event.name}</td><td><StatusBadge status={status(event)} /></td><td>{schedule(event)}</td><td>{event.requirements}</td><td>{event.detail} <a href={event.source} target="_blank" rel="noreferrer">Source</a>{event.checked && <small> Reviewed {event.checked}</small>}</td></tr>)}</tbody>
        </table>
      </div>
      <details className="event-archive"><summary>Past event windows ({orderedEvents.filter((event) => status(event) === "Ended").length})</summary>{orderedEvents.filter((event) => status(event) === "Ended").map((event) => <article key={event.name}><h3>{event.name}</h3><p>{schedule(event)}</p><p>{event.detail}</p><a href={event.source} target="_blank" rel="noreferrer">Historical official notice</a></article>)}</details>
      <details className="event-archive"><summary>Earlier season schedules requiring a current-client check ({liveUpdate.events.filter((event) => event.archived).length})</summary>{liveUpdate.events.filter((event) => event.archived).map((event) => <article key={event.name}><h3>{event.name}</h3><p>{eventSchedule(event)}</p><p>{event.detail}</p><p>The original notice gave no end time; this historical schedule is not a current availability claim.</p><a href={event.source} target="_blank" rel="noreferrer">Historical source</a></article>)}</details>
      <SeoGuideBlock items={[
        { title: "Use official timing", body: "Each activity lists its own time precision. Dates without a source time zone need a client check, not an exact countdown. Recurring activities can be closed between weekly windows." },
        { title: "Keep event facts narrow", body: "This page records official dates, entry requirements and publicly stated details. Drop rates, optimal routes, team builds and economy advice need current-client evidence before publication." },
        { title: "What to do if an event is unavailable", body: "Restart after the December 10 update, then check your character requirement, server, local storefront version and the official notice before relying on community screenshots or workaround guides." },
      ]} />
      <div className="hero-actions section-actions">
        <a className="primary-action" href={liveUpdate.source} target="_blank" rel="noreferrer"><Search size={18} /> Check official update</a>
        <a className="secondary-action" href={currentPatch.source} target="_blank" rel="noreferrer"><Download size={18} /> Check latest update</a>
        <a className="secondary-action" href="/mechanics/tempestra-legendary-journey/" onClick={(event) => navigate(event, "/mechanics/tempestra-legendary-journey/")}><Sparkles size={18} /> Tempestra journey guide</a>
        <a className="secondary-action" href="/mechanics/starfrost-wishes-event/" onClick={(event) => navigate(event, "/mechanics/starfrost-wishes-event/")}><Gift size={18} /> Starfrost Wishes guide</a>
        <a className="secondary-action" href="/weekly-plan/" onClick={(event) => navigate(event, "/weekly-plan/")}><CalendarDays size={18} /> Open weekly plan</a>
        <a className="secondary-action" href="/launch-day/" onClick={(event) => navigate(event, "/launch-day/")}><CheckCircle2 size={18} /> Open launch support</a>
      </div>
    </section>
  );
}

export function WeeklyPlanPage({ navigate }) {
  const [server, setServer] = useState("Apac");
  const repeatableNames = new Set(["Field Research: Investigate the Anomaly", "Legendary Journey: A Legendary Reunion", "Operation: Egg Heist — Season 2"]);
  const activeEvents = liveUpdate.events.filter((event) => !event.archived && eventStatus(event, new Date(), server) === "Active");
  const repeatableEvents = liveUpdate.events.filter((event) => repeatableNames.has(event.name));
  return (
    <section className="section updates-band">
      <SectionTitle as="h1" icon={<CalendarDays />} kicker="Current week" title="Plan your next useful Aniimo session" />
      <p className="section-copy">This page turns the current official event schedule into a short planning checklist. It does not invent daily tasks, reward quantities or reset rules that still require current-client verification.</p>
      <FieldNotes path="/weekly-plan/" />
      <label className="filter-label">Event server<select value={server} onChange={(event) => setServer(event.target.value)}>{eventServers.map((name) => <option key={name} value={name}>{name === "Apac" ? "APAC (UTC+8)" : name === "Europe" ? "Europe (UTC+0)" : "Americas (UTC-4)"}</option>)}</select></label>
      <AnswerStatus status="Confirmed" checked={seasonTwoReviewed} sourceType="Official Season 2 event notice" next="Check the current client before relying on a requirement, reset timing or availability state." />
      <FreshnessNotice subject="Weekly plan" checked={seasonTwoReviewed} sourceType="official event notices" message="Choose the server for its published schedule. Rewards, phase availability and entry gates still require the current client." />
      <section className="event-summary-grid" aria-label="Weekly activity counts"><article><span className="eyebrow">Active windows</span><strong>{activeEvents.length}</strong><p>Current time-window activities listed by the official update.</p></article><article><span className="eyebrow">Repeatable focus</span><strong>{repeatableEvents.length}</strong><p>Legendary Reunion, Field Research and Egg Heist are tracked separately from one-off windows.</p></article></section>
      <section className="section compact-section" aria-label="Repeatable activity plan"><SectionTitle icon={<Compass />} kicker="Start here" title="Choose one repeatable goal before opening a map" /><div className="detail-panels">{repeatableEvents.map((event) => <article className="info-panel" key={event.name}><div className="info-panel-heading"><h2>{event.name}</h2><StatusBadge status={eventStatus(event, new Date(), server)} /></div><p>{event.detail}</p><dl><div><dt>Requirement</dt><dd>{event.requirements}</dd></div><div><dt>Schedule</dt><dd>{eventSchedule(event, server)}</dd></div></dl><a className="text-link" href={event.source} target="_blank" rel="noreferrer">Official details <ChevronRight size={16} /></a></article>)}</div></section>
      <section className="section compact-section" aria-label="Current limited time events"><SectionTitle icon={<Sparkles />} kicker="Time-limited" title="Check these windows before they end" /><div className="detail-panels">{activeEvents.filter((event) => !repeatableNames.has(event.name)).map((event) => <article className="info-panel" key={event.name}><div className="info-panel-heading"><h2>{event.name}</h2><StatusBadge status={eventStatus(event, new Date(), server)} /></div><p>{event.detail}</p><p className="small"><strong>Requirement:</strong> {event.requirements}</p><p className="small"><strong>Window:</strong> {eventSchedule(event, server)}</p></article>)}</div></section>
      <InfoPanel title="Before You Finish a Session" rows={[["Update check", "Restart the client after the December 10 season update, then retry a repeatable issue before reporting it."], ["New-region check", "Confirm the Whisperwake Isles story or account requirement in the current client before planning a route."], ["PvP check", "Egg Heist PvP and 1v1 Spar have separate rules; verify opening windows, lineup and eligibility in the mode screen."], ["Progress proof", "Record platform, server, client version and a screenshot when an eligibility or reward state differs from the official notice."], ["Map objective", "For exploration, pick one creature or resource objective and use the matching region guide instead of opening every marker layer."], ["No claimed reset", "Daily and weekly reset hours, caps and reward quantities stay out of this plan unless confirmed in the live client or an official update."]]} />
      <div className="hero-actions section-actions"><a className="primary-action" href="/events/" onClick={(event) => navigate(event, "/events/")}><CalendarDays size={18} /> Full event schedule</a><a className="secondary-action" href="/map/" onClick={(event) => navigate(event, "/map/")}><Map size={18} /> Pick a region route</a><a className="secondary-action" href="/troubleshooting/aniimo-known-issues/" onClick={(event) => navigate(event, "/troubleshooting/aniimo-known-issues/")}><CheckCircle2 size={18} /> Resolve an issue</a></div>
    </section>
  );
}

function IrisalisJourneyPanel({ navigate }) {
  const event = liveUpdate.events.find((item) => item.name === "Legendary Journey: A Legendary Reunion");
  if (!event) return null;
  return (
    <section className="location-answer" aria-label="Returning Legendary Journeys">
      <div>
        <span className="eyebrow">Legendary Reunion</span>
        <h2>Check the current Legendary Journey before planning a route.</h2>
        <p>{event.detail}</p>
      </div>
      <div className="location-answer-status">
        <StatusBadge status={eventStatus(event)} />
        <span>{eventSchedule(event)}</span>
        <span>{event.requirements}</span>
        <a className="text-link" href={event.source} target="_blank" rel="noreferrer">Official event details <ChevronRight size={16} /></a>
      </div>
      <div className="hero-actions section-actions">
        <a className="primary-action" href={event.source} target="_blank" rel="noreferrer"><Sparkles size={18} /> Open official reunion details</a>
        <a className="secondary-action" href="/codes/" onClick={(eventClick) => navigate(eventClick, "/codes/")}><Gift size={18} /> Check rewards and codes</a>
      </div>
    </section>
  );
}

export function FreshnessPage({ topic, navigate }) {
  const siteLog = topic.slug === "site-changelog";
  return (
    <section className="section updates-band">
      <SectionTitle icon={<CalendarDays />} kicker={siteLog ? "Site releases" : "Published game updates"} title={topic.title} as="h1" />
      <p className="section-copy">{topic.intro}</p>
      {topic.slug !== "site-changelog" && <FieldNotes path={`/updates/${topic.slug}/`} />}
      <p className="small">Reviewed {topic.checked || sourceLastChecked}. {siteLog ? "These entries describe published Aniimo.games changes." : "Published notices are linked below; device behavior and live availability have not been independently tested."}</p>
      <div className="guide-list">
        {topic.points.map(([title, text]) => <GuideItem key={title} title={title} text={text} />)}
      </div>
      {topic.links?.length > 0 && <LinkGroup title={siteLog ? "Published releases and updated guides" : "Sources and related guides"} items={topic.links} navigate={navigate} />}
      <FaqBlock items={topic.faq} />
      <div className="hero-actions section-actions">
        <a className="primary-action" href="/updates/" onClick={(event) => navigate(event, "/updates/")}><CalendarDays size={18} />Back to Update Log</a>
        <a className="secondary-action" href={topic.source} target="_blank" rel="noreferrer"><Search size={18} />{siteLog ? "Published Release History" : "Read Official Notice"}</a>
      </div>
    </section>
  );
}

function ControllerTroubleshootingFlow({ navigate }) {
  return (
    <section className="section compact-section" aria-label="Controller troubleshooting flow">
      <SectionTitle icon={<CheckCircle2 />} kicker="Fix input" title="Follow the path for your platform" />
      <div className="detail-panels">
        <article className="info-panel"><div className="info-panel-heading"><h2>Steam PC: prompts or input do not work</h2><StatusBadge status="Confirmed" /></div><ol className="inline-list"><li>Open Steam Library, select Aniimo, then Manage and Properties.</li><li>Open Controller and set Steam Input to Disable Steam Input.</li><li>Restart Aniimo and retest native controller input.</li></ol><p className="small">This is the official Steam troubleshooting path. Do not assume it applies to console, mobile or Steam Deck.</p></article>
        <article className="info-panel"><div className="info-panel-heading"><h2>Reward progress button does not respond</h2><StatusBadge status="Confirmed" /></div><ol className="inline-list"><li>Restart the client to load the latest resource update.</li><li>Retry the progress-bar reward claim with the current client.</li><li>If it repeats, record platform, controller model, connection type, client version and time.</li></ol><p className="small">The official update history includes controller reward-claiming and Home controller improvements; check the current client before reporting a repeatable issue.</p></article>
        <article className="info-panel"><div className="info-panel-heading"><h2>Console, mobile or Steam Deck</h2><StatusBadge status="Watchlist" /></div><p>Keep these paths separate from Steam PC. The official chart lists Bluetooth PS5/Xbox controllers on mobile, with model and OS restrictions in the guide above. The December update states Steam Deck compatibility verification and adds DualSense motion-control flight; device performance still needs separate testing.</p><a className="text-link" href="/troubleshooting/aniimo-known-issues/" onClick={(event) => navigate(event, "/troubleshooting/aniimo-known-issues/")}>Open known issues <ChevronRight size={16} /></a></article>
      </div>
      <div className="hero-actions section-actions"><a className="secondary-action" href="/codes/" onClick={(event) => navigate(event, "/codes/")}><Gift size={16} /> Reward and code help</a><a className="secondary-action" href="/events/" onClick={(event) => navigate(event, "/events/")}><CalendarDays size={16} /> Current event status</a></div>
    </section>
  );
}

export function LaunchTrackerPage({ navigate }) {
  return (
    <section className="section updates-band">
      <SectionTitle icon={<CalendarDays />} kicker="Launch" title="Aniimo Launch Tracker" />
      <p className="section-copy">{launchTracker.summary}</p>
      <div className="detail-panels">
        <InfoPanel title="Launch Readiness" rows={launchTracker.readiness.map(([label, value, status]) => [label, `${value} (${status})`])} />
        <InfoPanel title="Official Timeline" rows={releaseInfo.timeline.map(([date, label]) => [date, label])} />
        <InfoPanel title="Next Checks" rows={launchTracker.nextChecks.map((item, index) => [`Check ${index + 1}`, item])} />
      </div>
      <SeoGuideBlock items={[
        { title: "What is ready", body: "Platform pages, launch dates, official links, rewards and public Aniimo entries are already connected to sitemap routes and source notes." },
        { title: "What is still watchlist", body: "Redeem codes, exact unlock hours, final spawn routes, weather windows and combat values should wait for official posts or live-game verification." },
        { title: "How this page changes", body: "When official sources change, update this tracker first, then refresh detail pages, sitemap metadata and the update log so readers can see what changed." },
      ]} />
      <div className="hero-actions section-actions"><a className="primary-action" href="/updates/official-news/" onClick={(event) => navigate(event, "/updates/official-news/")}><CalendarDays size={18} /> Check official news</a></div>
      <FaqBlock items={[
        ["What does the Aniimo launch tracker monitor?", "It tracks official launch dates, platform links, reward status, code status, source checks and post-launch verification tasks."],
        ["When should launch data be updated?", "Update it when official news, storefront listings, the official Wiki or live-game verification confirms a change."],
      ]} />
    </section>
  );
}

export function LaunchDayPage({ navigate }) {
  return (
    <section className="section updates-band">
      <SectionTitle icon={<CalendarDays />} kicker="Launch Day" title="Aniimo Launch Day Command Center" />
      <FieldNotes path="/launch-day/" />
      <p className="section-copy">{launchDayCommandCenter.summary}</p>
      <LaunchStatusPanel entries={launchStatusEntries} />
      <div className="detail-panels">
        <InfoPanel title="Current Launch Status" rows={launchDayCommandCenter.statusRows.map(([label, value, status]) => [label, `${value} (${status})`])} />
        <InfoPanel title="Fast Checks" rows={launchDayCommandCenter.searchIntents.map(([intent, answer]) => [intent, answer])} />
        <InfoPanel title="Start Here" rows={[["PC or console", "Use the official Steam, Epic, PS5 or Xbox listing; Aniimo is live on these platforms."], ["Mobile", "Aniimo is live on iOS and Android. Use the same Aniimo account as PC and check the official store by country and device."], ["Cannot log in", "Check Server Status and Known Issues before resetting anything; queues and slower loading can occur at launch."], ["Missing reward or code", "Open Codes & Rewards and confirm account, platform and official status."], ["Looking for a creature", "Search the Database, then use its region guide for current location notes."]]} />
        <InfoPanel title="Evidence And Limits" rows={[["Confirmed by official launch news", "PC and mobile share the same data when you use the same account."], ["Server limit", "Data on different servers is independent; confirm the server before creating a character."], ["Still check in-game", "Friend matchmaking, platform pools and mode-specific crossplay behavior."], ["Official support", "Use the launch notice and PC/console FAQ before trying community fixes."]]} />
      </div>
      <div className="site-index-grid">
        <LinkGroup title="Launch Day Actions" items={launchDayCommandCenter.quickActions} navigate={navigate} />
        <LinkGroup title="Current Update" items={[["Season 2 Events", "/events/", "Check Whisperwake Isles, PvP activities, eligibility and official source links."], ["Latest Client Update", "/events/", "Restart after the December 10 update before reporting a repeatable issue."]]} navigate={navigate} />
        <LinkGroup title="Quick Help for Launch Day" items={[
          ["Active Aniimo Codes", "/codes/", "Check active code status and verification notes."],
          ["Server Status", "/troubleshooting/aniimo-server-status/", "Track maintenance, outage and launch availability checks."],
          ["Known Issues", "/troubleshooting/aniimo-known-issues/", "Track login, black screen, stuck loading and platform-specific launch errors."],
          ["Download Unavailable", "/troubleshooting/aniimo-download-not-available/", "Fix missing download buttons, platform rollout and region issues."],
          ["Region Availability", "/troubleshooting/aniimo-region-availability/", "Track country, account and platform-region availability issues."],
          ["How to Redeem", "/codes/", "Follow the current code-redeem steps and official status guidance."],
        ]} navigate={navigate} />
        <LinkGroup title="First Session Guides" items={[
          ["First Hour Guide", "/aniimo-first-hour-guide/", "Plan account setup, rewards, catching, Twine and route verification."],
          ["Reroll Guide", "/aniimo-reroll-guide/", "Track whether rerolling exists before publishing account-reset advice."],
          ["Best Settings", "/aniimo-best-settings/", "Prepare graphics, controls, performance and platform setting checks."],
          ["Beginner Mistakes", "/aniimo-beginner-mistakes/", "Avoid unsafe downloads, unverified codes and premature route claims."],
        ]} navigate={navigate} />
        <LinkGroup title="Trust & Purchase Questions" items={[
          ["Does Aniimo Use AI?", "/compare/aniimo-ai/", "Answer AI-made and generative AI questions with official-source boundaries."],
          ["Developer and Publisher", "/compare/aniimo-developer/", "Show entity names, official links and source archive paths."],
          ["Price and Free-to-Play", "/compare/aniimo-price/", "Separate free-to-play status from unverified economy details."],
          ["Is Aniimo Multiplayer?", "/compare/aniimo-multiplayer/", "Track real-time challenges, Egg Heist, co-op and PVP questions."],
        ]} navigate={navigate} />
        <LinkGroup title="More Player Questions" items={[
          ["Crossplay", "/compare/aniimo-crossplay/", "Track crossplay, cross-save and account-linking questions."],
          ["Co-Op", "/compare/aniimo-coop/", "Separate team-mode language from unverified open-world co-op claims."],
          ["PVP", "/compare/aniimo-pvp/", "Explain Egg Heist PVEVP while final competitive rules remain watchlist."],
          ["Beta Key Safety", "/topics/aniimo-beta-key/", "Warn against key buying and keep beta access tied to official sources."],
          ["Steam Deck", "/topics/aniimo-steam-deck/", "Read the current compatibility and controller guidance."],
          ["Game Pass", "/topics/aniimo-game-pass/", "Separate Xbox availability, free-to-play status and Game Pass catalog claims."],
          ["PS4", "/topics/aniimo-ps4/", "Answer PS4 searches while confirmed PlayStation tracking stays PS5-focused."],
          ["Official Website", "/topics/aniimo-official-website/", "Send users to verified site, Wiki and storefront links."],
          ["Discord", "/topics/aniimo-discord/", "Keep community invite and code claims tied to official verification."],
          ["Reddit", "/topics/aniimo-reddit/", "Use discussion signals without treating rumors as guide facts."],
          ["Wiki and Dex", "/topics/aniimo-wiki-dex/", "Route creature-index searches to database, detail pages and watchlist rules."],
          ["APK Safety", "/topics/aniimo-apk/", "Route APK searches to official Android and Google Play guidance."],
          ["Torrent Safety", "/topics/aniimo-torrent/", "Explain why unofficial downloads are the wrong launch path."],
          ["Gameplay", "/topics/aniimo-gameplay/", "Summarize confirmed gameplay systems and verification boundaries."],
          ["Review Watchlist", "/topics/aniimo-review/", "Prepare review criteria without publishing a premature score."],
          ["Demo Status", "/topics/aniimo-demo/", "Separate demo, playtest and closed beta search intent."],
          ["MMO Question", "/topics/aniimo-mmo/", "Clarify open-world RPG positioning versus MMO assumptions."],
          ["Shiny Forms", "/topics/aniimo-shiny/", "Track rare form and color variant questions as watchlist data."],
          ["Aniilog", "/topics/aniimo-aniilog/", "Hold Aniilog as a terminology watchlist until verified."],
          ["Carried Items", "/topics/aniimo-carried-items/", "Prepare held-item and drop verification fields."],
          ["PAX East", "/topics/aniimo-pax-east/", "Route event searches to verified media and news updates."],
          ["TGS", "/topics/aniimo-tgs/", "Track Tokyo Game Show search intent without unverified show-floor claims."],
        ]} navigate={navigate} />
        <LinkGroup title="French & German Search Entrypoints" items={localizedTopics.map((item) => [
          item.title,
          localizedTopicPath(item),
          item.description,
        ])} navigate={navigate} />
        <LinkGroup title="International Setup Help" items={[["Controller Support (Deutsch)", "/de/aniimo-controller-support/", "Check PC, console, mobile and Steam Deck controller status."], ["Suporte a Controle (Brasil)", "/pt-br/aniimo-controle/", "Check PC, console, mobile and Steam Deck controller status."], ["German Codes", "/de/aniimo-codes/", "Check codes, rewards and verification status."], ["Brazil Codes", "/pt-br/aniimo-codigos/", "Check rewards, codes and official-source status."]]} navigate={navigate} />
      </div>
      <section className="related-section">
        <h2>First 24 Hours Update Plan</h2>
        <div className="table-shell freshness-table">
          <table>
            <thead>
              <tr>
                <th>Window</th>
                <th>What to Check</th>
              </tr>
            </thead>
            <tbody>
              {launchDayCommandCenter.firstDayChecks.map(([window, task]) => (
                <tr key={window}>
                  <td>{window}</td>
                  <td>{task}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <SeoGuideBlock items={[
        { title: "Why this page exists", body: "Launch day searches are fragmented across status, codes, unlock timing, download issues and platform pages. This command center gives users one fast route to the freshest source-aware answers." },
        { title: "What stays unconfirmed", body: "Server incidents, exact unlock hours, active redeem codes and live error fixes stay in watchlist status until official sources, storefront behavior or verified in-game evidence confirms them." },
        { title: "Where updates should flow", body: "When launch data changes, update this page first, then refresh download, release date, codes, troubleshooting, platform pages, update log and IndexNow submission after deployment." },
      ]} />
      <div className="hero-actions section-actions">
        <a className="primary-action" href="/download/" onClick={(event) => navigate(event, "/download/")}>
          <Download size={18} />
          Open Download Links
        </a>
        <a className="secondary-action" href="/codes/" onClick={(event) => navigate(event, "/codes/")}>
          <Gift size={18} />
          Check Codes
        </a>
      </div>
      <FaqBlock items={launchDayCommandCenter.faq} />
    </section>
  );
}

export function LaunchVerificationPage() {
  const [records, setRecords] = useState(() => {
    try { return JSON.parse(localStorage.getItem("aniimo-launch-evidence") || "[]"); } catch { return []; }
  });
  const [draft, setDraft] = useState({ topic: "Mobile store availability", platform: "", region: "", device: "", account: "", server: "", status: "Watchlist", source: "", notes: "" });
  useEffect(() => localStorage.setItem("aniimo-launch-evidence", JSON.stringify(records)), [records]);
  const recordCounts = records.reduce((counts, record) => ({ ...counts, [record.status]: (counts[record.status] || 0) + 1 }), {});
  function addRecord(event) {
    event.preventDefault();
    if (!draft.platform.trim() || !draft.source.trim()) return;
    setRecords((current) => [{ ...draft, id: `${Date.now()}`, verifiedAt: new Date().toISOString() }, ...current]);
    setDraft({ topic: "Mobile store availability", platform: "", region: "", device: "", account: "", server: "", status: "Watchlist", source: "", notes: "" });
  }
  function exportRecords() {
    const blob = new Blob([JSON.stringify(records, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "aniimo-launch-evidence.json"; link.click(); URL.revokeObjectURL(url);
  }
  function importRecords(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const incoming = JSON.parse(reader.result);
        if (!Array.isArray(incoming)) throw new Error("Expected an array");
        setRecords((current) => [...incoming.filter((item) => item && item.topic && item.platform && item.source), ...current]);
      } catch { /* Ignore malformed handoff files. */ }
    };
    reader.readAsText(file);
    event.target.value = "";
  }
  return (
    <section className="section sources-band">
      <SectionTitle icon={<CheckCircle2 />} kicker="Workflow" title="Aniimo Launch Verification Checklist" />
      <p className="section-copy">
        This page prepares the fields that should be filled after official launch or
        official source updates. It keeps unverified route, code, unlock and Search
        Console data out of live guide claims until evidence exists.
      </p>
      <div className="detail-panels">
        <InfoPanel title="Spawn Template" rows={[
          ["Required", verificationTemplates.spawnPoint.requiredFields.join(", ")],
          ["Optional", verificationTemplates.spawnPoint.optionalFields.join(", ")],
        ]} />
        <InfoPanel title="Code Template" rows={[
          ["Current status", codeVerificationTemplate.currentStatus],
          ["Fields", codeVerificationTemplate.fieldsToCapture.join(", ")],
        ]} />
        <InfoPanel title="Platform Unlock Template" rows={[
          ["Required", verificationTemplates.platformUnlock.requiredFields.join(", ")],
          ["Optional", verificationTemplates.platformUnlock.optionalFields.join(", ")],
        ]} />
        <InfoPanel title="GSC Template" rows={[
          ["First review", gscObservationTemplate.firstReviewWindow],
          ["Fields", gscObservationTemplate.fieldsToCapture.join(", ")],
        ]} />
        <InfoPanel title="Launch Experience Fields" rows={[
          ["Required", verificationTemplates.launchExperience.requiredFields.join(", ")],
          ["Optional", verificationTemplates.launchExperience.optionalFields.join(", ")],
        ]} />
      </div>
      <section className="related-section evidence-capture">
        <h2>Local Evidence Capture</h2>
        <p className="section-copy">Save timestamped launch observations in this browser. These notes remain unverified until an editor checks the source or reproduces the result.</p>
        <form className="evidence-form" onSubmit={addRecord}>
          <label><span>Topic</span><select value={draft.topic} onChange={(event) => setDraft({ ...draft, topic: event.target.value })}>{["Mobile store availability", "Account and cross-platform flow", "Co-op and PVP rules", "Economy and monetization", "Localization and known issues", "Server status", "Redeem code"].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label><span>Platform</span><input value={draft.platform} onChange={(event) => setDraft({ ...draft, platform: event.target.value })} placeholder="Steam, iOS, Android..." required /></label>
          <label><span>Region</span><input value={draft.region} onChange={(event) => setDraft({ ...draft, region: event.target.value })} placeholder="Country or store region" /></label>
          <label><span>Device</span><input value={draft.device} onChange={(event) => setDraft({ ...draft, device: event.target.value })} placeholder="Phone, console or PC" /></label>
          <label><span>Account</span><input value={draft.account} onChange={(event) => setDraft({ ...draft, account: event.target.value })} placeholder="Same account, new account..." /></label>
          <label><span>Server</span><input value={draft.server} onChange={(event) => setDraft({ ...draft, server: event.target.value })} placeholder="Server or auto-assigned" /></label>
          <label><span>Status</span><select value={draft.status} onChange={(event) => setDraft({ ...draft, status: event.target.value })}><option>Watchlist</option><option>Verified</option><option>Rejected</option></select></label>
          <label><span>Source URL</span><input type="url" value={draft.source} onChange={(event) => setDraft({ ...draft, source: event.target.value })} placeholder="https://..." required /></label>
          <label className="evidence-notes"><span>Notes</span><textarea value={draft.notes} onChange={(event) => setDraft({ ...draft, notes: event.target.value })} placeholder="Region, device, reproduction steps, screenshot path..." /></label>
          <button className="primary-action" type="submit"><Plus size={16} /> Add observation</button>
        </form>
        <div className="tool-actions"><button className="secondary-action" type="button" onClick={exportRecords} disabled={!records.length}><DownloadIcon size={16} /> Export JSON</button><label className="secondary-action file-action"><DownloadIcon size={16} /> Import JSON<input type="file" accept="application/json" onChange={importRecords} /></label><button className="secondary-action" type="button" onClick={() => setRecords([])} disabled={!records.length}><X size={16} /> Clear local records</button></div>
        {records.length > 0 && <><div className="evidence-summary"><strong>{records.length}</strong><span>observations</span><span>{recordCounts.Watchlist || 0} pending review</span><span>{recordCounts.Verified || 0} verified</span><span>{recordCounts.Rejected || 0} rejected</span></div><div className="table-shell freshness-table"><table><thead><tr><th>Time</th><th>Topic</th><th>Platform</th><th>Context</th><th>Status</th><th>Evidence</th></tr></thead><tbody>{records.map((record) => <tr key={record.id}><td>{new Date(record.verifiedAt).toLocaleString()}</td><td>{record.topic}</td><td>{record.platform}</td><td>{[record.region, record.device, record.account, record.server].filter(Boolean).join(" · ") || "Not recorded"}</td><td><StatusBadge status={record.status} /></td><td><a href={record.source} target="_blank" rel="noreferrer">Source</a>{record.notes && <><br />{record.notes}</>}</td></tr>)}</tbody></table></div></>}
      </section>
      <LaunchStatusPanel title="Launch Readiness Snapshot" entries={launchStatusEntries} />
      <section className="related-section">
        <h2>Spawn Verification Queue</h2>
        <div className="verification-grid">
          {spawnVerificationQueue.map((item) => (
            <article className="verification-card" key={item.region}>
              <StatusBadge status={item.status} />
              <h3>{item.region}</h3>
              <p>{item.aniimo}</p>
              <p>{item.task}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="related-section">
        <h2>Platform Unlock Queue</h2>
        <div className="verification-grid">
          {platformUnlockQueue.map((item) => (
            <article className="verification-card" key={item.platform}>
              <StatusBadge status={item.status} />
              <h3>{item.platform}</h3>
              <p>{item.status === "Verified" ? "Availability: live" : `Scheduled: ${item.releaseDate}`}</p>
              <p>Store check: {item.unlockTime}</p>
              <a className="text-link" href={item.source} target="_blank" rel="noreferrer">
                Official source <ChevronRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>
      <FaqBlock items={[
        ["When should spawn data be marked verified?", "Only after official sources or direct in-game checks confirm the route, condition and timing."],
        ["When should a redeem code be published?", "Only after an official channel or in-game redemption flow confirms the code string, reward and restrictions."],
      ]} />
    </section>
  );
}

export function SourcesPage() {
  const links = [
    ["Official website", officialLinks.website],
    ["Official main site", officialLinks.main],
    ["Official Wiki", officialLinks.officialWiki],
    ["Google Play", officialLinks.googlePlay],
    ["Privacy policy", officialLinks.privacy],
  ];

  return (
    <section className="section sources-band">
      <SectionTitle as="h1" icon={<CheckCircle2 />} kicker="Trust" title="Official Sources" />
      <p className="section-copy">
        Aniimo.games prioritizes official sources for launch dates, platform links, public
        Aniimo names, regions, rewards and gameplay mechanics.
      </p>
      <h2>Choose the source that answers the question</h2>
      <p>Use the official Wiki for a named form's published skills and habitats; use dated announcements for campaign eligibility and deadlines. Store listings answer device availability and installation requirements. None of these alone proves a tested combat ranking or an exact capture route.</p>
      <p>A source review date records when we read a page. It is separate from the date an announcement was published and the date this guide changed. Older campaign rules remain historical unless the original source establishes a current claim window.</p>
      <p>For a disputed passage, send its URL and the original supporting source through our <a href="/contact/">contact page</a>. The <a href="/source-archive/">source archive</a> lists additional dated notices and their scope.</p>
      <div className="source-list">
        {links.map(([label, href]) => (
          <a className="source-row" key={label} href={href} target="_blank" rel="noreferrer">
            <span>{label}</span>
            <span>{href}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function SiteIndexPage({ navigate }) {
  const corePages = staticRoutes.filter((route) =>
    ["/aniimo/", "/map/", "/evolution/", "/codes/", "/rewards/", "/download/", "/release-date/", "/beginner-guide/", "/launch-day/", "/best-aniimo/", "/sources/"].includes(route.path),
  );
  const platformPages = staticRoutes.filter((route) => route.path.startsWith("/platforms/"));
  const downloadPages = downloadTopics.map((item) => [item.title, downloadTopicPath(item), item.description]);
  const beginnerPages = beginnerTopics.map((item) => [item.title, beginnerTopicPath(item), item.description]);
  const codeRewardPages = codeRewardTopics.map((item) => [item.title, codeRewardTopicPath(item), item.description]);
  const choicePages = choiceTopics.map((item) => [item.title, choiceTopicPath(item), item.description]);
  const officialPitchPages = officialPitchTopics.map((item) => [item.title, officialPitchTopicPath(item), item.description]);
  const socialIntentPages = socialIntentTopics.map((item) => [item.title, socialIntentTopicPath(item), item.description]);
  const searchSuggestionPages = searchSuggestionTopics.map((item) => [item.title, searchSuggestionTopicPath(item), item.description]);
  const glossaryPages = glossaryTopics.map((item) => [item.term, glossaryTopicPath(item), item.definition]);
  const troubleshootingPages = troubleshootingTopics.map((item) => [item.title, troubleshootingTopicPath(item), item.description]);
  const mechanicPages = mechanicDeepDiveTopics.map((item) => [item.title, mechanicDeepDiveTopicPath(item), item.description]);
  const mediaPages = mediaDetailTopics.map((item) => [item.title, mediaDetailTopicPath(item), item.description]);
  const conversionPages = conversionTopics.map((item) => [item.title, conversionTopicPath(item), item.description]);
  const localizedPages = localizedTopics.map((item) => [item.title, localizedTopicPath(item), item.description]);
  const launchSearchPages = [
    ["Launch Day", "/launch-day/", "Track server status, codes, unlock timing and launch fixes."],
    ["APK Safety", "/topics/aniimo-apk/", "Route Android APK searches toward official sources."],
    ["Torrent Safety", "/topics/aniimo-torrent/", "Explain why unofficial installers are unsafe."],
    ["Beta Key Safety", "/topics/aniimo-beta-key/", "Avoid key buying and fake test access."],
    ["Official Website", "/topics/aniimo-official-website/", "Find verified site, Wiki and storefront links."],
    ["French Release", "/fr/aniimo-date-de-sortie/", "Answer French release-date searches."],
    ["German Release", "/de/wann-kommt-aniimo/", "Answer German release-date searches."],
  ];
  const portuguesePages = localizedTopics.filter((item) => item.locale === "pt").map((item) => [item.title, localizedTopicPath(item), item.description]);
  const portugueseAniimoPages = ["emberpup", "inferlupa", "glacy", "celestis", "eklue", "skippy", "susuta"].map((id) => aniimo.find((item) => item.id === id)).filter(isIndexableAniimo).map((item) => [item.name, `/pt-br/aniimo/${item.id}/`, `Guia em português sobre ${item.name}, nº ${item.no}, região, função e status da fonte.`]);
  const trustPages = staticRoutes.filter((route) => ["/about/", "/editorial-policy/", "/contact/"].includes(route.path));
  const elementNames = [...new Set(aniimo.filter(isIndexableAniimo).flatMap((item) => item.elements))];
  const roleNames = [...new Set(aniimo.filter(isIndexableAniimo).map((item) => item.role))];
  const stageNames = [...new Set(aniimo.filter(isIndexableAniimo).map((item) => item.stage))];
  const statusNames = [...new Set(aniimo.filter(isIndexableAniimo).map((item) => item.status))];
  const featuredAniimo = [
    ...priorityAniimoPages(),
    ...aniimo.filter((item) => item.status === "Confirmed" && item.element !== "Unknown"),
  ].filter((item, index, list) => list.findIndex((candidate) => candidate.id === item.id) === index).slice(0, 18);

  return (
    <section className="section sources-band">
      <SectionTitle icon={<Compass />} kicker="Index" title="Aniimo.games Site Index" />
      <p className="section-copy">
        Use this index to move between Aniimo guide hubs, platform download pages,
        region guides, element pages, role pages and official source pages.
      </p>
      <div className="site-index-grid">
          <LinkGroup title="Core Guides" items={corePages.map((item) => [item.label, item.path, item.description])} navigate={navigate} />
          <LinkGroup title="Player Tools" items={[["Aniimo Compare", "/compare/aniimo/", "Compare public Aniimo data side by side."], ["Team Builder", "/team-builder/", "Build and share a six-slot team."], ["Collection Tracker", "/collection-tracker/", "Track wanted, captured and verified entries locally."]]} navigate={navigate} />
        <LinkGroup title="Launch Priority Pages" items={launchPriorityPages.map(([path, label, query, action]) => [label, path, `${query}: ${action}`])} navigate={navigate} />
        <LinkGroup title="Launch Search Shortcuts" items={launchSearchPages} navigate={navigate} />
        <LinkGroup title="Platform Pages" items={platformPages.map((item) => [item.label, item.path, item.description])} navigate={navigate} />
        <LinkGroup title="Download Decisions" items={downloadPages} navigate={navigate} />
        <LinkGroup title="Beginner Questions" items={beginnerPages} navigate={navigate} />
        <LinkGroup title="Codes & Rewards" items={codeRewardPages} navigate={navigate} />
        <LinkGroup title="News & Updates" items={[["Official News", "/updates/official-news/", "Read dated official announcements and affected guide changes."], ["Platform Changes", "/updates/platform-changes/", "Track store, region and platform availability changes."], ["Site Changelog", "/updates/site-changelog/", "Review material Aniimo.games guide updates."]]} navigate={navigate} />
        <LinkGroup title="Official Feature Guides" items={officialPitchPages} navigate={navigate} />
        <LinkGroup title="Community Question Guides" items={socialIntentPages} navigate={navigate} />
        <LinkGroup title="Search Topic Guides" items={searchSuggestionPages} navigate={navigate} />
        <LinkGroup title="Glossary" items={glossaryPages} navigate={navigate} />
        <LinkGroup title="Troubleshooting" items={troubleshootingPages} navigate={navigate} />
        <LinkGroup title="Mechanic Deep Dives" items={mechanicPages} navigate={navigate} />
        <LinkGroup title="Media Details" items={mediaPages} navigate={navigate} />
        <LinkGroup title="Launch Conversion Guides" items={conversionPages} navigate={navigate} />
        <LinkGroup title="Localized Search Entrypoints" items={localizedPages} navigate={navigate} />
        <LinkGroup title="Português (Brasil)" items={portuguesePages} navigate={navigate} />
        <LinkGroup title="Pokédex em Português" items={portugueseAniimoPages} navigate={navigate} />
        <LinkGroup title="Region Guides" items={regions.map((item) => [item.name, regionPath(item), item.theme])} navigate={navigate} />
        <LinkGroup title="Location Guides" items={regions.map((item) => [`${item.name} Locations`, locationTopicPath(item), `Choose ${item.name} habitat matches, compare travel goals and open the community map.`])} navigate={navigate} />
        <LinkGroup title="Element Guides" items={elementNames.map((item) => [`${item} Aniimo`, elementPath(item), `Browse ${item} forms by role, habitat and source status.`])} navigate={navigate} />
        <LinkGroup title="Role Guides" items={roleNames.map((item) => [`${item} Aniimo`, rolePath(item), `Browse ${item} forms by elements, habitat and source status.`])} navigate={navigate} />
        <LinkGroup title="Stage Guides" items={stageNames.map((item) => [`${item} Aniimo`, stagePath(item), `Browse ${item} entries by number, element, role and region.`])} navigate={navigate} />
        <LinkGroup title="Data Status Guides" items={statusNames.map((item) => [`${item} Aniimo Data`, statusPath(item), `Browse ${item} entries by number, element, role, stage and source status.`])} navigate={navigate} />
        <LinkGroup title="Choice Guides" items={choicePages} navigate={navigate} />
        <LinkGroup title="Trust & Maintenance" items={trustPages.map((item) => [item.label, item.path, item.description])} navigate={navigate} />
      </div>
      <section className="related-section">
        <h2>Featured Aniimo Pages</h2>
        <div className="related-grid">
          {featuredAniimo.map((item) => (
            <a className="related-card" key={item.id} href={aniimoPath(item)} onClick={(event) => navigate(event, aniimoPath(item))}>
              <span className="related-mark">{item.no}</span>
              <strong>{item.name}</strong>
              <span>{item.element} / {item.role}</span>
            </a>
          ))}
        </div>
      </section>
      <FaqBlock items={[
        ["What is the Aniimo.games site index for?", "It helps readers and crawlers discover guide hubs, platform pages, region pages, element pages, role pages and source pages from one internal-link hub."],
        ["Does every Aniimo detail page appear here?", "The XML sitemap includes every indexable Aniimo page. This visible index highlights important hubs and featured entries while the database page links to all tracked Aniimo."],
      ]} />
    </section>
  );
}

export function GuideHubPage({ navigate }) {
  const beginnerPages = beginnerTopics.map((item) => [item.title, beginnerTopicPath(item), item.description]);
  const officialPages = officialPitchTopics.map((item) => [item.title, officialPitchTopicPath(item), item.description]);
  const mechanicPages = mechanicDeepDiveTopics.map((item) => [item.title, mechanicDeepDiveTopicPath(item), item.description]);
  const glossaryPages = glossaryTopics.map((item) => [item.term, glossaryTopicPath(item), item.definition]);

  return (
    <section className="section sources-band">
      <SectionTitle icon={<BookOpen />} kicker="Guides" title="Aniimo Guides Hub" as="h1" />
      <p className="section-copy">
        Start here for Aniimo beginner systems, official feature explanations,
        mechanic deep dives and recurring glossary terms.
      </p>
      <CurrentGuides navigate={navigate} />
      <div className="site-index-grid">
        <LinkGroup title="Beginner Guides" items={beginnerPages} navigate={navigate} />
        <LinkGroup title="Official Feature Guides" items={officialPages} navigate={navigate} />
        <LinkGroup title="Mechanic Deep Dives" items={mechanicPages} navigate={navigate} />
        <LinkGroup title="Glossary Terms" items={glossaryPages} navigate={navigate} />
      </div>
    </section>
  );
}

export function CompareHubPage({ navigate }) {
  const comparisonPages = socialIntentTopics.map((item) => [item.title, socialIntentTopicPath(item), item.description]);

  return (
    <section className="section sources-band">
      <SectionTitle icon={<Search />} kicker="Compare" title="Aniimo Comparisons" />
      <p className="section-copy">
        These pages answer comparison, platform, price, AI and multiplayer searches
        while clearly separating Aniimo's official systems from broad expectations.
      </p>
      <LinkGroup title="Comparison Guides" items={comparisonPages} navigate={navigate} />
    </section>
  );
}

function ToolShell({ kicker, title, intro, children }) {
  return <section className="section page-detail tool-page"><p className="eyebrow">{kicker}</p><h1>{title}</h1><p className="section-copy">{intro}</p>{children}</section>;
}

function AniimoPicker({ selected, onToggle, limit = 4 }) {
  const [query, setQuery] = useState("");
  const results = aniimo.filter((item) => item.status === "Confirmed" && item.review).filter((item) => `${item.name} ${item.element} ${item.role}`.toLowerCase().includes(query.toLowerCase())).slice(0, 18);
  return <div className="tool-picker"><label className="search-field"><Search size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search Aniimo" /></label><div className="picker-grid">{results.map((item) => { const active = selected.some((entry) => entry.id === item.id); return <button type="button" className={`picker-item ${active ? "active" : ""}`} key={item.id} onClick={() => onToggle(item)} disabled={!active && selected.length >= limit}><CreatureImage item={item} /><span><strong>{item.name}</strong><small>{item.element} · {item.role}</small></span>{active ? <X size={15} /> : <Plus size={15} />}</button>; })}</div></div>;
}

export function AniimoComparePage({ navigate }) {
  const initial = selectedAniimo(typeof window === "undefined" ? "" : window.location.search, aniimo, 4);
  const [selected, setSelected] = useState(initial.length ? initial : aniimo.filter(item => item.status === "Confirmed" && item.review).slice(0, 2));
  const toggle = (item) => setSelected((current) => current.some((entry) => entry.id === item.id) ? current.filter((entry) => entry.id !== item.id) : current.length < 4 ? [...current, item] : current);
  return <ToolShell kicker="Aniimo Tool" title="Compare Aniimo" intro="Compare up to four reviewed forms by elements, role, habitats, mobility, trait and displayed skills. Official local numbers do not identify an evolution chain.">
    <AniimoPicker selected={selected} onToggle={toggle} />
    <div className="tool-actions"><CopyButton label="Copy comparison link" getText={() => `${window.location.origin}/compare/aniimo/?ids=${selected.map((item) => item.id).join(",")}`} /><a className="text-link" href="/aniimo/" onClick={(e) => navigate(e, "/aniimo/")}>Browse full database <ChevronRight size={16} /></a></div>
    <div className="comparison-table table-shell"><table><thead><tr><th>Field</th>{selected.map((item) => <th key={item.id}>{item.name}</th>)}</tr></thead><tbody>{comparisonFields.map(([label, get]) => <tr key={label}><th>{label}</th>{selected.map((item) => <td key={item.id}>{label === "Displayed skills" ? item.skills.map(([name, text]) => <p key={name}><strong>{name}:</strong> {text}</p>) : get(item)}</td>)}</tr>)}</tbody></table></div>
    <p className="small">Pathfinding lists traversal actions such as Fly; Mobility is a separate skill field. An unlisted Mobility skill does not mean the form cannot fly or swim. Source links correspond to the form in each column; listed skills are not a live damage simulation. No verified evolution sequence is implied.</p>
    <div className="detail-panels">{selected.map(item => <a key={item.id} className="text-link" href={item.source} target="_blank" rel="noreferrer">{item.name} · official {item.sourceForm} form</a>)}</div>
  </ToolShell>;
}

export function TeamBuilderPage({ navigate }) {
  const initial = selectedAniimo(typeof window === "undefined" ? "" : window.location.search, aniimo, 6);
  const [team, setTeam] = useState(initial?.length ? initial.slice(0, 6) : []);
  const toggle = (item) => setTeam((current) => current.some((entry) => entry.id === item.id) ? current.filter((entry) => entry.id !== item.id) : current.length < 6 ? [...current, item] : current);
  const comparisonPath = compareSelectionPath(team);
  const elements = [...new Set(team.flatMap((item) => item.elements))]; const roles = [...new Set(team.map((item) => item.role))];
  return <ToolShell kicker="Aniimo Tool" title="Aniimo Team Builder" intro="Choose up to six reviewed forms as a party shortlist, inspect 9-element offensive coverage and shared weaknesses, then copy the link to save or share it. These are planning slots, not a claim about the active party limit of every mode.">
    <FieldNotes path="/team-builder/" />
    <div className="team-slots">{Array.from({ length: 6 }, (_, index) => { const item = team[index]; return <div className="team-slot" key={item?.id || index}>{item ? <><CreatureImage item={item} /><strong>{item.name}</strong><button type="button" aria-label={`Remove ${item.name}`} onClick={() => toggle(item)}><X size={14} /></button></> : <span>Slot {index + 1}</span>}</div>; })}</div>
    <TeamSynergyPanel team={team} onAdd={toggle} onLoadPreset={setTeam} navigate={navigate} />
    <AniimoPicker selected={team} onToggle={toggle} limit={6} />
    <div className="coverage-grid"><InfoPanel title="Element coverage" rows={elements.length ? elements.map((value) => [value, `${team.filter((item) => item.elements.includes(value)).length} selected`]) : [["Elements", "Choose Aniimo to see coverage"]]} /><InfoPanel title="Role coverage" rows={roles.length ? roles.map((value) => [value, `${team.filter((item) => item.role === value).length} selected`]) : [["Roles", "Choose Aniimo to see coverage"]]} /></div>
    <div className="tool-actions"><CopyButton label="Copy team link" getText={() => `${window.location.origin}/team-builder/?ids=${team.map((item) => item.id).join(",")}`} /><a className="text-link" href={comparisonPath} onClick={(e) => navigate(e, comparisonPath)}>{team.length > 4 ? "Compare first 4 selected forms" : "Compare selected forms"} <ChevronRight size={16} /></a></div>
    <ElementMatchupExplorer navigate={navigate} />
    <InfoPanel title="Check what the party is missing" rows={[["HP or shields", "Look for a healing or shield skill and its target restrictions. Heal and Support are labels, not interchangeable effects."], ["Energy", "REGEN examples include Coraliz’s mark recovery and Somniwing Prismana’s EP recovery path; do not count these as automatic HP healing."], ["BREAK and control", "Read stack requirements, immunity and control removal rules before planning the sequence."], ["Compare limit", "The comparison tool accepts four forms. For a larger shortlist, it opens the first four shown above."]]} />
    <LinkGroup title="Plan the next change" items={[["Healing versus REGEN", "/guides/aniimo-healing-vs-regen/", "Choose the resource your party actually needs."], ["BREAK and control", "/guides/aniimo-break-and-control/", "Check stacks, sleep and stamina conditions."]]} navigate={navigate} />
  </ToolShell>;
}

export function CollectionTrackerPage({ navigate }) {
  const { state, setState, update, storageMessage } = useCollectionTracker();
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [undo, setUndo] = useState(null);
  const [breakdownBy, setBreakdownBy] = useState("element");
  const progress = collectionProgress(state, aniimo);
  const breakdown = collectionBreakdown(state, aniimo, breakdownBy);
  const counts = Object.values(state).reduce((acc, value) => { acc[value] = (acc[value] || 0) + 1; return acc; }, {});
  const exportData = () => { const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = "aniimo-collection.json"; link.click(); URL.revokeObjectURL(url); };
  const importData = async (event) => {
    const file = event.target.files?.[0]; event.target.value = "";
    if (!file) return;
    try {
      if (file.size > 131072) throw new Error("Backup is too large. Choose a file under 128 KB.");
      const parsed = parseCollectionBackup(await file.text(), aniimo.map(item => item.id));
      setUndo(state); setState(parsed); setMessage("Backup imported. It replaced the current list; Undo restores the previous list.");
    } catch (error) { setMessage(error.message || "Could not read this backup. Your collection has not changed."); }
  };
  return <ToolShell kicker="Aniimo Dex" title="Aniimo Collection Tracker" intro="Track the Aniimo you want, have captured or have personally verified. Your list stays in this browser; no account is required. Export a backup before changing devices. Personal verification is separate from the site's source review.">
    <div className="tracker-summary"><strong>{progress.completed} / {progress.reviewed}</strong><span>reviewed entries captured or personally verified</span><span>{progress.percent}% personal progress</span><span>Wanted {progress.wanted}</span><span>Unresolved legacy entries tracked {progress.unresolvedTracked}</span><div className="progress-track"><span style={{ width: `${progress.percent}%` }} /></div><p className="small">Progress counts only the {progress.reviewed} entries matched to reviewed official Wiki records. It does not estimate completion of the full in-game roster.</p></div>
    <section className="tracker-breakdown" aria-label="Collection completion by group">
      <div className="tracker-breakdown-head"><h2>Completion by group</h2><div className="tracker-breakdown-toggle" role="group" aria-label="Group collection by">
        <button type="button" className={breakdownBy === "element" ? "active" : ""} aria-pressed={breakdownBy === "element"} onClick={() => setBreakdownBy("element")}>By element</button>
        <button type="button" className={breakdownBy === "region" ? "active" : ""} aria-pressed={breakdownBy === "region"} onClick={() => setBreakdownBy("region")}>By region</button>
      </div></div>
      <p className="small">Counts only source-matched entries in each group; the primary element or source-listed region is used. Legacy names are excluded.</p>
      <div className="tracker-breakdown-grid">{breakdown.map((group) => <div className="tracker-breakdown-item" key={group.key}>
        <div className="tracker-breakdown-label"><strong>{group.key}</strong><span>{group.completed} / {group.total} · {group.percent}%</span></div>
        <div className="progress-track"><span style={{ width: `${group.percent}%` }} /></div>
        {group.wanted > 0 && <small>{group.wanted} wanted</small>}
      </div>)}</div>
    </section>
    <div className="tracker-toolbar"><label className="search-field"><Search size={17} /><input value={query} onChange={event => setQuery(event.target.value)} aria-label="Search collection tracker" placeholder="Search Aniimo" /></label><Select label="Show" value={filter} onChange={setFilter} options={["All", "wanted", "captured", "verified", "none"]} /><button type="button" className="secondary-action" onClick={() => { setUndo(state); setState({}); setMessage("Tracker cleared. You can undo this change."); }}>Clear tracker</button></div>
    {(message || storageMessage) && <p role="status">{message} {storageMessage}</p>}
    {undo !== null && <button type="button" className="mini-action" onClick={() => { setState(undo); setUndo(null); setMessage("Previous collection restored."); }}>Undo last clear or import</button>}
    <div className="tracker-list">{aniimo.filter((item) => (filter === "All" || (state[item.id] || "none") === filter) && (!query.trim() || `${item.name} ${item.no} ${item.element} ${item.region} ${item.role}`.toLowerCase().includes(query.trim().toLowerCase()))).map((item) => <article className="tracker-row" key={item.id}><CreatureImage item={item} /><div><strong>{item.name}</strong><small>{item.element} · {item.region}{item.review?.matched ? " · source matched" : " · legacy identity unresolved"}</small></div><select value={state[item.id] || "none"} onChange={(e) => update(item.id, e.target.value)} aria-label={`Personal collection status for ${item.name}`}><option value="none">Not tracked</option><option value="wanted">Wanted</option><option value="captured">Captured</option><option value="verified">Personally verified</option></select></article>)}</div>
    {!aniimo.some(item => (filter === "All" || (state[item.id] || "none") === filter) && (!query.trim() || `${item.name} ${item.no} ${item.element} ${item.region} ${item.role}`.toLowerCase().includes(query.trim().toLowerCase()))) && <InfoPanel title="No Aniimo match this view" rows={[["Try this", "Change the search text or choose another collection status."], ["Browse", <a href="/aniimo/" onClick={event => navigate(event, "/aniimo/")}>Open the full Aniimo Dex</a>]]} />}
    <div className="tool-actions"><button type="button" className="secondary-action" onClick={exportData}><DownloadIcon size={16} /> Export tracker</button><label className="secondary-action file-action"><DownloadIcon size={16} /> Import backup<input type="file" accept="application/json" onChange={importData} /></label><a className="text-link" href="/aniimo/" onClick={(e) => navigate(e, "/aniimo/")}>Open Aniimo Dex <ChevronRight size={16} /></a></div>
  </ToolShell>;
}

export function MechanicsHubPage({ navigate }) {
  const officialMechanicPages = officialPitchTopics
    .filter((item) => item.slug.includes("twine") || item.slug.includes("egg-heist") || item.slug.includes("homeland"))
    .map((item) => [item.title, officialPitchTopicPath(item), item.description]);
  const mechanicPages = mechanicDeepDiveTopics.map((item) => [item.title, mechanicDeepDiveTopicPath(item), item.description]);
  const relatedGlossary = glossaryTopics
    .filter((item) => ["twine", "aniipod", "homeland", "egg-heist", "rv"].includes(item.slug))
    .map((item) => [item.term, glossaryTopicPath(item), item.definition]);

  return (
    <section className="section sources-band">
      <SectionTitle icon={<Sparkles />} kicker="Mechanics" title="Aniimo Mechanics Guides" />
      <p className="section-copy">
        Learn the systems players use now: catching, Twine, Homeland, Egg Heist,
        Lost Isles and source-aware verification rules.
      </p>
      <div className="site-index-grid">
        <LinkGroup title="Official Mechanics" items={officialMechanicPages} navigate={navigate} />
        <LinkGroup title="Deep Dives" items={mechanicPages} navigate={navigate} />
        <LinkGroup title="Related Terms" items={relatedGlossary} navigate={navigate} />
        <LinkGroup title="Core Pages" items={[
          ["Beginner Guide", "/beginner-guide/", "Learn catching, Twine, environment encounters, Homeland and beginner progression."],
          ["Map Guide", "/map/", "Connect mechanics to regions and source-labeled route notes."],
          ["Known Issues", "/troubleshooting/aniimo-known-issues/", "Check current platform-specific gameplay and client issues."],
        ]} navigate={navigate} />
      </div>
    </section>
  );
}

export function LaunchHubPage({ navigate }) {
  const conversionPages = conversionTopics.map((item) => [item.title, conversionTopicPath(item), item.description]);
  const platformPages = staticRoutes.filter((route) => route.path.startsWith("/platforms/")).map((item) => [item.label, item.path, item.description]);
  const rewardPages = codeRewardTopics.map((item) => [item.title, codeRewardTopicPath(item), item.description]);

  return (
    <section className="section sources-band">
      <SectionTitle icon={<CalendarDays />} kicker="Launch" title="Aniimo Launch Hub" />
      <p className="section-copy">
        Check live PC and console access, mobile store availability, safe downloads,
        reward claim status, code status and current support paths from one hub.
      </p>
      <div className="site-index-grid">
        <LinkGroup title="Launch Actions" items={conversionPages} navigate={navigate} />
        <LinkGroup title="Platform Pages" items={platformPages} navigate={navigate} />
        <LinkGroup title="Rewards & Codes" items={rewardPages} navigate={navigate} />
        <LinkGroup title="Launch Operations" items={[
          ["Launch Day", "/launch-day/", "Check server status, active codes, unlock timing and launch fixes."],
          ["Release Date", "/release-date/", "Track PC, console and mobile launch windows."],
          ["Official News", "/updates/official-news/", "Review dated official announcements and affected guides."],
          ["Discord", "/topics/aniimo-discord/", "Check official community paths for launch notices and code announcements."],
          ["Troubleshooting", "/troubleshooting/", "Fix download, store visibility, login, reward and region availability issues."],
          ["Server Status", "/troubleshooting/aniimo-server-status/", "Prepare a source-safe status page for launch-day outage searches."],
          ["Known Issues", "/troubleshooting/aniimo-known-issues/", "Prepare a verified issue log for login, black screen and stuck-loading searches."],
        ]} navigate={navigate} />
        <LinkGroup title="Launch Search Risk Control" items={[
          ["APK Safety", "/topics/aniimo-apk/", "Route Android APK searches toward official storefronts."],
          ["Torrent Safety", "/topics/aniimo-torrent/", "Explain why unofficial downloads are the wrong launch path."],
          ["Beta Key Safety", "/topics/aniimo-beta-key/", "Keep access claims tied to official beta sources."],
          ["Official Website", "/topics/aniimo-official-website/", "Send users to verified site, Wiki and storefront links."],
        ]} navigate={navigate} />
        <LinkGroup title="Localized Launch Searches" items={localizedTopics.map((item) => [
          item.title,
          localizedTopicPath(item),
          item.description,
        ])} navigate={navigate} />
      </div>
    </section>
  );
}

export function GrowthHubPage({ navigate }) {
  const refreshPages = refreshPlanningTopics.map((item) => [item.title, refreshPlanningTopicPath(item), item.description]);
  const freshnessItems = freshnessPages.map((item) => [item.title, freshnessPagePath(item), item.description]);

  return (
    <section className="section sources-band">
      <SectionTitle icon={<Compass />} kicker="Growth" title="Aniimo.games Growth Plan" />
      <p className="section-copy">
        This hub keeps future SEO work tied to Search Console evidence, source updates
        and page-refresh discipline instead of creating duplicate thin pages.
      </p>
      <div className="site-index-grid">
        <LinkGroup title="Refresh Planning" items={refreshPages} navigate={navigate} />
        <LinkGroup title="Freshness Trackers" items={freshnessItems} navigate={navigate} />
        <LinkGroup title="Latest GSC Actions" items={gscLatestObservations.actions.map(([label, action]) => [
          label,
          label.includes("Map") ? "/map/" : label.includes("Localized") ? "/launch/" : label.includes("Character") ? "/aniimo/" : "/",
          action,
        ])} navigate={navigate} />
        <LinkGroup title="Maintenance Pages" items={[
          ["Source Archive", "/source-archive/", "Review official source links and checked dates."],
          ["Known Issues", "/troubleshooting/aniimo-known-issues/", "Review player-facing platform and client issues."],
          ["Update Log", "/updates/", "Track shipped content and source changes."],
          ["Site Index", "/site-index/", "Review all major content hubs and internal links."],
        ]} navigate={navigate} />
      </div>
    </section>
  );
}

export function GlossaryPage({ navigate }) {
  return (
    <section className="section sources-band">
      <SectionTitle icon={<BookOpen />} kicker="Terms" title="Aniimo Glossary" />
      <p className="section-copy">
        Learn the official Aniimo terms that appear across database, map, rewards,
        launch and beginner guide pages.
      </p>
      <div className="site-index-grid">
        {glossaryTopics.map((item) => (
          <article className="link-group" key={item.slug}>
            <h2>{item.term}</h2>
            <p>{item.definition}</p>
            <a className="text-link" href={glossaryTopicPath(item)} onClick={(event) => navigate(event, glossaryTopicPath(item))}>
              Open term guide <ChevronRight size={16} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function MediaPage({ navigate }) {
  return (
    <section className="section sources-band">
      <SectionTitle as="h1" icon={<Map />} kicker="Media" title="Aniimo Images, Screenshots & Media Gallery" />
      <p className="section-copy">
        These compressed images illustrate the guides and regional index. Some files are retained
        from the older site archive; their individual original URLs, capture dates and reuse
        permissions have not all been recovered. They are not offered here as a licensed asset pack.
        For image rights questions, email gachiawiki@gmail.com.
      </p>
      <div className="media-grid">
        {mediaGalleryItems.map((item) => (
          <article className="media-card" key={item.image}>
            <img src={item.image} alt={item.title} width="420" height="236" loading="lazy" decoding="async" />
            <div>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
      <section className="related-section">
        <h2>Media Detail Guides</h2>
        <div className="site-index-grid">
          {mediaDetailTopics.map((item) => (
            <article className="link-group" key={item.slug}>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <a className="text-link" href={mediaDetailTopicPath(item)}>
                Open media guide <ChevronRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>
      <LinkGroup title="Brand & Community Searches" items={[
        ["Aniimo Logo", "/media/aniimo-logo/", "Read brand identification, file-format and source limitations."],
        ["Aniimo Trailers", "/media/aniimo-trailers/", "Track official trailers, gameplay footage and platform clips."],
        ["Aniimo Official Website", "/topics/aniimo-official-website/", "Find official site, Wiki and storefront paths."],
        ["Aniimo Reddit", "/topics/aniimo-reddit/", "Use community discussion as research signal, not final proof."],
      ]} navigate={navigate} />
      <LinkGroup title="Event & Reveal Searches" items={[
        ["PAX East Watchlist", "/topics/aniimo-pax-east/", "Track event footage and announcements only when sources verify them."],
        ["TGS Watchlist", "/topics/aniimo-tgs/", "Check whether an event claim has original supporting evidence."],
        ["Gameplay", "/topics/aniimo-gameplay/", "Connect footage searches to confirmed gameplay systems."],
        ["Demo Status", "/topics/aniimo-demo/", "Separate demo, playtest and closed beta searches."],
      ]} navigate={navigate} />
      <FaqBlock items={[
        ["Why does Aniimo.games compress media?", "Compressed WebP assets improve page speed while preserving useful screenshots, banners and region context."],
        ["Can media pages include unofficial images?", "Archive inclusion does not establish permission to reuse an image. Consult the original rights holder and the official media center for permitted uses; this site does not grant rights to third-party art."],
      ]} />
    </section>
  );
}

export function TroubleshootingPage({ navigate }) {
  return (
    <section className="section sources-band">
      <SectionTitle icon={<Download />} kicker="Help" title="Aniimo Download & Store Availability Troubleshooting" />
      <FieldNotes path="/troubleshooting/" />
      <p className="section-copy">
        Use these pages when a download, store page, login, reward claim or region
        availability path is unavailable on a specific platform or country.
      </p>
      <AnswerStatus status="Watchlist" checked={seasonTwoReviewed} sourceType="Dated official December issue notice and storefront guidance" next="Choose the problem type below, then record platform, country, account, server and time before retrying." />
      <section className="action-priority action-priority-help" aria-label="Troubleshooting starting points">
        <div>
          <span className="eyebrow">Cannot play?</span>
          <h2>Check global status before changing your account.</h2>
          <p>Use the source-labeled server status answer first, then follow the platform-specific path if the issue is local.</p>
          <a className="primary-action" href="/troubleshooting/aniimo-server-status/" onClick={(event) => navigate(event, "/troubleshooting/aniimo-server-status/")}><CheckCircle2 size={18} /> Check server status</a>
        </div>
        <div>
          <span className="eyebrow">Cannot install?</span>
          <h2>Confirm store, device and country.</h2>
          <p>Use official listings rather than APK mirrors or reposted clients when a platform page is unavailable.</p>
          <a className="secondary-action" href="/download/" onClick={(event) => navigate(event, "/download/")}><Download size={18} /> Choose a platform</a>
        </div>
      </section>
      <LinkGroup title="Start With Your Problem" items={[
        ["Cannot log in or load", "/troubleshooting/aniimo-server-status/", "Check official status and known launch issues before resetting anything."],
        ["Store page or install button missing", "/troubleshooting/aniimo-download-not-available/", "Check device, country, storefront account and official listing status."],
        ["Reward or pre-registration issue", "/troubleshooting/aniimo-pre-registration-not-working/", "Check campaign account, region and store details."],
        ["Code does not work", "/codes/", "Check official status, expiry, platform and region."],
        ["Controller or button prompts", "/topics/aniimo-controller-support/", "Use the official Steam Input path on PC; keep console and mobile checks separate."],
      ]} navigate={navigate} />
      <LaunchStatusPanel title="Live Issue Status" entries={launchStatusEntries.filter((entry) => ["server", "known-issues", "pc-console", "mobile"].includes(entry.id))} />
      <div className="site-index-grid">
        {troubleshootingTopics.map((item) => (
          <article className="link-group" key={item.slug}>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <a className="text-link" href={troubleshootingTopicPath(item)} onClick={(event) => navigate(event, troubleshootingTopicPath(item))}>
              Open troubleshooting guide <ChevronRight size={16} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function SourceArchivePage() {
  return (
    <section className="section sources-band">
      <SectionTitle icon={<CheckCircle2 />} kicker="Sources" title="Aniimo Source Archive" />
      <p className="section-copy">
        This archive records the official sources used by Aniimo.games and which content
        areas each source supports. It helps future updates stay source-aware.
      </p>
      <div className="source-list">
        {sourceArchiveItems.map((item) => (
          <a className="source-row" key={item.title} href={item.url} target="_blank" rel="noreferrer">
            <span>{item.title}</span>
            <span>{item.scope} Last checked: {item.lastChecked}.</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function LocalizedArticle({ topic }) {
  const labels = {
    fr: ['Sources et liens', 'Questions fréquentes', 'Sources consultées', 'Nous distinguons les annonces publiées des tests de jeu. Les pages officielles liées ci-dessous peuvent être dans une autre langue.'],
    de: ['Quellen und Links', 'Häufige Fragen', 'Quellen geprüft', 'Veröffentlichte Angaben sind von eigenen Spieltests zu unterscheiden. Die verlinkten Originalquellen können eine andere Sprache verwenden.'],
    es: ['Fuentes y enlaces', 'Preguntas frecuentes', 'Fuentes consultadas', 'Las reglas publicadas se distinguen de las pruebas del juego. Las fuentes originales pueden estar en otro idioma.'],
    pt: ['Fontes e links', 'Perguntas frequentes', 'Fontes consultadas', 'Regras publicadas são diferentes de testes no jogo. As fontes originais podem estar em outro idioma.'],
  }[topic.locale];
  return <article className="section sources-band" lang={topic.locale}>
    <SectionTitle as="h1" icon={<BookOpen />} kicker={topic.locale.toUpperCase()} title={topic.title} />
    <p className="section-copy">{topic.intro}</p>
    {topic.points?.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
    {topic.faq?.length > 0 && <section><h2>{labels[1]}</h2>{topic.faq.map(([q,a]) => <section key={q}><h3>{q}</h3><p>{a}</p></section>)}</section>}
    {topic.relatedGuides?.length > 0 && <section><h2>{topic.locale === 'pt' ? 'Próximos passos' : 'Próximos pasos'}</h2><ul>{topic.relatedGuides.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></section>}
    <section><h2>{labels[0]}</h2><p>{labels[2]}: {topic.checked || sourceLastChecked}. {labels[3]}</p>
      <ul>{(topic.links?.length ? topic.links : [[topic.sourceType || labels[0], topic.source, '']]).map(([title, href, text]) => <li key={href + title}><a href={href}>{title}</a>{text ? ` — ${text}` : ''}</li>)}</ul>
    </section>
  </article>;
}

export function TopicGuidePage({ topic, kicker, icon, children, navigate }) {
  if (["fr", "de", "es", "pt"].includes(topic.locale)) return <LocalizedArticle topic={topic} />;
  const isSupport = ["aniimo-server-status", "aniimo-known-issues"].includes(topic.slug);
  const playerWorkflow = Boolean(topic.playerWorkflow);
  const relatedLinks = topicRelatedLinks(topic);
  const evidenceQueue = topicEvidenceQueue(topic);
  const intentStatus = searchIntentStatus[topic.slug];
  const statusEntry = intentStatus ? launchStatusEntries.find((entry) => entry.id === intentStatus.statusId) : null;

  return (
    <section className="section sources-band">
      <SectionTitle icon={icon} kicker={kicker} title={topic.title} as="h1" />
      {topic.image && <img className="page-banner" src={topic.image} alt={topic.title} width="1600" height="900" loading="lazy" decoding="async" />}
      <p className="section-copy">{topic.intro}</p>
      {topic.quickLinks && <nav className="hero-actions section-actions" aria-label="Quick destinations">{topic.quickLinks.map(([label, href]) => <a className="secondary-action" key={href} href={href} onClick={href.startsWith("/") ? (event) => navigate?.(event, href) : undefined}>{label}</a>)}</nav>}
      {topic.slug === "aniimo-elements" && <ElementMatchupExplorer navigate={navigate} />}
      {topic.slug === "aniimo-season-2" && <SeasonTwoEvolutionDiagram navigate={navigate} />}
      {topic.slug === "aniimo-homeland-guide" && <RvProgressionRoadmap />}
      {topic.slug === "aniimo-server-status" && <LiveSupportStatus />}
      {topic.slug === "aniimo-known-issues" && <>
        <InfoPanel title="Start with your symptom" rows={[
          ["Cannot log in / network error", <a className="text-link" href="/troubleshooting/aniimo-server-status/">Check the maintenance schedule and login steps first.</a>],
          ["PS5 / Xbox black screen or lag", "Update and restart, then compare the exact RV, login or menu symptom with the November fix records below."],
          ["Mobile crash or storage warning", "Record device, OS and client build. Galaxy S25 Ultra, Android background downloads and iOS storage are separate cases."],
          ["Rewards or quest progress", "Check the campaign or quest, eligibility and mail expiry. Save the exact failure and time for official support."],
        ]} />
        <LiveIssueTable />
      </>}
      {!isSupport && !playerWorkflow && <EvidenceCard conclusion={topic.title} status={topic.status || "Watchlist"} source={topic.source} checked={topic.checked || sourceLastChecked} next="Use the related actions below, then check the linked source before acting." />}
      {topic.slug === "aniimo-discord" && <FieldNotes path={topic.slug === "aniimo-twine-guide" ? `/guides/${topic.slug}/` : `/topics/${topic.slug}/`} />}
      <div className="source-level" aria-label="Source level"><strong>Source level</strong><span>{topic.sourceType || "Editorial review"}</span><span>{topic.gallery ? "Captions identify archive and source limitations." : playerWorkflow ? "Dated rules and practical advice are labeled in the guide." : "Facts and community leads are kept separate."}</span></div>
      {playerWorkflow && <p className="small">Source review: {topic.checked}. {topic.gallery ? "Images reviewed from the existing site archive; original capture dates and individual source URLs are unverified." : "This guide interprets the linked published rules; gameplay has not been independently tested."}</p>}
      {!isSupport && !playerWorkflow && statusEntry && <LaunchStatusPanel title="Answer Status" entries={[statusEntry]} />}
      {!isSupport && !playerWorkflow && intentStatus && <InfoPanel title="What We Are Checking Next" rows={[["Next check", intentStatus.action], ["Page", topic.title]]} />}
      {!playerWorkflow && topic.slug === "is-aniimo-on-switch" && <InfoPanel title="Nintendo Switch Status" rows={[["Current answer", "Aniimo.games does not treat Nintendo Switch or Switch 2 as confirmed without an official store listing or platform announcement."], ["Confirmed paths", "Current tracking covers PC, PlayStation 5, Xbox, iOS and Android storefronts."], ["Next check", `Review official Aniimo news and the source archive. Last site review: ${sourceLastChecked}.`], ["Avoid confusion", "A search result, community post or compatibility question is not evidence of a confirmed Switch release."]]}/>}
      {!playerWorkflow && topic.slug === "aniimo-ps4" && <InfoPanel title="PlayStation Availability Status" rows={[["Current answer", "Aniimo.games tracks PlayStation 5 through the official listing; PS4 is not treated as confirmed."], ["What to verify", "Check the official PlayStation listing and Aniimo news for any separate PS4 announcement."], ["Next step", "If you already have access problems, use Server Status and Known Issues instead of assuming the console is unsupported."], ["Last site review", sourceLastChecked]]}/>}
      {!playerWorkflow && <FieldNotes path={`/${topic.slug}/`} />}

      {!playerWorkflow && <FieldNotes path={`/mechanics/${topic.slug}/`} />}
      {!playerWorkflow && <FieldNotes path={`/guides/${topic.slug}/`} />}

      {!playerWorkflow && topic.slug === "aniimo-discord" && <InfoPanel title="Official Community Path" rows={[
        ["Verification", "Use a Discord destination only when it is linked by Aniimo, Pawprint Studio, or another verified official Aniimo channel."],
        ["Last reviewed", sourceLastChecked],
        ["For maintenance", "Use the server-status page and official Aniimo news as the confirmed incident record; Discord posts can provide an additional official announcement path."],
        ["For codes", "Only official announcements or in-game notices can move a code into the confirmed list."],
      ]} />}
      {!playerWorkflow && topic.slug === "aniimo-egg-heist-guide" && <InfoPanel title="Egg Heist: Current Answer" rows={[
        ["Mode", "Official public material describes Egg Heist as a PVEVP mode in the Lost Isles."],
        ["Season 2 mode check", "Check the current mode screen for entry requirements. Crystal Mine Cavern adds receding tides, and new Talents need Season 2 materials; older Chaos and PvP test requirements are historical references."],
        ["Current event status", eggHeistEventStatus()],
        ["Rank rewards", "Regular rewards reset; eligible unclaimed Season 1 rewards arrive by mail. Promotion Gift Boxes are first-time claims. Exact drop rates and income per run are not established here."],
        ["Still to verify", "Matchmaking, scoring, party limits, route strategy, and final competitive rules require current official or reproducible in-game evidence."],
      ]} />}
      {!playerWorkflow && topic.slug === "aniimo-pre-registro" && <InfoPanel title="Mobile Availability and Reward Status" rows={[
        ["Disponibilidade atual", "Aniimo esta disponivel no iOS e Android. Abra a loja oficial do seu pais e dispositivo."],
        ["Pre-registro", "Trate o pre-registro como uma campanha anterior. Confirme elegibilidade atual e entrega da recompensa antes de supor que existe um resgate pendente."],
        ["Conta e loja", "Use a mesma conta e configuracao de pais esperadas pela loja oficial; depois confirme a versao atual e o aviso da campanha."],
        ["Precisa de ajuda", "Abra o guia mobile ou a pagina de solucao de problemas de recompensas antes de usar instaladores ou listas de codigos nao oficiais."],
      ]} />}
      {(["is-aniimo-pay-to-win", "aniimo-price"].includes(topic.slug)) && <InfoPanel title="Economy Fact Status" rows={[["Confirmed", "Aniimo is free to play; Steam and Google Play identify in-app purchases."], ["Player feedback", "Shop density, paid packs and gacha-like expectations are active discussion topics, not a final mechanism verdict."], ["Not established here", "Whether optional purchases create a competitive advantage, progression gate or mode-specific imbalance."], ["Review standard", "Official purchase detail plus repeatable live-game evidence of cost, earnable alternatives and impact."]]} />}
      {(["is-aniimo-pay-to-win", "aniimo-price"].includes(topic.slug)) && <InfoPanel title={postLaunchEvidence.monetization.title} rows={postLaunchEvidence.monetization.rows} />}
      {!playerWorkflow && (["aniimo-beginner-tips", "aniimo-first-hour-guide", "aniimo-beginner-mistakes"].includes(topic.slug)) && <InfoPanel title="First Week: Evidence-First Priorities" rows={postLaunchEvidence.firstWeek} />}
      {(["aniimo-download-not-available", "aniimo-region-availability"].includes(topic.slug)) && <InfoPanel title="Mobile Issue Triage" rows={postLaunchEvidence.mobileTroubleshooting} />}
      {topic.gallery?.length > 0 && <section aria-label="Image gallery" className="topic-gallery">
        <h2>Browse images</h2>
        <div className="media-grid">{topic.gallery.map(item => <figure className="media-card" key={item.image}>
          <img src={item.image} alt={item.alt} width="1600" height="900" loading="lazy" decoding="async" />
          <figcaption><h3>{item.title}</h3><p>{item.caption}</p><p><a className="text-link" href="https://www.aniimo.com/media-center">Official media center and usage terms</a></p><a className="text-link" href={item.href}>{item.linkLabel}</a></figcaption>
        </figure>)}</div>
      </section>}
      <DecisionTable data={topic.decision} />
      {topic.slug === "aniimo-locations" && <HabitatDirectory navigate={navigate} />}
      {topic.comparison && <div className="table-shell topic-comparison" role="region" aria-label={topic.comparison.caption} tabIndex={0}>
        <table>
          <caption>{topic.comparison.caption}</caption>
          <thead><tr>{topic.comparison.headers.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead>
          <tbody>{topic.comparison.rows.map(([label, ...cells]) => <tr key={label}><th scope="row">{label}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>}
      <EditorialBlock title="Key Points" items={topic.points} />
      {topic.links?.length > 0 && <LinkGroup title="Sources and related guides" items={topic.links} navigate={navigate} />}
      {!isSupport && !playerWorkflow && evidenceQueue && <EvidenceQueue queue={evidenceQueue} />}
      {topic.slug === "aniimo-known-issues" && <InfoPanel title="Historical October iOS storage notice" rows={[["Official symptom", "Some iOS players may see insufficient-storage errors even with more than 30 GB free."], ["Historical requirement", "The October notice described more than 40 GB temporary space and approximately 20 GB installed size. November 12 improves storage checks; use the current client requirement."], ["Historical compensation announcement", "The October notice announced Sparkling Cube ×1, Vein Essence ×5 and Glimmer ×300 by mail. Current eligibility and claim availability have not been verified."], ["Safe next step", "Free the required temporary space, use the official store/client, then check the in-game notice. Do not use unofficial installers."], ["Source", <a href={officialLinks.octoberIosStorageNotice} target="_blank" rel="noreferrer">Official X notice</a>]]} />}
      {children}
      {!playerWorkflow && <EditorialBlock title="Next Checks" items={relatedLinks.map(([label, href, text]) => [
        label,
        <a className="text-link" href={href}>{text} <ChevronRight size={16} /></a>,
      ])} />}
      <FaqBlock items={topic.faq} />
      <FeedbackPanel topic={topic.title} />
      <div className="hero-actions section-actions topic-next-actions">
        <a className="primary-action" href="/guides/" onClick={(event) => navigate?.(event, "/guides/")}><BookOpen size={18} /> Browse related guides</a>
        <a className="secondary-action" href={topic.source} target="_blank" rel="noreferrer"><Search size={18} /> Check official source</a>
      </div>
    </section>
  );
}

function eggHeistEventStatus() {
  const event = liveUpdate.events.find((item) => item.name === "Operation: Egg Heist — Season 2");
  return event ? eventStatus(event) : "Check official update";
}

function LiveSupportStatus() {
  return (
    <>
      <AnswerStatus status={liveSupportStatus.status} checked={liveSupportStatus.lastChecked} sourceType={liveSupportStatus.sourceType} next={liveSupportStatus.nextAction} />
      <InfoPanel title="Server availability: what is known" rows={[
        ["Current state", liveSupportStatus.state],
        ["Last checked", liveSupportStatus.lastChecked],
        ["Platform scope", liveSupportStatus.platformScope],
        ["What this means", liveSupportStatus.summary],
      ]} />
      <div className="hero-actions section-actions">
        <a className="primary-action" href="/troubleshooting/aniimo-known-issues/">Open known issues <ChevronRight size={16} /></a>
        <a className="secondary-action" href="/download/">Check official downloads <ChevronRight size={16} /></a>
        <a className="secondary-action" href="https://www.aniimo.com/newslist" target="_blank" rel="noreferrer">Read official news <ChevronRight size={16} /></a>
      </div>
      <section className="related-section">
        <h2>Confirmed Maintenance History</h2>
        <div className="table-shell freshness-table">
          <table>
            <thead><tr><th>Date</th><th>State</th><th>Scope</th><th>Detail</th><th>Source</th></tr></thead>
            <tbody>{liveSupportStatus.incidentHistory.map((incident) => <tr key={`${incident.date}-${incident.state}`}><td>{incident.date}</td><td>{incident.state}</td><td>{incident.scope}</td><td>{incident.detail}</td><td><a className="text-link" href={incident.source} target="_blank" rel="noreferrer">Official notice</a></td></tr>)}</tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function LiveIssueTable() {
  const current = liveIssueRegistry.filter((item) => item.checked >= issueReviewDate);
  const historical = liveIssueRegistry.filter((item) => item.checked < issueReviewDate);
  const table = (items) => <div className="table-shell freshness-table"><table>
    <thead><tr><th>Category</th><th>Issue</th><th>Affected scope</th><th>Status</th><th>Safe next step</th><th>Checked</th></tr></thead>
    <tbody>{items.map((item) => <tr key={item.issue}><td>{item.category || "General"}</td><td>{item.issue}</td><td>{item.platforms}</td><td><StatusBadge status={item.status} /></td><td>{item.workaround} <a className="text-link" href={item.source} target="_blank" rel="noreferrer">Source</a></td><td>{item.checked}</td></tr>)}</tbody>
  </table></div>;
  return <section className="related-section">
    <h2>December 23–25 known issues and dated fixes</h2>
    <p className="section-copy">These {current.length} issues were still listed or confirmed in official notices reviewed {issueReviewDate}–2026-12-25. Check your platform, client build, server and later notices before treating a symptom as still unresolved. Watchlist means the resolution needs another check, not that every player is affected.</p>
    {table(current)}
    <details className="event-archive"><summary>Earlier reports and troubleshooting ({historical.length})</summary><p>These records retain their earlier review dates. A rolling source page may have changed; an earlier entry is not evidence of a current defect.</p>{table(historical)}</details>
  </section>;
}

function FeedbackPanel({ topic }) {
  const [kind, setKind] = useState("Correction");
  const [notes, setNotes] = useState("");
  function exportFeedback() {
    const payload = `Aniimo.games feedback\nPage: ${topic}\nType: ${kind}\nNotes: ${notes}\nURL: ${window.location.href}`;
    navigator.clipboard?.writeText(payload);
  }
  return <section className="feedback-panel"><h2>Report a correction or missing detail</h2><p>Prepare a review note locally; it is not published automatically.</p><div className="feedback-controls"><select value={kind} onChange={(event) => setKind(event.target.value)} aria-label="Feedback type"><option>Correction</option><option>Missing detail</option><option>Broken link</option><option>Source update</option></select><textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="What should be checked? Include a source URL or platform details." aria-label="Feedback notes" /><button type="button" className="secondary-action" onClick={exportFeedback}>Copy report</button></div></section>;
}

function topicRelatedLinks(topic) {
  const slug = topic.slug || "";
  const links = [
    ["Launch Day", "/launch-day/", "Open the launch-day command center"],
    ["Official Sources", "/source-archive/", "Check the source archive"],
  ];
  const exactLinks = topicExactRelatedLinks(slug);

  if (exactLinks) {
    links.push(...exactLinks);
    return links;
  }

  if (slug === "aniimo-server-status") {
    links.push(
      ["Known Issues", "/troubleshooting/aniimo-known-issues/", "Check platform-specific login, store and reward guidance"],
      ["Download", "/download/", "Open the matching official storefront"],
      ["Official Community", "/topics/aniimo-discord/", "Verify official announcements and avoid fake invites"],
    );
    return links;
  }

  if (slug === "aniimo-known-issues") {
    links.push(
      ["Server Status", "/troubleshooting/aniimo-server-status/", "Check whether a confirmed outage or maintenance notice exists"],
      ["Mobile Download", "/platforms/mobile/", "Check country, device and storefront availability"],
      ["Codes and Rewards", "/codes/", "Keep code and reward claim troubleshooting separate"],
    );
    return links;
  }

  if (slug === "aniimo-discord") {
    links.push(
      ["Server Status", "/troubleshooting/aniimo-server-status/", "Read the dated status and maintenance answer"],
      ["Known Issues", "/troubleshooting/aniimo-known-issues/", "Check source-labeled platform guidance"],
      ["Codes", "/codes/", "Confirm codes through official notices or the game client"],
    );
    return links;
  }

  if (slug === "aniimo-egg-heist-guide") {
    links.push(
      ["Events", "/events/", "Check the official event schedule and requirements"],
      ["Known Issues", "/troubleshooting/aniimo-known-issues/", "Check current support guidance before diagnosing access"],
      ["Mechanics", "/mechanics/", "Review confirmed Twine and gameplay terminology"],
    );
    return links;
  }

  if (slug === "aniimo-pre-registro") {
    links.push(
      ["Aniimo Mobile", "/platforms/mobile/", "Verifique iOS, Android, pais e dispositivo"],
      ["Recompensas", "/rewards/", "Confira status e elegibilidade de recompensas oficiais"],
      ["Solucao de problemas", "/troubleshooting/aniimo-pre-registration-not-working/", "Verifique conta, campanha e disponibilidade"],
    );
    return links;
  }

  if (slug.includes("apk") || slug.includes("torrent") || slug.includes("beta-key")) {
    links.push(
      ["Safe Download", "/download/", "Use official download paths"],
      ["Known Issues", "/troubleshooting/aniimo-known-issues/", "Check launch issue notes"],
    );
  } else if (slug.includes("steam") || slug.includes("game-pass") || slug.includes("ps4") || slug.includes("cross-save") || slug.includes("controller") || slug.includes("system-requirements")) {
    links.push(
      ["Platform Hub", "/download/", "Compare official platform links"],
      ["Release Date", "/release-date/", "Check platform timing"],
    );
  } else if (slug.includes("discord") || slug.includes("reddit") || slug.includes("official-website")) {
    links.push(
      ["Source Archive", "/source-archive/", "Verify official and community links"],
      ["Updates", "/updates/", "Review freshness updates"],
    );
  } else if (slug.includes("trailer") || slug.includes("logo") || slug.includes("pax") || slug.includes("tgs")) {
    links.push(
      ["Media Gallery", "/media/", "Browse media and asset notes"],
      ["News Tracker", "/topics/aniimo-news/", "Check official news freshness"],
    );
  } else if (slug.includes("gameplay") || slug.includes("combat") || slug.includes("solo") || slug.includes("review") || slug.includes("demo") || slug.includes("mmo") || slug.includes("evolution-list") || slug.includes("locations") || slug.includes("shiny") || slug.includes("aniilog") || slug.includes("carried-items")) {
    links.push(
      ["Beginner Guide", "/beginner-guide/", "Start with source-safe beginner notes"],
      ["Mechanics Hub", "/mechanics/", "Review mechanics and verification pages"],
    );
  } else {
    links.push(
      ["Download", "/download/", "Find official platform links"],
      ["Release Date", "/release-date/", "Check launch timing"],
    );
  }

  if (slug === "aniimo-reddit") {
    links.push(
      ["Verified Launch Answer", "/release-date/", "Check confirmed launch timing"],
      ["Official Game Download", "/download/", "Use safe platform download paths"],
      ["Creature Database", "/aniimo/", "Search named creatures and evolutions"],
    );
  }

  return links;
}

function topicExactRelatedLinks(slug) {
  const map = {
    "aniimo-download": [
      ["Aniimo Mobile", "/pt-br/aniimo-mobile/", "Verifique Android, iOS, conta e disponibilidade regional"],
      ["Problemas conhecidos", "/troubleshooting/aniimo-known-issues/", "Confira login, atualização, armazenamento e instalação"],
      ["Site oficial", "/pt-br/aniimo-site-oficial/", "Abra os links oficiais e evite instaladores modificados"],
    ],
    "aniimo-codigos": [
      ["Recompensas", "/pt-br/aniimo-recompensas/", "Separe recompensas de campanha de códigos ativos"],
      ["Pré-registro", "/pt-br/aniimo-pre-registro/", "Verifique conta, campanha e entrega de itens"],
      ["Problemas conhecidos", "/troubleshooting/aniimo-known-issues/", "Confira problemas de resgate, login e correio dentro do jogo"],
    ],
    "aniimo-pre-registro": [
      ["Aniimo Mobile", "/pt-br/aniimo-mobile/", "Verifique loja, país, dispositivo e conta"],
      ["Recompensas", "/pt-br/aniimo-recompensas/", "Consulte status de campanha e entrega"],
      ["Códigos", "/pt-br/aniimo-codigos/", "Não confunda recompensa de pré-registro com código ativo"],
    ],
    "aniimo-mobile": [
      ["Download oficial", "/pt-br/aniimo-download/", "Abra as fontes oficiais para Android, iOS e PC"],
      ["Pré-registro e recompensas", "/pt-br/aniimo-pre-registro/", "Confira campanhas antigas e entrega de itens"],
      ["Problemas conhecidos", "/troubleshooting/aniimo-known-issues/", "Resolva login, atualização e instalação"],
    ],
    "aniimo-site-oficial": [
      ["Download oficial", "/pt-br/aniimo-download/", "Escolha uma loja oficial para o seu dispositivo"],
      ["Status do servidor", "/troubleshooting/aniimo-server-status/", "Confira manutenção e problemas de login"],
      ["Códigos e recompensas", "/pt-br/aniimo-codigos/", "Use apenas anúncios e fontes verificadas"],
    ],
    "aniimo-launch-tracker": [
      ["Status do servidor", "/troubleshooting/aniimo-server-status/", "Confira manutenção, disponibilidade e login"],
      ["Download oficial", "/pt-br/aniimo-download/", "Abra a loja oficial adequada ao seu dispositivo"],
      ["Códigos e recompensas", "/pt-br/aniimo-codigos/", "Verifique campanhas, códigos e status de entrega"],
    ],
    "aniimo-cross-save": [
      ["Crossplay", "/compare/aniimo-crossplay/", "Compare platform matchmaking status"],
      ["Platform Pages", "/download/", "Check official platform availability"],
      ["Known Issues", "/troubleshooting/aniimo-known-issues/", "Track account and platform problems"],
    ],
    "aniimo-controller-support": [
      ["Best Settings", "/aniimo-best-settings/", "Prepare input and camera checks"],
      ["Steam Deck", "/topics/aniimo-steam-deck/", "Check handheld compatibility"],
      ["Platform Pages", "/download/", "Compare platform-specific controls"],
    ],
    "aniimo-system-requirements": [
      ["Download", "/download/", "Find official storefront paths"],
      ["Best Settings", "/aniimo-best-settings/", "Track performance settings after launch"],
      ["Black Screen", "/troubleshooting/aniimo-known-issues/", "Watch launch stability reports"],
    ],
    "aniimo-combat": [
      ["Roles Guide", "/aniimo-roles/", "Compare DPS, Support, Heal and BREAK tags"],
      ["Elements Guide", "/aniimo-elements/", "Browse element collections"],
      ["Twine Abilities", "/mechanics/twine-abilities/", "Track combat and traversal uses"],
    ],
    "aniimo-solo": [
      ["Beginner Guide", "/beginner-guide/", "Start with solo-friendly launch planning"],
      ["Egg Heist", "/guides/aniimo-egg-heist-guide/", "Check team-mode boundaries"],
      ["Multiplayer", "/compare/aniimo-multiplayer/", "Compare online-system status"],
    ],
    "aniimo-evolution-list": [
      ["Evolution Hub", "/evolution/", "Browse form and evolution coverage"],
      ["Stages", "/aniimo/", "Start with stage collection pages"],
      ["Database", "/aniimo/", "Search Aniimo by family and stage"],
    ],
    "aniimo-locations": [
      ["Map", "/map/", "Open region and route guides"],
      ["Source Archive", "/source-archive/", "Review sources behind route and creature guidance"],
      ["Region Availability", "/troubleshooting/aniimo-region-availability/", "Check regional access notes"],
    ],
    "aniimo-vs-temtem": [
      ["Multiplayer", "/compare/aniimo-multiplayer/", "Check online-system claims"],
      ["Co-Op", "/compare/aniimo-coop/", "Separate team play from open-world co-op"],
      ["Gameplay", "/topics/aniimo-gameplay/", "Review confirmed Aniimo systems"],
    ],
    "games-like-aniimo": [
      ["Pokemon-Style Comparison", "/compare/aniimo-vs-pokemon/", "Compare creature-collecting intent"],
      ["Palworld-Style Comparison", "/compare/aniimo-vs-palworld/", "Compare open-world expectations"],
      ["Gameplay", "/topics/aniimo-gameplay/", "Return to confirmed Aniimo features"],
    ],
    "aniimo-codes-not-working": [
      ["Active Codes", "/codes/", "Check whether a code is confirmed active"],
      ["How to Redeem", "/codes/", "Prepare redeem-flow checks"],
      ["Known Issues", "/troubleshooting/aniimo-known-issues/", "Track launch error reports"],
    ],
  };

  return map[slug];
}

function topicEvidenceQueue(topic) {
  const slug = topic.slug || "";
  if (slug.includes("multiplayer") || slug.includes("coop") || slug.includes("pvp") || slug.includes("ai") || slug.includes("reddit") || slug.includes("discord")) return launchEvidenceQueues.launchExperience;
  if (slug.includes("code") || slug.includes("beta-key")) return launchEvidenceQueues.codes;
  if (slug.includes("apk") || slug.includes("torrent") || slug.includes("download") || slug.includes("steam") || slug.includes("game-pass") || slug.includes("ps4") || slug.includes("cross-save") || slug.includes("controller") || slug.includes("system-requirements")) return launchEvidenceQueues.download;
  if (slug.includes("pax") || slug.includes("tgs") || slug.includes("trailer") || slug.includes("logo")) return launchEvidenceQueues.events;
  if (slug.includes("shiny") || slug.includes("aniilog") || slug.includes("carried-items")) return launchEvidenceQueues.variants;
  if (slug.includes("gameplay") || slug.includes("combat") || slug.includes("solo") || slug.includes("review") || slug.includes("demo") || slug.includes("mmo") || slug.includes("twine") || slug.includes("egg-heist") || slug.includes("lost-isles") || slug.includes("evolution-list") || slug.includes("locations")) return launchEvidenceQueues.gameplay;
  return null;
}

function EvidenceQueue({ queue }) {
  return (
    <section className="related-section">
      <h2>{queue.title}</h2>
      <div className="table-shell freshness-table">
        <table>
          <thead>
            <tr>
              <th>Field</th>
              <th>Evidence Needed</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {queue.rows.map(([field, evidence, status]) => (
              <tr key={field}>
                <td>{field}</td>
                <td>{evidence}</td>
                <td>{status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function BeginnerTopicPage({ topic, navigate }) {
  if (topic.playerWorkflow) return <TopicGuidePage topic={topic} navigate={navigate} icon={<BookOpen />} kicker="Beginner" />;
  return (
    <section className="section guide-band">
      <SectionTitle icon={<BookOpen />} kicker="Beginner" title={topic.title} />
      <p className="section-copy">{topic.intro}</p>
      {topic.checked && <p className="small">Source reviewed {topic.checked}: <a href={topic.source} target="_blank" rel="noreferrer">official update notice</a>.</p>}
      <EditorialBlock title="Guide Notes" items={topic.points} />
      <RelatedAniimo title="Useful Aniimo To Compare" items={aniimo.filter((item) => item.element !== "Unknown").slice(0, 6)} navigate={navigate} />
      <FaqBlock items={topic.faq} />
    </section>
  );
}

export function DownloadTopicPage({ topic }) {
  return (
    <section className="section split-section download-band">
      <div>
        <SectionTitle icon={<Download />} kicker="Download" title={topic.title} />
        <p className="section-copy">{topic.intro}</p>
        <EditorialBlock title="Download Checklist" items={topic.points} />
      </div>
      <div className="platform-list">
        {platforms.map((item) => (
          <article key={item.name} className="platform-card">
            <div>
              <h3>{item.name}</h3>
              <p className="platform-action">{item.action}</p>
              <p>{item.note}</p>
              <a className="text-link" href={item.url} target="_blank" rel="noreferrer">
                Official source <ChevronRight size={16} />
              </a>
            </div>
            <StatusBadge status={platformStatusByName[item.name]?.status || item.status} />
          </article>
        ))}
      </div>
    </section>
  );
}

export function CodeRewardTopicPage({ topic }) {
  return (
    <section className="section sources-band">
      <SectionTitle icon={<Gift />} kicker="Codes & Rewards" title={topic.title} />
      <p className="section-copy">{topic.intro}</p>
      <RewardGrid />
      <SeoGuideBlock items={seoGuides.codes} />
      <FaqBlock items={faqs.codes} />
    </section>
  );
}

export function NewsTopicPage({ topic }) {
  return (
    <section className="section updates-band">
      <SectionTitle icon={<CalendarDays />} kicker="News" title={topic.title} as="h1" />
      <p className="section-copy">{topic.summary}</p>
      {topic.points && <div className="guide-list">{topic.points.map(([title, text]) => <GuideItem key={title} title={title} text={text} />)}</div>}
      <div className="detail-panels">
        <InfoPanel title="Source" rows={[["Published", topic.date], ["Source checked", topic.checked || "Not rechecked in this review"], ["Official source", topic.source], ["Status", "Tracked from public source material"]]} />
        <InfoPanel title="Next Review" rows={[["Release pages", "Refresh if date, platform or unlock wording changes."], ["Rewards", "Refresh if milestone or claim text changes."], ["Codes", "Refresh only when an official redeemable string appears."]]} />
      </div>
      <a className="text-link" href={topic.source} target="_blank" rel="noreferrer">
        Official source <ChevronRight size={16} />
      </a>
    </section>
  );
}

export function LocationTopicPage({ region, navigate }) {
  const regionAniimo = aniimo.filter((item) => (item.habitats || [item.region]).includes(region.wikiHabitat || region.name));
  const startHere = region.map?.startHere || ["Choose one creature, resource or travel objective.", "Use the region filter before opening all map markers.", "Confirm weather, time and encounter state in the live client."];

  return (
    <section className="section sources-band">
      <SectionTitle icon={<Map />} kicker="Locations" title={`${region.name} Aniimo Location Guide`} as="h1" />
      <p className="section-copy">
        Choose a source-listed {region.name} Aniimo and form, then use the map to plan a visit.
        A habitat record identifies an area; it does not guarantee a particular pin is active.
      </p>
      <RegionImage region={region} />
      <div className="detail-panels">
        <InfoPanel title="Region Focus" rows={[["Theme", region.theme], ["Mechanics", region.mechanics.join(", ")], ["Status", region.status]]} />
        <InfoPanel title="Before travelling" rows={region.checklist.map((item, index) => [`Check ${index + 1}`, item])} />
      </div>
      <section className="section compact-section" aria-label={`${region.name} route starting steps`}><SectionTitle icon={<Compass />} kicker="Start here" title={`Get a useful ${region.name} route in three steps`} />{region.map?.searchIntent && <p className="section-copy">{region.map.searchIntent}</p>}<div className="guide-columns">{startHere.map((step, index) => <GuideItem key={step} title={`Step ${index + 1}`} text={step} />)}</div></section>
      {region.map && <section className="location-map-link" aria-label={`${region.name} map link`}><div><span className="eyebrow">Plan the route</span><h2>Open the {region.name} community map</h2><p>{region.map.mapSummary}</p></div><a className="primary-action" href={region.map.mapUrl} target="_blank" rel="noreferrer"><Map size={18} /> Open map</a><p className="small">External community markers are planning aids. Confirm the encounter in the live game before treating a marker as permanent.</p></section>}
      <div className="hero-actions section-actions"><a className="secondary-action" href={regionPath(region)} onClick={(event) => navigate(event, regionPath(region))}><Compass size={16} /> Open full {region.name} guide</a><a className="secondary-action" href="/codes/" onClick={(event) => navigate(event, "/codes/")}><Gift size={16} /> Check rewards and codes</a><a className="secondary-action" href="/topics/aniimo-controller-support/" onClick={(event) => navigate(event, "/topics/aniimo-controller-support/")}><CheckCircle2 size={16} /> Controller help</a></div>
      <RelatedAniimo title={`${region.name} Aniimo`} items={regionAniimo} navigate={navigate} />
    </section>
  );
}

export function ChoiceTopicPage({ topic, navigate }) {
  const picks = choiceCandidates(topic, aniimo);
  const comparisonPath = compareSelectionPath(picks);
  return (
    <section className="section sources-band">
      <SectionTitle icon={<Sparkles />} kicker="Choose by job and form" title={topic.title} as="h1" />
      <p className="section-copy">{topic.intro}</p>
      <p className="small">Official-source comparison reviewed {choiceReviewDate}. Candidate order is not a strength ranking.</p>
      {topic.slug === "aniimo-tier-list" && <SeasonTwoTierVisual navigate={navigate} />}
      <div className="detail-panels">{topic.points.map(([title, text]) => <InfoPanel key={title} title={title} rows={[["How to use it", text]]} />)}</div>
      <div className="tool-actions"><a className="secondary-action" href={comparisonPath} onClick={event => navigate(event, comparisonPath)}>Compare first {Math.min(4, picks.length)} candidates <ChevronRight size={16} /></a><a className="text-link" href="/team-builder/" onClick={event => navigate(event, "/team-builder/")}>Build a party shortlist <ChevronRight size={16} /></a></div>
      <h2>{picks.length} reviewed candidates{["best-starter-aniimo", "aniimo-tier-list"].includes(topic.slug) ? " to illustrate different jobs" : " in this category"}</h2>
      <p className="section-copy">This covers the site’s reviewed records, not the full official roster. Read each form’s skill conditions; matching a role does not prove the same effect or accessibility.</p>
      <div className="aniimo-grid">{picks.map(item => (
        <article className="aniimo-card" key={item.id}>
          <CreatureImage item={item} />
          <div><div className="card-heading"><h3>{item.name}</h3><StatusBadge status={item.status} /></div>
            <p><strong>{item.sourceForm} form · {item.element} · {item.role}</strong></p>
            <p>Listed habitats: {item.habitats?.join(", ") || "No habitat listed on the reviewed page"}.</p>
            <p>{item.ability}</p>
            <details><summary>Read {item.skills.length} displayed skills</summary>{item.skills.map(([name, text]) => <p key={name}><strong>{name}:</strong> {text}</p>)}</details>
            <a className="text-link" href={aniimoPath(item)} onClick={event => navigate(event, aniimoPath(item))}>View form guide <ChevronRight size={16} /></a>
            <p><a className="text-link" href={item.source} target="_blank" rel="noreferrer">Official {item.sourceForm}-form source</a></p>
          </div>
        </article>
      ))}</div>
      <LinkGroup title="Sources and related guides" items={topic.links.map(([label, href]) => [label, href, ""])} navigate={navigate} />
      <FaqBlock items={topic.faq} />
    </section>
  );
}

function LinkGroup({ title, items, navigate }) {
  return (
    <article className="link-group">
      <h2>{title}</h2>
      <div className="link-list">
        {items.map(([label, href, text]) => (
          <a key={href} href={href} onClick={(event) => { if (navigate && href.startsWith("/")) navigate(event, href); }}>
            <strong>{label}</strong>
            <span>{text}</span>
          </a>
        ))}
      </div>
    </article>
  );
}

export function BestAniimoPage({ navigate }) {
  return <section className="section sources-band">
    <SectionTitle icon={<Sparkles />} kicker="Choose the missing job" title={choiceHub.title} as="h1" />
    <p className="section-copy">{choiceHub.intro}</p>
    <p className="small">Official-source decision guides reviewed {choiceReviewDate}.</p>
    <div className="detail-panels">{choiceHub.points.map(([title,text]) => <InfoPanel key={title} title={title} rows={[["What to check",text]]} />)}</div>
    <LinkGroup title="Choose a comparison guide" items={choiceTopics.map(topic => [topic.title,choiceTopicPath(topic),topic.description])} navigate={navigate} />
    <LinkGroup title="Understand the skill conditions" items={[["Healing versus REGEN", "/guides/aniimo-healing-vs-regen/", "HP, shields and energy need different checks."],["BREAK and control", "/guides/aniimo-break-and-control/", "Stacks, sleep and tunneling limits."],["Compare forms", "/compare/aniimo/", "Put up to four reviewed forms side by side."],["Party shortlist", "/team-builder/", "Save and share the forms you want to try."]]} navigate={navigate} />
    <FaqBlock items={choiceHub.faq} />
  </section>;
}

export function PlatformPage({ type }) {
  const platformMap = {
    steam: {
      title: "Aniimo Steam Download Guide",
      intro: "Aniimo is live on Steam. Use the official store page for the current client, system requirements and platform-specific update notices.",
      names: ["Steam"],
      image: "/images/media/aniimo-steam-store.webp",
      notes: [
        { title: "Use the official Steam listing", body: "Install Aniimo only from Steam or the official Aniimo website. Avoid reposted launchers, modified clients and download mirrors." },
        { title: "System requirements", body: "Steam lists 40GB available storage, 8GB RAM minimum and 16GB RAM recommended. Recheck the store page before a large update." },
        { title: "Account planning", body: "Use the Aniimo account you plan to continue with on mobile. Official launch news says PC and mobile share data when the same account is used." },
      ],
    },
    mobile: {
      title: "Aniimo Mobile Download Guide",
      intro: "Aniimo mobile is live through official iOS and Android storefronts. Check the store in your country and on your device before relying on a search result or APK listing.",
      names: ["App Store", "Google Play"],
      image: "/images/media/aniimo-google-play-store.webp",
      notes: [
        { title: "Use official mobile listings", body: "Use the App Store or Google Play listing linked here. Do not use APK mirrors, repackaged clients or account-login pages promoted in social posts." },
        { title: "Mobile store check", body: `Mobile launched on ${releaseInfo.mobile}. Check your country, store account, device compatibility and listing publisher before treating a missing button as an outage.` },
        { title: "Continue the right account", body: "Official launch news says PC and mobile share the same data with the same Aniimo account. Confirm the intended account and server before creating another character." },
      ],
    },
    ps5: {
      title: "Aniimo on PS5: Store & Server Guide",
      intro: "Aniimo is live on PlayStation 5. Use the official PlayStation listing and confirm the PSN region before treating a storefront difference as an availability problem.",
      names: ["PlayStation 5"],
      image: "/images/media/aniimo-playstation-store.webp",
      notes: [
        { title: "Use the PlayStation listing", body: "Install from the official PlayStation listing or official Aniimo links. Avoid third-party download pages and account offers." },
        { title: "Server region", body: "Official support guidance says the PS5 server is assigned from the PSN account region. Data on different servers is independent." },
        { title: "Purchased content", body: "Claim a PS5 pre-order pack by first logging in on PS5. Linked items can then be used on other platforms within the same server." },
      ],
    },
    xbox: {
      title: "Aniimo on Xbox: Store & Access Guide",
      intro: "Aniimo is live on Xbox. Use the official Xbox listing for access, account and regional storefront details.",
      names: ["Xbox"],
      image: "/images/media/aniimo-xbox-store.webp",
      notes: [
        { title: "Use the Xbox listing", body: "Install from the official Xbox store or official Aniimo links. Avoid download pages that ask for account details or separate launchers." },
        { title: "Cloud access", body: "Official pre-download guidance links Xbox Cloud Gaming. Streaming availability and playtime depend on the Microsoft account and a stable connection." },
        { title: "Purchased content", body: "Claim an Xbox pre-order pack by first logging in on Xbox. Linked items can then be used on other platforms within the same server." },
      ],
    },
    "epic-games": {
      title: "Aniimo Epic Games Store Download Guide",
      intro: "Aniimo is live through the official Epic Games Store listing. Check that listing for client access and platform notices.",
      names: ["Epic Games Store"],
      image: "/images/media/aniimo-steam-store.webp",
      notes: [
        { title: "Use the Epic listing", body: "Install Aniimo from the official Epic Games Store page or the official Aniimo website." },
        { title: "Current client", body: "Use the store client to obtain updates. Do not substitute old beta files, reposted installers or unofficial patches." },
        { title: "Account planning", body: "Use the Aniimo account you intend to continue with on mobile, and check server selection before creating a second character." },
      ],
    },
    ios: {
      title: "Aniimo iOS Download & App Store Guide",
      intro: "Aniimo iOS is live through the official App Store listing. Country, account and device compatibility can still affect visibility.",
      names: ["App Store"],
      image: "/images/media/aniimo-google-play-store.webp",
      notes: [
        { title: "Use the App Store", body: "Use the official App Store listing when it is visible in your region. Do not install enterprise profiles or unofficial sideloaded clients." },
        { title: "Availability", body: `iOS launched on ${releaseInfo.mobile}. Check your country, App Store account and device compatibility if the install button is missing.` },
        { title: "Account continuation", body: "Sign in with the same Aniimo account used on PC to continue shared data. Confirm the server before creating a new character." },
      ],
    },
    android: {
      title: "Aniimo Android Download & Google Play Guide",
      intro: "Aniimo Android is live through the official Google Play listing. Country, account and device compatibility can still affect visibility.",
      names: ["Google Play"],
      image: "/images/media/aniimo-google-play-store.webp",
      notes: [
        { title: "Use Google Play", body: "Use the official Google Play page by Pawprint Studio when it is available in your region. Confirm the publisher before installing." },
        { title: "Availability", body: `Android launched on ${releaseInfo.mobile}. Check country, Google Play account and device compatibility if availability differs from reports online.` },
        { title: "APK safety", body: "Avoid APK mirrors, modified clients and installers sent through social posts. This site links only to the official storefront." },
      ],
    },
  };
  const mobileGuide = ['mobile', 'ios', 'android'].includes(type) ? downloadTopics.find(topic => topic.slug === type) : undefined;
  const baseConfig = platformMap[type] || platformMap.steam;
  const platformConfig = mobileGuide ? {...baseConfig, title: mobileGuide.title, intro: mobileGuide.intro, notes: (mobileGuide.points || []).map(([title, body]) => ({title, body}))} : baseConfig;
  const pagePlatforms = platforms.filter((storefront) =>
    platformConfig.names.includes(storefront.name),
  );

  return (
    <section className="section split-section download-band platform-guide">
      <a className="text-link" href="/download/">Back to all download options <ChevronRight size={16} /></a>
      <div>
        <SectionTitle as="h1" icon={<Download />} kicker="Platforms" title={platformConfig.title} />
        {type === "steam" && <FieldNotes path="/platforms/steam/" />}
        {!mobileGuide && platformConfig.image && <img className="page-banner" src={platformConfig.image} alt={`${platformConfig.names.join(" and ")} Aniimo store listing`} width="1600" height="900" loading="lazy" decoding="async" />}
        <p className="section-copy">{platformConfig.intro}</p>
        <SeoGuideBlock compact items={platformConfig.notes} />
        {mobileGuide && <>
          <DecisionTable data={mobileGuide.decision} />
          <section><h2>Mobile installation questions</h2><dl>{(mobileGuide.faq || []).map(([question, answer]) => <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>)}</dl></section>
          <p className="small">Sources re-read December 3, 2026. Device and store eligibility must be checked on your own current listing.</p>
          <nav aria-label="Mobile installation sources and next steps"><ul>{(mobileGuide.links || []).map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></nav>
        </>}
        {!mobileGuide && <>
        <section><h2>Keep your existing character when installing</h2>
          {['ps5', 'xbox'].includes(type) ? <><p>The official September 14 FAQ permits linking an existing Aniimo Pass only in the console's first-login popup. Skipping creates a new Pass; the FAQ says that new Pass cannot subsequently be linked to your existing one. Check the account before confirming.</p><p>{type === 'ps5' ? 'PSN region automatically determines server assignment. Confirm that this server matches the one containing your existing character. The dated FAQ supports PS5 and PS5 Pro, not PS4.' : 'Confirm the Xbox account, intended Aniimo Pass and server before accepting the first-login prompt. A store purchase and a game-account link are separate actions.'}</p></> : type === 'steam' ? <p>For a Steam beta account, the FAQ describes linking Aniimo Pass at the initial prompt, or later through the in-game Email Link option if skipped. This later-link exception should not be applied to consoles.</p> : <p>Confirm the Aniimo account and server containing your existing character before starting a new save. A different server has independent progress; reinstalling the client does not merge servers.</p>}
          <p>The documented cross-platform rule is shared progress with the same account on the same server. Different servers remain independent. If your character appears missing, record the account, server and platform before creating another character or making a purchase.</p>
        </section>
        <section><h2>When the install or update does not work</h2>
          {['steam', 'epic-games'].includes(type) ? <p>Use the official client or store repair tools. The PC FAQ describes launcher Quick Repair and resource verification; a verification counter at 94% is not by itself proof of a freeze. Check available storage and disk activity, preserve the error and avoid deleting account data or disabling security protections.</p> : ['ios', 'android', 'mobile'].includes(type) ? <p>Check the listing using the store account and device you will play on. Record country, operating-system version, available storage and the exact install error. A missing listing or incompatibility message needs different handling from an in-game login error. Use the official stores rather than APKs, profiles or modified clients.</p> : <p>Check the official console store with the purchasing account, update the game and record the error. For a historical pre-order pack, the FAQ requires logging in on the purchasing console first to claim mail on the first character; cross-platform linking alone does not claim it.</p>}
          <p><a href={officialLinks.pcConsoleSupport}>Official PC/console FAQ</a>: published September 14, 2026; source reviewed November 30. These are dated rules, not a live outage test. If the current client differs, send the exact symptom, platform, server and time to <a href="mailto:support_en@aniimo.com">support_en@aniimo.com</a>.</p>
        </section>
        </>}
      </div>
      <div className="platform-list">
        {pagePlatforms.map((item) => (
          <article key={item.name} className="platform-card">
            <div>
              <h3>{item.name}</h3>
              <p className="platform-action">{item.action}</p>
              <p>{item.note}</p>
              <a className="text-link" href={item.url} target="_blank" rel="noreferrer">
                Official source <ChevronRight size={16} />
              </a>
            </div>
            <StatusBadge status={platformStatusByName[item.name]?.status || item.status} />
          </article>
        ))}
      </div>
    </section>
  );
}

export function PreRegistrationRewardsPage() {
  return (
    <section className="section sources-band">
      <SectionTitle icon={<Gift />} kicker="Rewards" title="Aniimo Pre-Registration Reward Claims" />
      <p className="section-copy">
        This page separates confirmed pre-registration campaign rewards from redeem codes.
        Use it to check official campaign items, milestone rewards and current claim notes
        without treating historical rewards as active codes.
      </p>
      <RewardGrid />
      <SeoGuideBlock items={[
        { title: "Confirmed reward types", body: "Official reward tracking includes Glimmer, Aniipod Ultra, Companion Promise avatar frame, Sunlit Meadow outfit, a Prismana Aniimo choice and a mysterious Susuta egg." },
        { title: "How to claim", body: "Start from the official website or official storefront pages. Reward delivery can depend on the account, server, region and platform used for the campaign." },
        { title: "Code versus reward", body: "A pre-registration reward is not automatically a redeem code. This site keeps rewards and codes separate so search users can avoid misleading code lists." },
      ]} />
    </section>
  );
}

export function AboutPage() {
  return (
    <section className="section sources-band">
      <SectionTitle as="h1" icon={<CheckCircle2 />} kicker="Trust" title="About Aniimo.games" />
      <p className="section-copy">
        Aniimo.games is an independent guide site built to organize public Aniimo
        information for players. It is not the official Aniimo website. The site focuses
        on searchable guides for Aniimo names, locations, regions, release dates,
        download links, rewards, codes and beginner systems.
      </p>
      <InfoPanel title="Editorial Ownership" rows={[
        ["Maintained by", "Aniimo.games Editorial Team"],
        ["First published", "2026-08-27"],
        ["Last reviewed", sourceLastChecked],
        ["Evidence standard", "Official public sources first; community reports remain research leads until verified."],
      ]} />
      <SeoGuideBlock items={[
        { title: "What we cover", body: "We cover public Aniimo Wiki entries, official storefront links, public launch information, rewards, regions, gameplay mechanics and route notes that can be verified after launch." },
        { title: "How we label data", body: "Confirmed data is tied to official or in-game sources. Watchlist and unknown fields are used when an entry exists but exact element, role, region, stage or spawn information still needs verification." },
        { title: "Why this exists", body: "Search users often need one clean place to compare Aniimo entries, official sources and practical guide pages without mixing confirmed facts with unsourced claims." },
      ]} />
      <LinkGroup title="Trust Pages" items={[
        ["Editorial Policy", "/editorial-policy/", "Review how Aniimo.games handles sources, rumors and corrections."],
        ["Source Archive", "/source-archive/", "Check official Aniimo sources, storefronts and last-reviewed notes."],
        ["Contact", "/contact/", "Send corrections with the affected URL and official source."],
        ["Does Aniimo Use AI?", "/compare/aniimo-ai/", "Review AI-related claims through official-source boundaries."],
      ]} />
    </section>
  );
}

export function EditorialPolicyPage() {
  return (
    <section className="section sources-band">
      <SectionTitle as="h1" icon={<BookOpen />} kicker="Trust" title="Editorial Policy" />
      <p className="section-copy">
        Aniimo.games prioritizes official public sources, clear verification labels and
        conservative wording. Published skill descriptions, campaign rules and tested gameplay answer different questions.
        We distinguish a source review from a live-client test and preserve that distinction in each guide.
      </p>
      <SeoGuideBlock items={[
        { title: "Source hierarchy", body: "Official Aniimo pages, official Wiki entries, platform storefronts and in-game verification are preferred. Reposted summaries and community screenshots are treated as leads, not final sources." },
        { title: "Update workflow", body: "We match official names and form pages, record what the source supports, and compare related entries before writing a guide. Automated checks catch routing and data errors; they do not establish a catch location, build ranking or live reward eligibility." },
        { title: "Correction standard", body: "Send the affected URL, disputed claim and original source to our contact address. We review the evidence, correct the affected passage and record a page revision when its meaning changes. A source observation date is kept separate from a content revision date." },
      ]} />
      <LinkGroup title="Policy In Action" items={[
        ["Reddit Discussions", "/topics/aniimo-reddit/", "Treat community posts as research leads, not confirmed facts."],
        ["Discord Server", "/topics/aniimo-discord/", "Verify invite and code claims through official channels."],
        ["Beta Key Safety", "/topics/aniimo-beta-key/", "Avoid gray-market access and fake beta-code pages."],
        ["Source Archive", "/source-archive/", "Review the official sources used for routes, codes and platform guidance."],
      ]} />
    </section>
  );
}

export function ContactPage() {
  return (
    <section className="section sources-band">
      <SectionTitle as="h1" icon={<CheckCircle2 />} kicker="Trust" title="Contact Aniimo.games" />
      <p className="section-copy">
        For corrections, missing official entries, broken links, image issues or source
        updates, email <a href="mailto:gachiawiki@gmail.com">gachiawiki@gmail.com</a>.
        Include the page URL, the proposed correction and the official source that
        supports the change. Do not send passwords, payment details or other sensitive
        personal information.
      </p>
      <InfoPanel title="Contact routes" rows={[
        ["Editorial corrections", "gachiawiki@gmail.com — include the affected URL and source."],
        ["Privacy requests", "gachiawiki@gmail.com — include the relevant URL and request type."],
        ["Copyright concerns", "gachiawiki@gmail.com — identify the material and your rights or source."],
      ]} />
      <SeoGuideBlock items={[
        { title: "Correction requests", body: "Send the affected Aniimo, region or guide URL with the exact field that should change." },
        { title: "Source requests", body: "Official links are preferred. Storefront pages, official Wiki entries and official news posts are the easiest sources to verify." },
        { title: "Launch updates", body: "After launch, route notes, spawn windows and code status should include timestamps and verification context." },
      ]} />
      <LinkGroup title="Before Sending A Correction" items={[
        ["Editorial Policy", "/editorial-policy/", "Check source hierarchy and correction standards."],
        ["Source Archive", "/source-archive/", "Find the official source type that supports the change."],
        ["Update Log", "/updates/", "Review recent source and content changes."],
        ["Known Issues", "/troubleshooting/aniimo-known-issues/", "Check whether a current player-facing issue is already documented."],
      ]} />
    </section>
  );
}

export function PrivacyPolicyPage() {
  return (
    <section className="section sources-band">
      <SectionTitle as="h1" icon={<CheckCircle2 />} kicker="Trust" title="Privacy Policy" />
      <p className="section-copy">
        This policy explains how Aniimo.games handles limited visitor information and
        third-party services. Aniimo.games is an independent guide site and is not
        affiliated with Aniimo, Pawprint Studio, Google or Google AdSense.
      </p>
      <InfoPanel title="Policy Details" rows={[
        ["Site", "Aniimo.games"],
        ["Effective date", "2026-11-30"],
        ["Contact", "gachiawiki@gmail.com or the Contact page for a privacy concern or request."],
      ]} />
      <SeoGuideBlock items={[
        { title: "Information collected", body: "Aniimo.games does not require an account or collect names, email addresses or payment information through the site. Our Cloudflare hosting and technical analytics services may process technical information such as IP address, browser type, device information, referring URL and request logs to deliver and secure the site." },
        { title: "Cookies and Google advertising", body: "Aniimo.games uses Google AdSense services. Google and its advertising partners may use cookies, web beacons, IP addresses or similar technologies to show, measure and protect advertising based on visits to this and other sites, subject to applicable law and consent requirements. Google may use advertising cookies to serve personalized ads where permitted." },
        { title: "Your choices", body: "When Google's consent-message service is available, the footer Privacy choices link opens its settings. If the service is unavailable, the link opens the advertising choices section of this policy instead; that fallback does not change or revoke consent. You can control or delete cookies in browser settings, manage Google ad personalization at https://www.google.com/settings/ads, and review https://aboutads.info/choices/. The policy link itself is not a consent dialog." },
        { title: "External links", body: "Guide pages link to official Aniimo websites, storefronts and other external services. Their privacy practices are governed by their own policies, not this policy." },
        { title: "Data retention and sharing", body: "Aniimo.games does not sell personal information. Technical data retained by hosting, security, analytics or advertising providers is subject to those providers' retention practices and legal obligations." },
        { title: "Updates and contact", body: "This policy may change when site services or legal requirements change. The effective date above will be updated with material revisions. For privacy questions, email gachiawiki@gmail.com or use the site's Contact page and include the relevant page URL." },
      ]} />
      <section id="advertising-choices"><h2>Advertising choices when the dialog is unavailable</h2><p>If this link brought you here without a dialog, no consent preference has been changed. Use your browser cookie controls or the Google advertising settings below. For a privacy request, email gachiawiki@gmail.com. Consent options can depend on location and the services available in your browser.</p></section>
      <LinkGroup title="Related Policies" items={[
        ["Contact", "/contact/", "Reach the site maintainer about privacy questions or correction requests."],
        ["Editorial Policy", "/editorial-policy/", "Review the source and correction standards used by Aniimo.games."],
        ["Google Privacy & Terms", "https://policies.google.com/technologies/ads", "Learn how Google uses information from sites and apps that use its services."],
        ["Google Ads Settings", "https://www.google.com/settings/ads", "Manage Google ad personalization choices."],
        ["AboutAds choices", "https://aboutads.info/choices/", "Review available third-party personalized advertising choices."],
      ]} />
    </section>
  );
}

export function TermsPage() {
  return (
    <section className="section sources-band">
      <SectionTitle as="h1" icon={<BookOpen />} kicker="Trust" title="Terms of Use" />
      <p className="section-copy">Aniimo.games is an independent, informational guide site. By using it, you agree to use the site lawfully and to verify time-sensitive game information before acting on it.</p>
      <SeoGuideBlock items={[
        { title: "Independent site", body: "Aniimo.games is not affiliated with or endorsed by Aniimo, Pawprint Studio, Google or any platform owner. Names, logos and trademarks belong to their respective owners." },
        { title: "Content and sources", body: "Guides are editorial information based on public sources, storefront checks and clearly labeled verification notes. Information can change, and external sources have their own terms." },
        { title: "Media and copyright", body: "Do not copy, redistribute or commercially reuse site text, edited graphics or compiled datasets without permission. For a rights concern, email gachiawiki@gmail.com with the affected URL and evidence of ownership." },
        { title: "External services", body: "Links to official stores, community maps and other services leave Aniimo.games. Aniimo.games does not control their availability, content, privacy practices or transactions." },
        { title: "Corrections and contact", body: "Send factual corrections, privacy requests or copyright notices to gachiawiki@gmail.com. Include the relevant page URL and enough detail for the request to be reviewed." },
      ]} />
      <LinkGroup title="Related policies" items={[
        ["About", "/about/", "Learn who maintains the site and what it covers."],
        ["Editorial Policy", "/editorial-policy/", "Review source and correction standards."],
        ["Privacy Policy", "/privacy-policy/", "Review cookies, advertising and visitor information."],
        ["Contact", "/contact/", "Send a correction, privacy request or rights concern."],
      ]} />
    </section>
  );
}

export function AniimoDetail({ item, navigate, localized = false }) {
  const pt = localized;
  const focusedGuide = !pt && Boolean(item.playerGuide?.quickAnswer);
  const habitatLabel = item.habitats.length ? item.habitats.join(", ") : item.review?.matched ? "No habitat listed on the reviewed page" : "Habitat unverified";
  const itemRegion = regions.find((region) => region.wikiHabitat === item.region);
  const eventAvailability = postLaunchEvidence.eventAniimo[item.id];
  const linkedEvent = eventAvailability ? liveUpdate.events.find((event) => event.name === eventAvailability.eventName) : null;
  const sameElement = aniimo.filter((candidate) => candidate.id !== item.id && candidate.review.matched && candidate.elements.some((value) => item.elements.includes(value))).slice(0, 6);
  const sameRegion = aniimo.filter((candidate) => candidate.id !== item.id && candidate.habitats.some((habitat) => item.habitats.includes(habitat))).slice(0, 6);
  const sameRole = aniimo.filter((candidate) => candidate.id !== item.id && candidate.review.matched && candidate.role === item.role).slice(0, 6);
  const sameStage = item.stage === "Unverified" ? [] : aniimo.filter((candidate) => candidate.id !== item.id && candidate.stage === item.stage).slice(0, 6);

  return (
    <section className="section page-detail">
      <a className="text-link" href={pt ? "/pt-br/aniimo/" : "/aniimo/"} onClick={(event) => navigate(event, pt ? "/pt-br/aniimo/" : "/aniimo/")}>{pt ? "Voltar para a Pokédex" : "Back to database"}</a>
          <div className="detail-hero">
        <CreatureImage item={item} large />
        <div>
          <p className="eyebrow">{pt ? "Detalhes do Aniimo" : "Aniimo detail page"}</p>
          <h1>{pt ? `${item.name}: localização, evolução, formas e habilidades` : (item.playerGuide?.headline || `${item.name} Location, Forms, Skills & Abilities`)}</h1>
          <p>{pt ? `Confira ${item.name}, Aniimo nº ${item.no}, com região, função, estágio, formas e status da fonte oficial.` : `${item.name}: Wiki-local No. ${item.no}, ${item.element}, ${item.role}. Reviewed form: ${item.sourceForm || "Unverified"}. Check the source scope and habitat notes below.`}</p>
          {!pt && item.playerGuide?.quickAnswer && <p className="section-copy">{item.playerGuide.quickAnswer}</p>}
          <p>{item.description}</p>
          <StatusBadge status={item.status} />
        </div>
      </div>
      {!pt && <FieldNotes path={`/aniimo/${item.id}/`} />}
      <div className="tool-actions detail-tool-actions">
        {!pt && itemRegion && <a className="primary-action" href={regionPath(itemRegion)} onClick={(event) => navigate(event, regionPath(itemRegion))}><Map size={16} /> Open {item.region} guide</a>}
        {!pt && itemRegion?.map && <a className="secondary-action" href={`${itemRegion.map.mapUrl}${itemRegion.map.mapUrl.includes("?") ? "&" : "?"}aniimo=${encodeURIComponent(item.id)}`} target="_blank" rel="noreferrer"><Compass size={16} /> Open {item.name} on community map</a>}
        <a className="secondary-action" href={`/compare/aniimo/?ids=${item.id}`} onClick={(event) => navigate(event, `/compare/aniimo/?ids=${item.id}`)}><Copy size={16} /> Compare this Aniimo</a>
        <a className="secondary-action" href={`/team-builder/?ids=${item.id}`} onClick={(event) => navigate(event, `/team-builder/?ids=${item.id}`)}><Plus size={16} /> Add to team</a>
        <a className="secondary-action" href="/collection-tracker/" onClick={(event) => navigate(event, "/collection-tracker/")}><CheckCircle2 size={16} /> Track collection</a>
      </div>
      {!pt && isIndexableAniimo(item) && <nav className="detail-next-guides" aria-label={`${item.name} player guides`}>
        <span className="eyebrow">Next steps</span>
        <a href="/topics/aniimo-locations/" onClick={(event) => navigate(event, "/topics/aniimo-locations/")}>Where to find Aniimo <ChevronRight size={14} /></a>
        <a href="/guides/aniimo-egg-heist-guide/" onClick={(event) => navigate(event, "/guides/aniimo-egg-heist-guide/")}>Egg Heist basics <ChevronRight size={14} /></a>
        <a href="/mechanics/egg-heist-ama-review/" onClick={(event) => navigate(event, "/mechanics/egg-heist-ama-review/")}>Egg Heist AMA responses <ChevronRight size={14} /></a>
        <a href="/guides/aniimo-prismatic-energy/" onClick={(event) => navigate(event, "/guides/aniimo-prismatic-energy/")}>Prismana &amp; energy <ChevronRight size={14} /></a>
        <a href="/guides/aniimo-homeland-guide/" onClick={(event) => navigate(event, "/guides/aniimo-homeland-guide/")}>Homeland production <ChevronRight size={14} /></a>
        <a href="/guides/aniimo-season-2/" onClick={(event) => navigate(event, "/guides/aniimo-season-2/")}>Season 2 changes <ChevronRight size={14} /></a>
      </nav>}
      {!pt && <section className="location-answer" aria-label={`${item.name} location answer`}><div><span className="eyebrow">Location answer</span><h2>Where is {item.name}?</h2><p>{item.locationNote}</p></div><div className="location-answer-status"><StatusBadge status={item.habitats.length ? "Confirmed" : "Unconfirmed"} /><span>Exact route, time and conditions need official or reproducible in-game verification.</span></div></section>}
      {!pt && itemRegion?.map && <section className="creature-map-plan" aria-label={`Find ${item.name}`}><div><span className="eyebrow">Find this Aniimo</span><h2>Plan a {item.name} route in {item.region}</h2><p>{itemRegion.map.mapSummary}</p><a className="primary-action" href={`${itemRegion.map.mapUrl}${itemRegion.map.mapUrl.includes("?") ? "&" : "?"}aniimo=${encodeURIComponent(item.id)}`} target="_blank" rel="noreferrer"><Map size={18} /> Open {item.name} on map</a></div><ol><li>Open the region map and use the Aniimo search or region filter.</li><li>Check the weather and time conditions listed in the live client before traveling.</li><li>Confirm the encounter in-game; community markers can change with game updates.</li></ol></section>}
      {!pt && <DetailPlayerGuide item={item} />}
      {!pt && <div className="quick-facts" aria-label={`${item.name} quick facts`}><div><strong>{item.no}</strong><span>Wiki number</span></div><div><strong>{item.element}</strong><span>Element</span></div><div><strong>{item.role}</strong><span>Role</span></div><div><strong>{habitatLabel}</strong><span>Region</span></div></div>}
      {!pt && !focusedGuide && <section className="player-answer" aria-label={`${item.name} player quick answer`}>
        <div><span className="eyebrow">Player quick answer</span><h2>What can I confirm about {item.name}?</h2></div>
        <dl>
          <div><dt>Where</dt><dd>{habitatLabel}</dd><small>{item.habitats.length ? "Habitats are source-listed; exact coordinates are not confirmed." : "No location has been established by the reviewed source."}</small></div>
          <div><dt>How to get</dt><dd>{item.acquisition}</dd><small>Use the region guide before treating a route, time or condition as final.</small></div>
          <div><dt>Listed variants</dt><dd>{item.review ? item.forms.join(", ") : item.forms.length > 1 ? item.forms.join(", ") : "No listed form path"}</dd><small>{item.evolution || "Exact requirements need current evidence."}</small></div>
          <div><dt>Last checked</dt><dd>{item.review?.checked || sourceLastChecked}</dd><small>Official Wiki and source review.</small></div>
        </dl>
      </section>}
      {!item.playerGuide && item.id === "somniwing" && <InfoPanel title="Somniwing reviewed form" rows={[["Source form", "Only the Prismana-form record was matched in the current official index. Its Wind / Grass and REGEN classification must not be applied to an unverified Basic form."], ["Habitat", item.locationNote], ["Acquisition", "An Elite Training requirement, evolution path or wild spawn was not established by this review."]]} />}
      {pt && <InfoPanel title="Resumo em português" rows={[["Identidade", `${item.name} é o Aniimo nº ${item.no}.`], ["Classificação", `${item.element}, função ${item.role}, estágio ${item.stage}.`], ["Região", `${item.region}. Esta é uma associação de fonte, não uma coordenada exata.`], ["Verificação", `Localização, evolução e requisitos exatos devem ser conferidos com fonte oficial ou evidência reproduzível. Revisado em ${item.review?.checked || sourceLastChecked}.`]]} />}
      <div className="detail-panels">
        {item.review && <><InfoPanel title="Official Wiki review" rows={[["Checked", item.review.checked], ["Scope", item.review.scope], ["Still unverified", item.review.unverified], ["Numbering", "Wiki-local record number; promotional and regional numbers can differ."]]} /><p className="small">Pathfinding and Mobility are separate Wiki fields. An unlisted Mobility skill does not rule out a displayed traversal action.</p><InfoPanel title="Skills and mobility" rows={[...(item.pathfinding ? [[`Pathfinding · checked ${item.playerGuide?.checked || item.review?.checked || playerGuideDate}`, item.pathfinding]] : []), ["Mobility skill", item.mobility], ...item.skills]} />{item.innateSkills && <InfoPanel title="Innate Skills tab" rows={item.innateSkills} />}{item.sourceCaveat && <p className="small">{item.sourceCaveat}</p>}{item.attributes && <InfoPanel title={`Displayed ${item.sourceForm} attributes · Wiki values`} rows={Object.entries(item.attributes).map(([label, value]) => [label, String(value)])} />}</>}
        {!pt && !focusedGuide && <EvidenceCard conclusion={item.habitats.length ? `${item.name}: Wiki-listed habitats` : `${item.name}: habitat not verified`} status={item.habitats.length ? "Confirmed" : "Watchlist"} source={item.source} checked={item.review?.checked || sourceLastChecked} next={itemRegion ? `Open the ${item.region} region guide or compare ${item.name}.` : item.habitats.length ? "Check the listed habitats in your client and compare this Aniimo." : "Read the official source; no current capture location is established."} />}
        {!pt && eventAvailability && <InfoPanel title={eventAvailability.title} rows={[["Official event detail", eventAvailability.detail], ["Event status", linkedEvent ? eventStatus(linkedEvent) : "Watchlist"], ["Schedule", linkedEvent ? eventSchedule(linkedEvent) : "Check official update"], ["Source rule", "This is event availability, not a permanent spawn route or exact coordinate."]]} />}
        {!focusedGuide && <InfoPanel title="Location" rows={[["Region", item.region], ["Habitat", item.habitat], ["Spawn condition", item.condition], ["Acquisition", item.acquisition]]} />}
        {!focusedGuide && <InfoPanel title="Index Data" rows={[["No.", item.no], ["Element", item.element], ["Role", item.role], ["Stage", item.stage]]} />}
        {!item.review && <InfoPanel title="Search Match" rows={[
          ["Query pattern", `${item.name.toLowerCase()} aniimo, ${item.name} location, ${item.name} evolution`],
          ["Snippet focus", `${item.name} no. ${item.no}, ${item.element} element, ${item.role} role, ${item.stage}.`],
          ["Source status", item.status],
        ]} />}
        <InfoPanel title="Forms and evolution evidence" rows={[["Listed form", item.forms.join(item.review ? ", " : " -> ")], ["Evolution note", item.evolution], ["Verification", item.evolutionDetail]]} />
        <InfoPanel title="Abilities" rows={[["Reviewed trait", item.ability], ["Recommended use", item.use], ["Use case", item.abilityUseCase]]} />
        {!focusedGuide && <InfoPanel title="How to Get" rows={[["Method", item.acquisition], ["Route", item.region], ["Verification", "Exact spawn points require current official or reproducible in-game evidence."]]} />}
        {!focusedGuide && <InfoPanel title="Best Uses" rows={[["Role plan", item.use], ["Team note", item.review.matched ? "Compare verified roles and skill descriptions; team performance has not been tested." : "No team recommendation until the identity is verified."]]} />}
        <SourcePanel source={item.source} status={item.status} checked={item.review?.checked} scope={item.review?.scope} />
      </div>
      <div className="detail-editorial">
        {!focusedGuide && <GuideItem title={`${item.name} location notes`} text={item.locationNote} />}
        {!focusedGuide && <GuideItem title="Related route logic" text={item.relatedRegionReason} />}
        <GuideItem title="Source note" text={item.sourceNote} />
      </div>
      <RelatedAniimo title={pt ? "Linha de evolução" : "Evolution Line"} items={aniimo.filter((candidate) => item.forms.includes(candidate.name))} navigate={navigate} localized={pt} />
      <RelatedAniimo title={pt ? `Mais Aniimo de ${item.region}` : `More ${item.region} Aniimo`} items={sameRegion} navigate={navigate} localized={pt} />
      <RelatedAniimo title={pt ? `Mais Aniimo de elemento ${item.element}` : `Aniimo sharing ${item.elements.join(" or ")}`} items={sameElement} navigate={navigate} localized={pt} />
      <RelatedAniimo title={pt ? `Mais Aniimo de função ${item.role}` : `More ${item.role} Aniimo`} items={sameRole} navigate={navigate} localized={pt} />
      <RelatedAniimo title={pt ? `Mais Aniimo de estágio ${item.stage}` : `More ${item.stage} Aniimo`} items={sameStage} navigate={navigate} localized={pt} />
      <RelatedRegions currentRegion={item.region} navigate={navigate} />
      <FaqBlock items={item.faq} />
    </section>
  );
}

// Only matched form records contribute; this is a habitat directory, not a pin map.
function HabitatDirectory({ navigate }) {
  const matched = aniimo.filter(item => item.review?.matched);
  const habitats = [...new Set(matched.flatMap(item => item.habitats))].sort();
  return <section aria-label="Reviewed habitat directory">
    <h2>Browse every source-listed habitat</h2>
    <p>These {habitats.length} habitat names come from {matched.length} matched form records. A creature can occur under several names, so adding row counts overstates the unique roster. Records without a habitat stay searchable by name in the full database.</p>
    <div className="related-grid">{habitats.map(name => {
      const matches = matched.filter(item => item.habitats.includes(name));
      const href = `/aniimo/?region=${encodeURIComponent(name)}`;
      return <article className="related-card" key={name}><h3>{name}</h3><p>{matches.length} matching reviewed {matches.length === 1 ? "record" : "records"}</p><p>{matches.slice(0, 3).map(item => item.name).join(", ")}{matches.length > 3 ? ", …" : ""}</p><a href={href} onClick={event => navigate(event, href)}>Browse all {name} records</a></article>;
    })}</div>
    <p><a href="/map/" onClick={event => navigate(event, "/map/")}>Use map search for a named target</a>. Missing habitat data does not establish that a creature is unavailable or belongs to a cave, sky or event location.</p>
  </section>;
}

export function RegionDetail({ region, navigate }) {
  const regionAniimo = aniimo.filter((item) => (item.habitats || [item.region]).includes(region.wikiHabitat || region.name));

  const focusedRoute = region.id === "nimbus-fields";
  return (
    <section className="section page-detail">
      <a className="text-link" href="/map/" onClick={(event) => navigate(event, "/map/")}>Back to map</a>
      <div className="detail-hero">
        <RegionImage region={region} compact />
        <div>
          <p className="eyebrow">Region guide</p>
          <h1>{region.name} Aniimo Locations & Route Guide</h1>
          <p>{region.taskGuide?.intro || (focusedRoute ? region.map.searchIntent : region.theme)}</p>
          <StatusBadge status={region.status} />
        </div>
      </div>
      {region.taskGuide && <section aria-label={`${region.name} target choices`}>
        <h2>{region.taskGuide.title}</h2>
        <p>Purpose-based examples from the listed habitat records. These are not capture coordinates, evolution chains or a tier ranking.</p>
        <div className="related-grid">{region.taskGuide.targets.map(([id, job, reason]) => {
          const item = regionAniimo.find(candidate => candidate.id === id && candidate.review?.matched);
          return item ? <article className="related-card" key={id}><h3>{item.name}: {job}</h3><p>{item.sourceForm} · {item.element} · {item.role}</p><p>{reason}</p><a href={aniimoPath(item)} onClick={event => navigate(event, aniimoPath(item))}>Read {item.name} skills and source</a></article> : null;
        })}</div>
        <h2>Plan this visit</h2><ol>{region.taskGuide.steps.map(step => <li key={step}>{step}</li>)}</ol>
        {region.taskGuide.eventNote && <p>{region.taskGuide.eventNote} <a href="https://aniimo.com/newslist/detail/100244" target="_blank" rel="noreferrer">October 27 event source</a></p>}
        <p className="small">Target-choice guide revised December 1, 2026. Original habitat source review dates are retained on the linked detail pages; no new live spawn survey is claimed.</p>
        <a className="primary-action" href={`/aniimo/?region=${encodeURIComponent(region.wikiHabitat)}`} onClick={event => navigate(event, `/aniimo/?region=${encodeURIComponent(region.wikiHabitat)}`)}>Browse all {regionAniimo.length} reviewed habitat matches</a>
      </section>}
      {focusedRoute && <section aria-label="Nimbus Fields travel shortlist"><h2>Choose a Nimbus Fields partner by the job you need</h2><p>These are reviewed Basic-form habitat associations, not a shortest capture loop. Open the exact record before using a map pin; the source review does not supply guaranteed coordinates.</p><div className="related-grid">{[
        ["emberpup", "Fire damage and stamina travel", "Hustle spends stamina continuously; successful-dodge skill effects have their own trigger."],
        ["chirpi", "Flight and conditional EP support", "Fly Lv.1; Band Member restores EP to the next Chirpi-family member, not every teammate."],
        ["budclaw", "Tunneling and BREAK", "Rock / Grass; build six Momentum stacks for the stated BREAK-efficiency window."],
        ["celestis", "Flying, climbing and damage", "Fly Lv.1 and Climb Lv.1; Star Glide’s EP recovery requires three hits on the same target."],
      ].map(([id, job, condition]) => { const item = regionAniimo.find(candidate => candidate.id === id); return item ? <article className="related-card" key={id}><h3>{item.name}: {job}</h3><p>{condition}</p><a href={aniimoPath(item)} onClick={event => navigate(event, aniimoPath(item))}>Read {item.name} form and source</a></article> : null; })}</div><p className="small">Practical shortlist assembled December 1 from the linked form records. It is not a tier list, a claim of early-game availability, or a survey of active spawns.</p><a className="text-link" href="/aniimo/?region=Nimbus%20Fields" onClick={event => navigate(event, "/aniimo/?region=Nimbus%20Fields")}>Browse every reviewed Nimbus Fields association</a></section>}
      {focusedRoute && <section className="action-priority" aria-label="Choose a Nimbus Fields target"><div><span className="eyebrow">Start with a target</span><h2>Choose a creature before opening map layers</h2><ol>{region.map.startHere.map((step) => <li key={step}>{step}</li>)}</ol><p className="small">Habitat records were checked {region.checked}; this route explanation was revised December 1, 2026. This is not a new spawn survey.</p></div><div className="hero-actions">{["emberpup", "chirpi", "budclaw"].map((id) => { const item = regionAniimo.find((candidate) => candidate.id === id); return item ? <a className="secondary-action" key={id} href={aniimoPath(item)} onClick={(event) => navigate(event, aniimoPath(item))}>{item.name}: form and source</a> : null; })}<a className="primary-action" href={region.map.mapUrl} target="_blank" rel="noreferrer">Open Nimbus Fields map</a></div></section>}
      <div className="detail-panels">
        <InfoPanel title="Choose the next check" rows={[["Habitat", "Match the creature and exact form before using a map pin."], ["Timed target", "Check the event phase and server clock separately."], ["Source review", region.checked]]} />
        {!focusedRoute && !region.taskGuide && <InfoPanel title="Known Aniimo" rows={region.aniimo.map((name) => ["Encounter", name])} />}
        <EvidenceCard conclusion={`${region.name} has ${region.aniimo.length} listed Aniimo associations`} status={region.status} source={region.source} checked={region.checked || sourceLastChecked} next="Open an Aniimo detail page; exact coordinates and encounter conditions remain unconfirmed." />
        {!focusedRoute && !region.taskGuide && <InfoPanel title="Location Answer" rows={[["Current region association", `${region.aniimo.join(", ")} are currently listed for ${region.name}.`], ["What this means", "This is a source-labeled region association, not an exact coordinate or guaranteed encounter condition."], ["Next step", "Open an Aniimo detail page for its role, forms and current location notes."]]} />}
        <InfoPanel title="Route Notes" rows={[["Exploration", region.theme], ["Mechanics", region.mechanics.join(", ")], ["Data status", statuses[region.status]], ["Last source review", region.checked]]} />
        <InfoPanel title="Before travelling" rows={region.checklist.map((item, index) => [`Check ${index + 1}`, item])} />
      </div>
      {region.map && <section className="community-map-callout" aria-label={`${region.name} community map`}>
        <div>
          <p className="eyebrow">Community map</p>
          <h2>Open a usable {region.name} map</h2>
          <p>{region.map.mapSummary}</p>
          <a className="primary-action" href={region.map.mapUrl} target="_blank" rel="noreferrer"><Map size={18} /> Open {region.map.mapProvider}</a>
        </div>
        <ol>
          {region.map.practicalNotes.map((note) => <li key={note}>{note}</li>)}
        </ol>
        <p className="community-map-disclaimer">External community data can change. Aniimo.games does not copy or republish its map tiles or markers; confirm the final encounter in your live game.</p>
      </section>}
      <div className="detail-editorial">
        <GuideItem title={`${region.name} route method`} text={region.guideNote} />
        <GuideItem title="If a marker looks wrong" text={<>Check the current layer, form and event phase first. The <a href="https://www.aniimo.com/newslist/detail/100298" target="_blank" rel="noreferrer">November 12 notice</a> fixes some Challenge counts and Lumin completion markers; <a href="https://www.aniimo.com/newslist/detail/100312" target="_blank" rel="noreferrer">November 26</a> restricts Mark Sharing placement within Bloom range. Route guidance reviewed {region.routeReviewed}.</>} />
        <GuideItem title="Source note" text={region.map ? `Official region material remains the primary source. The linked ${region.map.mapProvider} is an external planning tool; its specific markers should be confirmed in the live game before being treated as permanent route facts.` : "This page uses official region material first. Community route findings should be added only after they can be checked against the live game."} />
      </div>
      <div className="hero-actions section-actions">
        {regionAniimo.slice(0, 3).map((item) => <a className="secondary-action" key={item.id} href={aniimoPath(item)} onClick={(event) => navigate(event, aniimoPath(item))}><Search size={16} /> {item.name} details</a>)}
      </div>
      <RelatedAniimo title={focusedRoute ? "12 source-listed Nimbus Fields Aniimo: choose a form" : `${region.name} Aniimo`} items={regionAniimo} navigate={navigate} />
      <FaqBlock items={[
        [`Which Aniimo appear in ${region.name}?`, `Current listed encounters include ${region.aniimo.join(", ")}.`],
        [`Where are ${region.aniimo[0]} in Aniimo?`, `${region.aniimo[0]} is currently associated with ${region.name}. Exact spawn points and conditions need official or reproducible in-game verification.`],
        [`Is the ${region.name} route confirmed?`, `The listed habitats are sourced to reviewed Wiki records. Community pins, precise coordinates and encounter conditions need their own current evidence.`],
      ]} />
    </section>
  );
}

export function NotFoundPage({ navigate }) {
  return (
    <section className="section page-detail not-found">
      <p className="eyebrow">404</p>
      <h1>Page Not Found</h1>
      <p>
        This Aniimo page is not in the database yet. Search the database or return to the
        launch guide while the index grows.
      </p>
      <div className="hero-actions">
        <a className="primary-action" href="/aniimo/" onClick={(event) => navigate(event, "/aniimo/")}>
          <Search size={18} />
          Open Database
        </a>
        <a className="secondary-action" href="/" onClick={(event) => navigate(event, "/")}>
          <BookOpen size={18} />
          Back Home
        </a>
      </div>
    </section>
  );
}
