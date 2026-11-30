import { contentModifiedForRoute } from "../data/content/page-revisions.js";
import { localeAlternatesForRoute } from "../data/locales/alternates.js";
import { collectionGuide, collectionAuditDate } from "../data/content/collection-guides.js";
import { choiceHub, reviewedChoiceTopics, choiceCandidates, choiceReviewDate, comparisonFields, compareSelectionPath } from "../data/content/choice-guides.js";
import { explorationGuideTopics } from "../data/content/exploration-guides.js";
import { habitatGuide, playerGuideDate } from "../data/content/player-guides.js";
import { liveSupportStatus, liveIssueRegistry } from "../data/content/verification.js";
import { currentGuideLinks } from "../data/content/november-refresh.js";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { aniimo, gameInfo, launchPriorityPages, launchRewards, releaseInfo, regions, searchPriorityAniimoIds, siteLastUpdated, sourceLastChecked } from "../data/content.js";
import { aniimoPath, canonicalUrl, isIndexableAniimo, isNoindexRoute, pageFaqsForRoute, prerenderRoutes, resolveRoute, structuredDataForRoute } from "../src/lib/routes.js";
import { localeForPath } from "../data/locales/index.js";
import { fieldNotesForPath, updateOutlook } from "../data/content/october-field-notes.js";
import { liveUpdate, currentPatch, eventSchedule } from "../data/content/freshness.js";

const indexHtml = "dist/index.html";
const indexTemplate = readFileSync(indexHtml, "utf8");
const routes = prerenderRoutes();


function playerNotesHtml(guide) {
  if (!guide) return "";
  const links = guide.sources || guide.links || [];
  return `<section${guide === habitatGuide ? ' id="crescent-bay"' : ""}><h2>${escapeHtml(guide.title)}</h2><p>Focused official-source review: ${guide.checked || playerGuideDate}.</p>${guide.points.map(([title, text]) => `<article><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p></article>`).join("")}<ul>${links.map(([label, href]) => `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`).join("")}</ul></section>`;
}

function supportFallback(path) {
  if (path === "/troubleshooting/aniimo-server-status/") {
    return `<section><h2>${escapeHtml(liveSupportStatus.state)}</h2><p>${escapeHtml(liveSupportStatus.summary)}</p><p>Official news reviewed ${escapeHtml(liveSupportStatus.lastChecked)}; no live login test.</p><p>${escapeHtml(liveSupportStatus.nextAction)}</p><a href="${escapeHtml(liveSupportStatus.source)}">Official maintenance notice</a><h2>Recorded maintenance windows</h2>${liveSupportStatus.incidentHistory.map((item) => `<article><h3>${escapeHtml(item.date)} — ${escapeHtml(item.state)}</h3><p>${escapeHtml(item.scope)}</p><p>${escapeHtml(item.detail)}</p><a href="${escapeHtml(item.source)}">Official source</a></article>`).join("")}</section>`;
  }
  if (path === "/troubleshooting/aniimo-known-issues/") {
    return `<section><h2>Official fix records and symptom checks</h2><p>Official fix claims are dated records, not independent reproduction tests. Troubleshooting categories do not establish a current global incident.</p>${["Official fix record", "Troubleshooting"].map((category) => `<section><h2>${category === "Official fix record" ? "Dated official fixes" : "If your symptom continues"}</h2>${liveIssueRegistry.filter((item) => item.category === category).map((item) => `<article><h3>${escapeHtml(item.issue)}</h3><p>${escapeHtml(item.evidence)} · ${escapeHtml(item.platforms)} · Reviewed ${escapeHtml(item.checked)}</p><p>${escapeHtml(item.workaround)}</p><a href="${escapeHtml(item.source)}">Source</a></article>`).join("")}</section>`).join("")}</section>`;
  }
  return "";
}

function injectMeta(html, route) {
  const routeInfo = resolveRoute(route);
  const lang = localeForPath(route);
  const modified = contentModifiedForRoute(routeInfo);
  html = html.replace(/<meta\s+name="dateModified"[^>]*>\s*/g, "");
  if (modified) html = html.replace("</head>", `<meta name="dateModified" content="${modified}" /></head>`);
  if (routeInfo.type === "freshness-page-redirect" || routeInfo.type === "localized-legacy") {
    return html
      .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(routeInfo.title)}</title>`)
      .replace(/<meta\s+name="description"\s+content="[^"]+"\s*\/>/, `<meta name="description" content="${escapeHtml(routeInfo.description)}" />`)
      .replace(/<link\s+rel="canonical"\s+href="[^"]+"\s*\/>/, `<link rel="canonical" href="${canonicalUrl(routeInfo.redirectTo)}" />`)
      .replace("</head>", `<meta http-equiv="refresh" content="0;url=${routeInfo.redirectTo}"><link rel="alternate" hreflang="en" href="${canonicalUrl("/")}"><link rel="alternate" hreflang="pt-BR" href="${canonicalUrl(routeInfo.redirectTo)}"></head>`)
      .replace('<div id="root"></div>', `<div id="root"><main><h1>${escapeHtml(routeInfo.title)}</h1><p>This page has moved to <a href="${routeInfo.redirectTo}">${escapeHtml(routeInfo.redirectTo)}</a>.</p></main></div>`);
  }
  const title = routeInfo.title;
  const desc = routeInfo.description;
  const url = canonicalUrl(routeInfo.type === "not-found" ? route : routeInfo.path);
  const isThinAniimoDetail = routeInfo.detail && !isIndexableAniimo(routeInfo.detail);
  if (isThinAniimoDetail) {
    return html
      .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(routeInfo.detail.name)} Entry Not Yet Published | Aniimo.games</title>`)
      .replace(/<meta\s+name="description"\s+content="[^"]+"\s*\/>/, `<meta name="description" content="${escapeHtml(`${routeInfo.detail.name} is listed in the Aniimo.games database while its core game data is being verified.`)}" />`)
      .replace(/<meta\s+name="robots"\s+content="[^"]+"\s*\/>/, `<meta name="robots" content="noindex,follow" />`)
      .replace('<div id="root"></div>', `<div id="root"><main class="prerender-fallback"><h1>${escapeHtml(routeInfo.detail.name)} entry is being verified</h1><p>${escapeHtml(routeInfo.detail.description)}</p><p><a href="/aniimo/">Browse the verified Aniimo database</a> | <a href="/sources/">Review sources</a></p></main></div>`);
  }
  const notes = [...fieldNotesForPath(routeInfo.path), ...(routeInfo.path === "/events/" ? [updateOutlook] : [])];
  const noteHtml = notes.map((note) => `<section><h2>${escapeHtml(note.title)}</h2>${note.checked ? `<p>Official source reviewed ${escapeHtml(note.checked)}</p>` : "<p>Editorial checklist; exact values remain unverified.</p>"}<dl>${note.points.map(([label, text]) => `<dt>${escapeHtml(label)}</dt><dd>${escapeHtml(text)}</dd>`).join("")}</dl><a href="${escapeHtml(note.source)}">Source</a></section>`).join("");
  // Keep schedules readable without JS; calculate live status only in the client.
  const scheduleHtml = routeInfo.path === "/events/" ? `<section><h2>Published activity windows</h2><p>These are recorded schedules, not a live server-status check.</p>${liveUpdate.events.map((event) => `<article><h3>${escapeHtml(event.name)}</h3><p>${escapeHtml(eventSchedule(event))}</p><p>${escapeHtml(event.requirements)}</p><p>${escapeHtml(event.detail)}</p><a href="${escapeHtml(event.source)}">Official event source</a></article>`).join("")}</section>` : "";
  const latestHtml = ["/", "/updates/", "/events/"].includes(routeInfo.path) ? `<section><h2>${escapeHtml(currentPatch.title)}</h2><p>${escapeHtml(currentPatch.summary)}</p><p>Notice published ${currentPatch.published}; scheduled update ${currentPatch.date}; source checked ${currentPatch.checked}.</p><a href="${escapeHtml(currentPatch.source)}">Official patch notice</a><p><a href="/guides/aniimo-season-2/">Season 2 announcement</a></p></section>` : "";
  const currentHtml = ["/", "/updates/", "/events/", "/weekly-plan/", "/guides/", "/rewards/pre-registration/"].includes(routeInfo.path) ? `<section><h2>November catch-up guides — reviewed November 28, 2026</h2><ul>${[...currentGuideLinks, ...explorationGuideTopics.map(topic => [topic.title, `/guides/${topic.slug}/`, topic.description])].map(([title, path, description]) => `<li><a href="${path}">${escapeHtml(title)}</a>: ${escapeHtml(description)}</li>`).join("")}</ul></section>` : "";
  const fallback = fallbackHtml(routeInfo).replace("</main>", `${latestHtml}${currentHtml}${noteHtml}${scheduleHtml}</main>`);
  // JSON-LD is raw JSON inside a script element; HTML entity escaping makes it invalid JSON.
  const structuredData = JSON.stringify(structuredDataForRoute(routeInfo, pageFaqsForRoute(routeInfo)))
    .replaceAll("<", "\\u003c")
    .replaceAll(">", "\\u003e")
    .replaceAll("&", "\\u0026");
  const alternateHtml = localeAlternatesForRoute(routeInfo, lang).map(({lang, href}) => `<link rel="alternate" hreflang="${lang}" href="${canonicalUrl(href)}">`).join("");
  html = html.replace(/<link\s+rel="alternate"\s+hreflang="[^"]+"\s+href="[^"]+"\s*\/?\s*>/g, "");
  return html
    .replace(/<html lang="[^"]+">/, `<html lang="${lang}">`)
    .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]+"\s*\/>/, `<meta name="description" content="${escapeHtml(desc)}" />`)
    .replace(/<meta\s+name="robots"\s+content="[^"]+"\s*\/>/, `<meta name="robots" content="${routeInfo.type === "not-found" || isNoindexRoute(routeInfo.path) ? "noindex,follow" : "index,follow"}" />`)
    .replace(/<link\s+rel="canonical"\s+href="[^"]+"\s*\/>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta\s+property="og:title"\s+content="[^"]+"\s*\/>/, `<meta property="og:title" content="${escapeHtml(title)}" />`)
    .replace(/<meta\s+property="og:url"\s+content="[^"]+"\s*\/>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta\s+property="og:description"\s+content="[^"]+"\s*\/>/, `<meta property="og:description" content="${escapeHtml(desc)}" />`)
    .replace('<div id="root"></div>', `<div id="root">${fallback}</div>`)
    .replace("</head>", `${alternateHtml}<script type="application/ld+json" id="route-jsonld">${structuredData}</script></head>`);
}

function escapeHtml(value) {
  return String(value || "").replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function fallbackHtml(routeInfo) {
  const links = fallbackLinks(routeInfo)
    .map(([href, label]) => `<li><a href="${href}">${escapeHtml(label)}</a></li>`)
    .join("");

  return `<main class="prerender-fallback">
    <h1>${escapeHtml(routeInfo.title)}</h1>
    <p>${escapeHtml(routeInfo.description)}</p>
    <nav aria-label="Important Aniimo pages"><ul>${links}</ul></nav>
    ${fallbackBody(routeInfo)}
  </main>`;
}

function fallbackBody(routeInfo) {
  if (routeInfo.path === "/") {
    const priorityLinks = launchPriorityPages.slice(0, 6)
      .map(([href, label, query, action]) => `<li><a href="${href}">${escapeHtml(label)}</a>: ${escapeHtml(query)}. ${escapeHtml(action)}</li>`)
      .join("");
    const rewards = launchRewards.slice(0, 4)
      .map((item) => `<li><strong>${escapeHtml(item.title)}:</strong> ${escapeHtml(item.reward)}</li>`)
      .join("");
    return `<section><h2>What is Aniimo?</h2><p>${escapeHtml(gameInfo.summary)}</p><p>Official public information lists PC and console launch for ${escapeHtml(releaseInfo.pcConsole)} and mobile launch for ${escapeHtml(releaseInfo.mobile)}. Exact unlock times, active redeem codes, live server incidents and route coordinates remain clearly labeled until official or in-game verification confirms them.</p></section><section><h2>Launch Information</h2><p>Aniimo.games tracks official download links, release dates, rewards, codes, server status, map regions and Aniimo database entries. Last source check: ${escapeHtml(sourceLastChecked)}. Last site update: ${escapeHtml(siteLastUpdated)}.</p><ul>${priorityLinks}</ul></section><section><h2>Confirmed Rewards</h2><ul>${rewards}</ul></section><section><h2>Editorial Policy</h2><p>Aniimo.games is an independent guide site. Official Aniimo, publisher, storefront and Wiki sources are preferred; community reports are treated as research leads until they can be verified.</p><p><a href="/about/">About Aniimo.games</a> | <a href="/editorial-policy/">Editorial policy</a> | <a href="/contact/">Contact</a> | <a href="/sources/">Official sources</a> | <a href="/privacy-policy/">Privacy</a></p></section>`;
  }

  if (routeInfo.path === "/aniimo/") {
    const entries = priorityAniimo();
    return `<section><h2>Popular Aniimo To Check First</h2>${entries.map((item) => `<article><h3><a href="/aniimo/${item.id}/">${escapeHtml(item.name)}</a></h3><p>${escapeHtml(item.description)}</p><p>${escapeHtml([item.no, item.element, item.role, item.stage, item.region].join(" | "))}</p></article>`).join("")}</section>`;
  }

  if (routeInfo.path === "/best-aniimo/") {
    return `<section><h2>${escapeHtml(choiceHub.title)}</h2><p>${escapeHtml(choiceHub.intro)}</p><p>Official-source decision guides reviewed ${choiceReviewDate}.</p>${choiceHub.points.map(([title,text]) => `<h2>${escapeHtml(title)}</h2><p>${escapeHtml(text)}</p>`).join("")}<ul>${reviewedChoiceTopics.map(topic => `<li><a href="/${topic.slug}/">${escapeHtml(topic.title)}</a>: ${escapeHtml(topic.description)}</li>`).join("")}</ul><ul><li><a href="/guides/aniimo-healing-vs-regen/">Healing versus REGEN</a></li><li><a href="/guides/aniimo-break-and-control/">BREAK and control</a></li><li><a href="/compare/aniimo/">Compare forms</a></li><li><a href="/team-builder/">Party shortlist</a></li></ul>${choiceHub.faq.map(([q,a]) => `<h2>${escapeHtml(q)}</h2><p>${escapeHtml(a)}</p>`).join("")}</section>`;
  }

  if (routeInfo.choiceTopic) {
    const topic = routeInfo.choiceTopic;
    const picks = choiceCandidates(topic, aniimo);
    return `<section><h2>${escapeHtml(topic.title)}</h2><p>${escapeHtml(topic.intro)}</p><p>Official-source comparison reviewed ${choiceReviewDate}. Candidate order is not a strength ranking.</p>${topic.points.map(([title,text]) => `<article><h2>${escapeHtml(title)}</h2><p>${escapeHtml(text)}</p></article>`).join("")}<p><a href="${compareSelectionPath(picks)}">Compare first ${Math.min(4,picks.length)} candidates</a> | <a href="/team-builder/">Build a party shortlist</a></p><section><h2>${picks.length} reviewed candidates</h2><p>This covers the site’s reviewed records, not the full official roster.</p>${picks.map(item => `<article><h3><a href="/aniimo/${item.id}/">${escapeHtml(item.name)}</a></h3><p>${escapeHtml(`${item.sourceForm} form · ${item.element} · ${item.role}`)}</p><p>Listed habitats: ${escapeHtml(item.habitats?.join(", ") || "No habitat listed on the reviewed page")}.</p><p>${escapeHtml(item.ability)}</p><details><summary>Read ${item.skills.length} displayed skills</summary>${item.skills.map(([name,text]) => `<p><strong>${escapeHtml(name)}:</strong> ${escapeHtml(text)}</p>`).join("")}</details><a href="${escapeHtml(item.source)}">Official ${escapeHtml(item.sourceForm)}-form source</a></article>`).join("")}</section><nav><ul>${topic.links.map(([label,href]) => `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`).join("")}</ul></nav>${topic.faq.map(([q,a]) => `<article><h2>${escapeHtml(q)}</h2><p>${escapeHtml(a)}</p></article>`).join("")}</section>`;
  }

  if (routeInfo.path === "/compare/aniimo/") {
    const defaults = aniimo.filter(item => item.status === "Confirmed" && item.review).slice(0,2);
    return `<section><h2>Compare exact reviewed forms</h2><p>Select up to four forms in the interactive comparison. Listed skills are not a live damage simulation; local numbers do not identify an evolution chain. Shared selections load when JavaScript is enabled.</p><table><thead><tr><th>Field</th>${defaults.map(item => `<th>${escapeHtml(item.name)}</th>`).join("")}</tr></thead><tbody>${comparisonFields.map(([label,get]) => `<tr><th>${escapeHtml(label)}</th>${defaults.map(item => `<td>${escapeHtml(get(item) || "Not listed")}</td>`).join("")}</tr>`).join("")}</tbody></table><ul>${defaults.map(item => `<li><a href="${escapeHtml(item.source)}">${escapeHtml(item.name)} official ${escapeHtml(item.sourceForm)} form</a></li>`).join("")}</ul></section>`;
  }
  if (routeInfo.path === "/team-builder/") {
    return `<section><h2>Build a party shortlist</h2><p>Save up to six reviewed forms as planning slots, not a claim about active party limits in every mode. Share the shortlist and compare the first four selected forms in the interactive tool. Element and role counts describe your selection; they do not simulate damage or guarantee synergy.</p><h2>Check the missing resource</h2><p>HP healing, shields and Energy/EP recovery are different effects. Read recipient elements, caster scaling, stack requirements and exact forms before committing upgrades.</p><ul><li><a href="/guides/aniimo-healing-vs-regen/">Healing versus REGEN</a></li><li><a href="/guides/aniimo-break-and-control/">BREAK and control</a></li><li><a href="/compare/aniimo/">Compare exact forms</a></li></ul></section>`;
  }

  if (routeInfo.beginnerTopic || routeInfo.downloadTopic || routeInfo.codeRewardTopic || routeInfo.newsTopic || routeInfo.officialPitchTopic || routeInfo.socialIntentTopic || routeInfo.searchSuggestionTopic || routeInfo.glossaryTopic || routeInfo.troubleshootingTopic || routeInfo.mechanicDeepDiveTopic || routeInfo.mediaDetailTopic || routeInfo.conversionTopic || routeInfo.refreshPlanningTopic || routeInfo.freshnessPage || routeInfo.localizedTopic) {
    const topic = routeInfo.beginnerTopic || routeInfo.downloadTopic || routeInfo.codeRewardTopic || routeInfo.newsTopic || routeInfo.officialPitchTopic || routeInfo.socialIntentTopic || routeInfo.searchSuggestionTopic || routeInfo.glossaryTopic || routeInfo.troubleshootingTopic || routeInfo.mechanicDeepDiveTopic || routeInfo.mediaDetailTopic || routeInfo.conversionTopic || routeInfo.refreshPlanningTopic || routeInfo.freshnessPage || routeInfo.localizedTopic;
    const points = topic.points?.map(([title, text]) => `<article><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p></article>`).join("") || "";
    const faq = topic.faq?.map(([question, answer]) => `<article><h3>${escapeHtml(question)}</h3><p>${escapeHtml(answer)}</p></article>`).join("") || "";
    const comparison = topic.comparison ? `<div class="table-shell topic-comparison" role="region" aria-label="${escapeHtml(topic.comparison.caption)}" tabindex="0"><table><caption>${escapeHtml(topic.comparison.caption)}</caption><thead><tr>${topic.comparison.headers.map(header => `<th scope="col">${escapeHtml(header)}</th>`).join("")}</tr></thead><tbody>${topic.comparison.rows.map(([label, ...cells]) => `<tr><th scope="row">${escapeHtml(label)}</th>${cells.map(cell => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";
    const gallery = topic.gallery?.length ? `<section class="topic-gallery" aria-label="Image gallery"><h2>Browse images</h2><div class="media-grid">${topic.gallery.map(item => `<figure class="media-card"><a href="${escapeHtml(item.image)}"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt)}" width="1600" height="900" loading="lazy" decoding="async"></a><figcaption><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.caption)}</p><p><a href="${escapeHtml(item.image)}">Open full-size image</a></p><a href="${escapeHtml(item.href)}">${escapeHtml(item.linkLabel)}</a></figcaption></figure>`).join("")}</div></section>` : "";
    return `<section><h2>${escapeHtml(topic.title)}</h2><p>${escapeHtml(topic.intro || topic.description || topic.summary || "")}</p>${supportFallback(routeInfo.path)}${gallery}${comparison}${points}${faq}${topic.links?.length ? `<nav aria-label="Sources and related guides"><ul>${topic.links.map(([label, href]) => `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`).join("")}</ul></nav>` : ""}${topic.slug === "site-changelog" ? `<section><h2>About these site releases</h2><p>These entries describe published changes to the independent Aniimo.games guide site. They are not official game patch notes.</p><p>Reviewed ${escapeHtml(topic.checked)}. <a href="${escapeHtml(topic.source)}">Published site release history</a></p></section>` : `<section><h2>Source and update standard</h2><p>Aniimo.games links readers to official Aniimo, publisher and storefront information where available. Claims about availability, rewards, codes, routes and live gameplay are updated only when the current source supports them.</p><p>Last source review: ${escapeHtml(topic.checked || sourceLastChecked)}. ${topic.source ? `<a href="${escapeHtml(topic.source)}">Primary source</a>` : ""} Check the linked source before acting on time-sensitive information.</p></section>`}</section>`;
  }

  if (routeInfo.detail) {
    const item = routeInfo.detail;
    const somniwingAnswer = !item.playerGuide && item.id === "somniwing" ? `<section><h2>Somniwing Search Answer</h2><p>The reviewed Somniwing Prismana form is Wind / Grass with the REGEN role. This classification does not establish a Basic form.</p><p>The reviewed page does not list a habitat; the previous Forest of Falling Stars assignment has been withdrawn.</p><p>Exact unlock method, spawn time, egg, shop and Elite Training requirements remain unconfirmed until an official notice or reproducible current-client test supports them.</p></section>` : "";
    return `<section><h2>${escapeHtml(item.name)} at a glance</h2><p>${escapeHtml(item.description)}</p><dl><dt>Official index number</dt><dd>${escapeHtml(item.no)}</dd><dt>Element</dt><dd>${escapeHtml(item.element)}</dd><dt>Role</dt><dd>${escapeHtml(item.role)}</dd><dt>Stage</dt><dd>${escapeHtml(item.stage)}</dd><dt>Region</dt><dd>${escapeHtml(item.region)}</dd></dl>${playerNotesHtml(item.playerGuide)}${somniwingAnswer}${item.review ? `<section><h2>Official Wiki review</h2><p>${escapeHtml(item.review.scope)}. Unverified: ${escapeHtml(item.review.unverified)}.</p><p>Wiki-local number; not a universal ID.</p><a href="${escapeHtml(item.source)}">Official ${escapeHtml(item.sourceForm || "Basic")}-form source</a></section><section><h2>Skills and mobility</h2>${item.pathfinding ? `<p>Pathfinding: ${escapeHtml(item.pathfinding)} (checked ${item.playerGuide?.checked || item.review?.checked || playerGuideDate}).</p>` : ""}<p>${escapeHtml(item.mobility)}</p><ul>${item.skills.map(([name, detail]) => `<li><strong>${escapeHtml(name)}</strong>: ${escapeHtml(detail)}</li>`).join("")}</ul></section>${item.innateSkills ? `<section><h2>Innate Skills tab</h2>${item.innateSkills.map(([name, text]) => `<p><strong>${escapeHtml(name)}:</strong> ${escapeHtml(text)}</p>`).join("")}</section>` : ""}${item.sourceCaveat ? `<p>${escapeHtml(item.sourceCaveat)}</p>` : ""}${item.attributes ? `<section><h2>Displayed ${escapeHtml(item.sourceForm)} attributes</h2><dl>${Object.entries(item.attributes).map(([label, value]) => `<dt>${escapeHtml(label)}</dt><dd>${escapeHtml(String(value))}</dd>`).join("")}</dl><p>Values displayed on the linked Wiki form; not measured current-client stats.</p></section>` : ""}` : ""}<section><h2>Location and acquisition</h2><p>${escapeHtml(item.locationNote)}</p><p>${escapeHtml(item.acquisition)}</p><p>Region association is a starting point, not a precise spawn coordinate. Check current in-game conditions and the official source before relying on a route.</p></section><section><h2>Forms, abilities and team use</h2><p>${escapeHtml(item.evolution)}</p><p>${escapeHtml(item.ability)}</p><p>${escapeHtml(item.abilityUseCase)}</p><p>${escapeHtml(item.use)}</p></section>${item.faq ? `<section><h2>FAQ</h2>${item.faq.map(([question, answer]) => `<article><h3>${escapeHtml(question)}</h3><p>${escapeHtml(answer)}</p></article>`).join("")}</section>` : ""}<section><h2>Source and verification boundary</h2><p>${escapeHtml(item.sourceNote)}</p><p>Last reviewed: ${escapeHtml(item.review?.checked || sourceLastChecked)}. This entry is maintained from the official Aniimo Wiki and linked official sources; exact route, timing and balance claims are updated only after sufficient evidence is available.</p></section>`;
  }

  if (routeInfo.path === "/map/") {
    return `${playerNotesHtml(habitatGuide)}<section><h2>Whisperwake Isles and map activities</h2><p>The six regional tools below are not a complete world-region count. Whisperwake Isles entry requires Level 50, Wayfarer III and completion of A New Journey per the November 26 notice. Its four areas are Crescent Bay, Rosy Mirelands, Wildwater Gorge and Cloudreach Falls.</p><ul><li><a href="/guides/whisperwake-isles-unlock/">Whisperwake Isles entry</a></li><li><a href="/guides/aniimo-prismatic-energy/">Prismatic Energy and own-world spawns</a></li><li><a href="/guides/aniimo-pathfinder-challenge/">Challenge markers and Rematch rewards</a></li></ul></section><section><h2>Aniimo region map and route planning</h2><p>The map hub is a route-planning starting point, not a list of guaranteed spawn coordinates. Choose a region, confirm the current game version, and use the region guide to separate official information from live encounter checks.</p>${regions.map((region) => `<article><h3><a href="/regions/${region.id}/">${escapeHtml(region.name)}</a></h3><p>${escapeHtml(region.description)}</p><p>${escapeHtml(region.theme)}</p><p>Check: ${escapeHtml(region.checklist.slice(0, 2).join(" "))}</p></article>`).join("")}<section><h2>How to use a location guide</h2><ol><li>Start from the region associated with the Aniimo or activity you want to find.</li><li>Review weather, time, server and version details in the live client before following a route.</li><li>Use official sources and reproducible gameplay evidence for exact encounter claims.</li></ol></section>`;
  }

  if (routeInfo.regionDetail || routeInfo.locationRegion) {
    const region = routeInfo.regionDetail || routeInfo.locationRegion;
    const routes = region.map?.practicalNotes || ["Check your server and game version before travelling.", "Confirm conditions in the current game client.", "Treat community markers as planning aids until you verify the encounter."];
    return `<section><h2>${escapeHtml(region.name)} route overview</h2><p>${escapeHtml(region.description)}</p><p>${escapeHtml(region.theme)}</p><section><h2>What to check before travelling</h2><ul>${region.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section><section><h2>Known Aniimo associations</h2><p>${escapeHtml(region.aniimo.join(", "))}</p><p>These are source-labeled region associations. Exact coordinates, conditions and encounter timing require current in-game or official confirmation.</p></section><section><h2>Practical route method</h2><ol>${routes.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol><p>When a route changes, Aniimo.games updates the region guide rather than copying unverified markers across creature pages. Habitat review: ${escapeHtml(region.checked)}. Route guidance reviewed ${escapeHtml(region.routeReviewed)}.</p><p><a href="https://www.aniimo.com/newslist/detail/100298">November 12 marker fixes</a>; <a href="https://www.aniimo.com/newslist/detail/100312">November 26 Bloom marker restrictions</a>.</p></section>`;
  }

  if (["element", "role", "stage", "status"].includes(routeInfo.type)) {
    const key = routeInfo.type;
    const value = routeInfo[key];
    const guide = collectionGuide(aniimo, key, value);
    return `<section><h2>${escapeHtml(routeInfo.title.replace(" | Aniimo Wiki", ""))}</h2><p>${escapeHtml(guide.intro)}</p><p>Collection membership audited ${collectionAuditDate}. Individual source review dates are shown on the cards.</p>${guide.points.map(([title,text]) => `<h2>${escapeHtml(title)}</h2><p>${escapeHtml(text)}</p>`).join("")}<p><a href="${compareSelectionPath(guide.items)}">Compare first ${Math.min(4,guide.items.length)} forms</a> | <a href="/team-builder/">Build a party shortlist</a></p><div>${guide.items.map(item => `<article><h3><a href="/aniimo/${item.id}/">${escapeHtml(item.name)}</a></h3><p>${escapeHtml(`${item.sourceForm} form | ${item.element} | ${item.role}`)}</p><p>Listed habitats: ${escapeHtml(item.habitats.join(", ") || "No habitat listed")}.</p><p>${escapeHtml(item.ability)}</p><p>Source reviewed ${escapeHtml(item.review.checked)}.</p><a href="${escapeHtml(item.source)}">Official ${escapeHtml(item.sourceForm)}-form source</a></article>`).join("")}</div>${guide.faq.map(([q,a]) => `<h2>${escapeHtml(q)}</h2><p>${escapeHtml(a)}</p>`).join("")}</section>`;
  }

  if (routeInfo.path === "/aniimo/") {
    const entries = priorityAniimo();
    return `<section><h2>Verified Aniimo database</h2><p>Browse entries with sourced element, role, stage and region details. Name-only Official Wiki records remain visible in the interactive database, but do not receive standalone guide pages until their core fields are verified.</p>${entries.map((item) => `<article><h3><a href="/aniimo/${item.id}/">${escapeHtml(item.name)}</a></h3><p>${escapeHtml(item.description)}</p><p>${escapeHtml(`${item.no} | ${item.element} | ${item.role} | ${item.stage} | ${item.region}`)}</p></article>`).join("")}</section>`;
  }

  if (routeInfo.path === "/guides/") {
    return `<section><h2>Aniimo guides for practical player questions</h2><p>Use this hub for catching, Twine, progression, map planning, platform setup and troubleshooting. Each guide links to the official source where that source is available and identifies details that still need current-client confirmation.</p><section><h2>Start with the player task</h2><ul><li><a href="/beginner-guide/">Beginner guide</a>: learn the public systems and early planning questions.</li><li><a href="/mechanics/">Mechanics</a>: understand Twine, Homeland, Egg Heist and related terms.</li><li><a href="/map/">Map and regions</a>: plan a region route without treating a guide as a fixed spawn-coordinate list.</li><li><a href="/troubleshooting/">Troubleshooting</a>: resolve store, account, availability and update questions safely.</li></ul></section><section><h2>Editorial standard</h2><p>Guides are updated from official Aniimo and storefront sources. Community information is not presented as a confirmed game fact until it is reproducible or supported by an official source.</p></section></section>`;
  }

  return staticFallback(routeInfo);
}

function staticFallback(routeInfo) {
  const route = routeInfo.path;
  const related = fallbackLinks(routeInfo).slice(0, 7).map(([href, label]) => `<li><a href="${href}">${escapeHtml(label)}</a></li>`).join("");
  const body = {
    "/about/": "Aniimo.games is maintained as an independent player guide. It organizes public official sources, separates known information from verification-pending details, and updates material when a source changes.",
    "/editorial-policy/": "The editorial policy prioritizes official Aniimo, publisher, storefront and Wiki material. Community reports are research leads only; an entry is not treated as confirmed until its supporting evidence is reviewed.",
    "/contact/": "Use the contact route for corrections, missing source links, factual errors and feedback. Include the affected page and a source where possible so the editorial review can reproduce the issue.",
    "/privacy-policy/": "Aniimo.games explains its use of advertising services, cookies and third-party links in the privacy policy. The site does not require player accounts to browse its guides.",
    "/sources/": "Every guide should point readers toward the official Aniimo website, official Wiki, publisher announcements or verified storefronts. Source labels identify what a claim supports and when it was last checked.",
    "/guides/": "Use the guide hub to move from beginner systems to verified mechanics, maps and troubleshooting. Each guide is organized around a player task and identifies where live-game confirmation remains necessary.",
    "/mechanics/": "Mechanics pages explain public Aniimo systems such as catching, Twine, Homeland and Egg Heist while separating confirmed descriptions from unverified performance or route claims.",
    "/launch/": "The launch hub collects practical platform, download, rewards, codes and support paths. It directs users to official storefronts and avoids unsafe mirrors, modified clients and unverified account offers.",
    "/download/": "Download guidance links to official PC, console and mobile storefronts. Availability can vary by region and device, so players should confirm the publisher and current store listing before installation.",
    "/codes/": "Redeem-code guidance distinguishes official campaign rewards from live code strings. A code is published only when an official source or current in-game redemption flow confirms it.",
    "/troubleshooting/": "Troubleshooting starts with official store availability, account, region and server checks. It does not recommend unofficial files, account purchases or modified clients as fixes.",
    "/site-index/": "The site index groups database, map, guide, platform and source pages so players can find a relevant task without searching through duplicate or speculative landing pages.",
  }[route] || routeInfo.description;
  return `<section><h2>${escapeHtml(routeInfo.title.replace(" | Aniimo Wiki", ""))}</h2><p>${escapeHtml(body)}</p><p>${escapeHtml(routeInfo.description)}</p><section><h2>How this guide is maintained</h2><p>Aniimo.games reviews official sources and records a verification boundary when current evidence does not support a specific gameplay, route or balance claim. Last source review: ${escapeHtml(sourceLastChecked)}.</p></section><section><h2>Related player guides</h2><ul>${related}</ul></section></section>`;
}

function priorityAniimo() {
  return [
    ...searchPriorityAniimoIds.map((id) => aniimo.find((item) => item.id === id)).filter(isIndexableAniimo),
    ...aniimo.filter(isIndexableAniimo),
  ].filter((item, index, list) => list.findIndex((candidate) => candidate.id === item.id) === index).slice(0, 36);
}

function fallbackLinks(routeInfo) {
  const base = [
    ["/", "Aniimo Wiki"],
    ["/aniimo/", "Aniimo Database"],
    ["/map/", "Aniimo Map"],
    ["/guides/", "Aniimo Guides"],
    ["/codes/", "Aniimo Codes"],
    ["/download/", "Aniimo Download"],
    ["/troubleshooting/aniimo-server-status/", "Aniimo Server Status"],
    ["/troubleshooting/aniimo-known-issues/", "Aniimo Known Issues"],
    ["/release-date/", "Aniimo Release Date"],
    ["/launch/", "Aniimo Launch Hub"],
    ["/topics/aniimo-discord/", "Aniimo Discord"],
    ["/pt-br/aniimo-pre-registro/", "Aniimo Pre Registro"],
    ["/topics/aniimo-wiki-dex/", "Aniimo Wiki Dex"],
  ];

  if (routeInfo.detail) return [["/aniimo/", "All Aniimo"], ...base.slice(2)];
  return base.filter(([href]) => href !== routeInfo.path);
}

for (const route of routes) {
  const target = route === "/" ? indexHtml : join("dist", route, "index.html");
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, injectMeta(indexTemplate, route));
}

console.log(`Prerendered ${routes.length} routes.`);
