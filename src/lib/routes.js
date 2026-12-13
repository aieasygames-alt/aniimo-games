import { beginnerFaq, mapSearchFaq } from "../../data/content/search-hubs.js";
import { consolidatedRoutes, canonicalContentPath } from "./consolidated-routes.js";
import { contentModifiedForRoute } from "../../data/content/page-revisions.js";
import { collectionGuide } from "../../data/content/collection-guides.js";
import { detailPlayerGuides } from "../../data/content/detail-player-guides.js";
import { choiceHub } from "../../data/content/choice-guides.js";
import { aniimo, beginnerTopics, choiceTopics, codeRewardTopics, conversionTopics, downloadTopics, faqs, freshnessPages, gameInfo, glossaryTopics, localizedTopics, mechanicDeepDiveTopics, mediaDetailTopics, newsTopics, officialPitchTopics, platforms, refreshPlanningTopics, regions, releaseInfo, searchSuggestionTopics, socialIntentTopics, troubleshootingTopics } from "../../data/content.js";

export const localizedDetailIds = ["emberpup", "inferlupa", "glacy", "celestis", "eklue", "skippy", "susuta"];
export const hasLocalizedDetail = item => localizedDetailIds.includes(item.id);

export const siteUrl = "https://aniimo.games";

export const editorialEntity = {
  "@type": "Organization",
  name: "Aniimo.games Editorial Team",
  url: `${siteUrl}/about/`,
  description: "The editorial team maintains Aniimo.games using official public sources, storefront checks, and clearly labeled live-game verification.",
};

export const staticRoutes = [
  {
    path: "/",
    label: "Home",
    title: "Aniimo Guide & Database: Season 2 Codes, Tier List & Map",
    description: "Your Aniimo Season 2 companion: active redeem codes, 125-creature Aniimo Dex, interactive team builder, Whisperwake Isles map guides and build comparisons.",
    nav: false,
  },
  { path: "/aniimo/", label: "Aniimo Dex", title: "Aniimo Dex: All Aniimo Names, Forms and Types", description: "Browse 125 tracked Aniimo entries by name, element, role, habitat, form and stage. Review source coverage and track your personal collection separately." },
  { path: "/map/", label: "Map", title: "Aniimo Map: Creature Locations, Habitats & Region Guides", description: "Find creature habitats by name, open regional and community maps, and check Season 2 Prismana event areas. Habitat records are separate from exact capture pins." },
  { path: "/evolution/", label: "Evolution", title: "Aniimo Evolution & Forms Guide", description: "Understand Aniimo Lumin, Gamma and Nova progression, form variants, Ascension mechanics, Prismana variants and Season 2 update changes in one place." },
  { path: "/codes/", label: "Codes", title: "Aniimo Codes (Dec 2026): Season 2 List & Redeem Guide", description: "Check December 2026 Aniimo Season 2 redeem codes (aniimoseason2, ANIIMOGIFT, Aniimo2026), in-game redemption steps and Homeland blueprint code rules." },
  { path: "/rewards/", label: "Rewards", title: "Aniimo Rewards & Claim Status", description: "Check Aniimo Season 2 reservation mail deadlines, console purchase delivery rules, historical milestone items and step-by-step missing reward checks." },
  { path: "/download/", label: "Download", title: "Aniimo Download: Official PC, Console & Mobile Stores", description: "Find official Aniimo game download links for Steam, Epic, PS5, Xbox, iOS and Android, plus release dates and safe install guidance. Avoid APK mirrors." },
  { path: "/release-date/", label: "Release Date", title: "Aniimo Release Date: PC, Console & Mobile", description: "Review Aniimo global launch dates for PC, PS5, Xbox, iOS and Android, Season 2 release milestones and official storefront availability across platforms." },
  { path: "/beginner-guide/", label: "Guides", title: "Aniimo Beginner Guide: First Steps, Teams and Level Gates", description: "Start Aniimo with the right account and server, learn catching and Twine, choose DPS or BREAK partners, and solve level-60 progression and reward-claim questions." },
  { path: "/updates/", label: "Updates", title: "Aniimo Updates & Source Log", description: "Follow Aniimo Season 2 patch notes, December 10 Echoes of the Singing Sea changes, official source reviews and material Aniimo.games guide revisions." },
  { path: "/events/", label: "Events", title: "Aniimo Events: Season 2 Regional Times & Requirements", description: "Choose APAC, Europe or Americas for Season 2 Starfrost, Tempestra and Vein Abundance schedules, permanent activities and entry requirements." },
  { path: "/weekly-plan/", label: "Weekly Plan", title: "Aniimo Weekly Plan: Season 2 Events & Repeatable Goals", description: "Plan Field Research, Legendary Reunion and Egg Heist, then check server-specific Starfrost, Tempestra and seasonal Prismana windows." },
  { path: "/launch-day/", label: "Launch Day", title: "Aniimo Launch Day Server Status, Codes & Fixes", description: "Use the Aniimo launch day command center for server status, official downloads, active codes, unlock timing and common launch fixes." },
  { path: "/launch-tracker/", label: "Launch Tracker", title: "Aniimo Launch Tracker", description: "Track Aniimo launch readiness across platform dates, official rewards, code status, source checks and post-launch verification tasks." },
  { path: "/launch-verification/", label: "Launch Verification", title: "Aniimo Launch Verification Checklist", description: "Prepare Aniimo post-launch verification templates for spawn routes, redeem codes, platform unlock times and Search Console observations." },
  { path: "/sources/", label: "Sources", title: "Aniimo Official Sources", description: "Review every official Aniimo news post, Wiki record, platform storefront listing and developer FAQ cited across Aniimo.games guides and database pages." },
  { path: "/site-index/", label: "Site Index", title: "Aniimo.games Site Index", description: "Browse every major Aniimo.games guide hub including database pages, platform pages, region guides, elements, roles and official source pages." },
  { path: "/guides/", label: "Guide Hub", title: "Aniimo Guides Hub: Beginner & Mechanics", description: "Browse Aniimo Season 2 guides, beginner tips, catching and Twine mechanics, Egg Heist strategies, Homeland RV planning and troubleshooting walkthroughs." },
  { path: "/compare/", label: "Compare", title: "Aniimo Comparisons: Platforms, AI & Multiplayer", description: "Compare Aniimo against Pokémon, Palworld, Genshin Impact and Temtem, and check crossplay, multiplayer, monetization and AI disclosures with primary sources." },
  { path: "/mechanics/", label: "Mechanics", title: "Aniimo Mechanics Guides: Twine & Homeland", description: "Learn core Aniimo gameplay systems including Twine transformations, Aniipod catching rules, Egg Heist PvP/Team Mode, Prismatic Energy and Homeland RV builds." },
  { path: "/launch/", label: "Launch Hub", title: "Aniimo Launch Hub: Platforms, Rewards & Support", description: "Check live PC, console and mobile platform guides, safe official store links, Season 2 rewards, active gift codes, server status and troubleshooting help." },
  { path: "/growth/", label: "Growth Plan", title: "Aniimo.games Growth Plan", description: "Review Aniimo.games search refresh plans, GSC query watchlists and future content update workflow." },
  { path: "/glossary/", label: "Glossary", title: "Aniimo Glossary", description: "Quick definitions for key Aniimo game terms including Pathfinder, Idyll, Twine, Aniipod, Homeland RV, Prismana variants, Holo-Battle and Egg Heist." },
  { path: "/media/", label: "Media", title: "Aniimo Images, Screenshots & Media Gallery", description: "Browse Aniimo.games media guides including official Media Center trailers, region artwork galleries, logo usage rules and screenshot source references." },
  { path: "/troubleshooting/", label: "Troubleshooting", title: "Aniimo Download & Store Availability Troubleshooting", description: "Solve Aniimo download stalls, store visibility errors, login or server checks, controller issues and missing Season 2 rewards using official support paths." },
  { path: "/source-archive/", label: "Source Archive", title: "Aniimo Source Archive", description: "Inspect the archive of official Aniimo announcements, storefront URLs, Wiki links, observation dates and the exact guides supported by each source." },
  { path: "/best-aniimo/", label: "Best Aniimo", title: choiceHub.title, description: choiceHub.description },
  { path: "/compare/aniimo/", label: "Aniimo Compare", title: "Compare Aniimo | Aniimo Wiki", description: "Compare up to four reviewed Aniimo forms side-by-side by element, role, habitats, mobility, traits, displayed combat skills and official Wiki sources." },
  { path: "/team-builder/", label: "Team Builder", title: "Aniimo Team Builder | Aniimo Wiki", description: "Build and share a shortlist of up to six reviewed forms, check element and role coverage, and compare their skill conditions." },
  { path: "/collection-tracker/", label: "Collection Tracker", title: "Aniimo Collection Tracker: Your Local Aniimo Dex", description: "Search and track wanted, captured and personally verified Aniimo. Progress counts only source-matched site entries and stays local to your browser." },
  { path: "/platforms/steam/", label: "Steam", title: "Aniimo Steam Download Guide", description: "Download Aniimo safely on Steam, review PC system requirements, check Season 2 native macOS and Steam Deck updates, and confirm cross-save account rules." },
  { path: "/platforms/mobile/", label: "Mobile", title: "Aniimo Mobile Download: iOS, Android & Availability", description: "Check Aniimo mobile availability by country, official App Store and Google Play links, device guidance and safe install paths." },
  { path: "/platforms/ps5/", label: "PS5", title: "Aniimo on PS5: Official Store & Server Guide", description: "Download Aniimo on PlayStation 5 via the official store, check PSN-region server assignment, DualSense controls and first-login cross-save linking rules." },
  { path: "/platforms/xbox/", label: "Xbox", title: "Aniimo on Xbox: Official Store & Access Guide", description: "Download Aniimo on Xbox Series X|S, check Xbox Cloud Gaming access, review controller compatibility and confirm same-server cross-platform account linking." },
  { path: "/platforms/epic-games/", label: "Epic Games", title: "Aniimo Epic Games Store Download Guide", description: "Install Aniimo from the official Epic Games Store, verify PC hardware specs, check cross-platform server rules and avoid unofficial third-party installers." },
  { path: "/platforms/ios/", label: "iOS", title: "Aniimo iOS Download & App Store Guide", description: "Check Aniimo iOS App Store availability by region, supported iPhone and iPad requirements, storage guidance and same-server mobile cross-save account rules." },
  { path: "/platforms/android/", label: "Android", title: "Aniimo Android Download & Google Play Guide", description: "Install Aniimo on Android via Google Play, review minimum device specs, fix background download restarts and confirm cross-platform account sharing rules." },
  { path: "/rewards/pre-registration/", label: "Pre-Registration", title: "Aniimo Pre-Registration Rewards Guide", description: "Track Season 2 mailbox reward distribution deadlines alongside historical global-launch pre-registration milestones, Susuta egg notes and claim eligibility." },
  { path: "/about/", label: "About", title: "About Aniimo.games", description: "Learn what Aniimo.games covers, how this independent guide site verifies official public Aniimo sources and how guides and tools are maintained." },
  { path: "/editorial-policy/", label: "Editorial Policy", title: "Aniimo.games Editorial Policy", description: "Review Aniimo.games editorial standards, official primary-source hierarchy, verification labels, revision-date tracking and reader correction guidelines." },
  { path: "/contact/", label: "Contact", title: "Contact Aniimo.games", description: "Contact the Aniimo.games editorial team to report guide corrections, missing Season 2 data, broken links, privacy inquiries or copyright concerns." },
  { path: "/privacy-policy/", label: "Privacy Policy", title: "Aniimo.games Privacy Policy", description: "Read how Aniimo.games handles limited technical logs, Cloudflare delivery, cookies, Google AdSense advertising disclosures and visitor privacy choices." },
  { path: "/terms/", label: "Terms of Use", title: "Aniimo.games Terms of Use", description: "Read the terms of use for Aniimo.games independent guides, database tools, external official store links, intellectual property attribution and disclaimers." },
];

const primaryNavPaths = ["/aniimo/", "/map/", "/guides/", "/mechanics/", "/launch/", "/codes/", "/site-index/"];
const localizedFeaturedIds = ["emberpup", "inferlupa", "glacy", "celestis", "eklue", "skippy", "susuta", "fragrancier", "wisptis", "helgon", "cozite"];

export const navRoutes = primaryNavPaths
  .map((path) => staticRoutes.find((item) => item.path === path))
  .filter(Boolean);

// An individual detail page is indexable only once its core game data is sourced.
// A reviewed source may omit a habitat. That honest absence does not make a
// substantive, form-specific record thin; unmatched legacy identities stay noindex.
const prioritySearchCreatureIds = new Set(["helion", "lunara", "irisalis", "jaguaraun", "nimbi", "eko", "skippy"]);
const coreLocalizedSlugs = new Set(["aniimo-fecha-de-lanzamiento", "aniimo-data-de-lancamento", "aniimo-telecharger", "aniimo-herunterladen"]);

export function isIndexableAniimo(item) {
  return item.status === "Confirmed" && item.review?.matched === true && item.skills.length > 0 && item.elements.length > 0 && item.element !== "Unknown";
}

// Search-curated creatures: keep pages with verified portraits, deep player guides,
// or high-signal species in search sitemaps; bare Wiki-only rows stay 200 inside the Dex.
export function isCuratedSearchAniimo(item) {
  return isIndexableAniimo(item) && (Boolean(item.image) || Boolean(detailPlayerGuides[item.id]) || prioritySearchCreatureIds.has(item.id));
}

// These operational pages remain available to editors, but are not player-facing
// search destinations and must never be included in discovery surfaces.
export const maintenanceNoindexRoutes = [
  "/growth/",
  "/growth/gsc-refresh-plan/",
  "/growth/query-refresh-watchlist/",
  "/launch-tracker/",
  "/launch-verification/",
];

export const archivedNoindexRoutes = [
  ...newsTopics.map(newsTopicPath),
  "/topics/aniimo-review/",
  "/topics/aniimo-demo/",
  "/topics/aniimo-pax-east/",
  "/topics/aniimo-tgs/",
  "/stages/unverified/",
  "/status/confirmed/",
  ...glossaryTopics.map((topic) => normalizePath(`/glossary/${topic.slug}`)),
  "/topics/aniimo-beta/",
  "/launch/aniimo-launch-countdown/",
  "/compare/aniimo-developer/",
  "/compare/aniimo-price/",
  "/media/aniimo-trailer-breakdown/",
  "/media/aniimo-wallpaper/",
  ...localizedTopics.filter((topic) => !coreLocalizedSlugs.has(topic.slug)).map((topic) => normalizePath(`/${topic.locale === "pt" ? "pt-br" : topic.locale}/${topic.slug}`)),
  ...aniimo.filter((item) => localizedFeaturedIds.slice(0, 7).includes(item.id)).map((item) => normalizePath(`/pt-br/aniimo/${item.id}`)),
  ...aniimo.filter((item) => isIndexableAniimo(item) && !isCuratedSearchAniimo(item)).map((item) => normalizePath(`/aniimo/${item.id}`)),
];

export const noindexRoutes = [...maintenanceNoindexRoutes, ...archivedNoindexRoutes, ...aniimo.filter((item) => !isIndexableAniimo(item)).map((item) => `/aniimo/${item.id}/`)];

export function isMaintenanceNoindexRoute(path) {
  return maintenanceNoindexRoutes.includes(normalizePath(path));
}

export function isNoindexRoute(path) {
  return noindexRoutes.includes(normalizePath(path));
}

export function normalizePath(path) {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

// Keep route lookup separate from the query that carries a saved tool selection.
export function navigationTarget(href) {
  const url = new URL(href, siteUrl);
  const path = canonicalContentPath(normalizePath(url.pathname));
  return { path, href: `${path}${url.search}${url.hash}` };
}

export function aniimoPath(item) {
  return normalizePath(`/aniimo/${item.id}`);
}

export function localizedAniimoPath(item, locale = "pt-BR") {
  return normalizePath(`/${locale === "pt-BR" ? "pt-br" : locale}/aniimo/${item.id}`);
}

export function regionPath(region) {
  return normalizePath(`/regions/${region.id}`);
}

export function elementPath(element) {
  return normalizePath(`/elements/${element.toLowerCase()}`);
}

export function rolePath(role) {
  return normalizePath(`/roles/${role.toLowerCase()}`);
}

export function stagePath(stage) {
  return normalizePath(`/stages/${slugify(stage)}`);
}

export function statusPath(status) {
  return normalizePath(`/status/${slugify(status)}`);
}

export function beginnerTopicPath(topic) {
  return normalizePath(`/${topic.slug}`);
}

export function downloadTopicPath(topic) {
  return canonicalContentPath(normalizePath(`/download/${topic.slug}`));
}

export function codeRewardTopicPath(topic) {
  const rewardSlugs = ["junior-wayfarer", "susuta-egg", "milestones"];
  return canonicalContentPath(normalizePath(`/${rewardSlugs.includes(topic.slug) ? "rewards" : "codes"}/${topic.slug}`));
}

export function newsTopicPath(topic) {
  return normalizePath(`/news/${topic.slug}`);
}

export function locationTopicPath(region) {
  return canonicalContentPath(normalizePath(`/locations/${region.id}`));
}

export function choiceTopicPath(topic) {
  return normalizePath(`/${topic.slug}`);
}

export function officialPitchTopicPath(topic) {
  return normalizePath(`/guides/${topic.slug}`);
}

export function socialIntentTopicPath(topic) {
  return normalizePath(`/compare/${topic.slug}`);
}

export function searchSuggestionTopicPath(topic) {
  return normalizePath(`/topics/${topic.slug}`);
}

export function glossaryTopicPath(topic) {
  return normalizePath(`/glossary/${topic.slug}`);
}

export function troubleshootingTopicPath(topic) {
  return normalizePath(`/troubleshooting/${topic.slug}`);
}

export function mechanicDeepDiveTopicPath(topic) {
  return normalizePath(`/mechanics/${topic.slug}`);
}

export function mediaDetailTopicPath(topic) {
  return normalizePath(`/media/${topic.slug}`);
}

export function conversionTopicPath(topic) {
  return canonicalContentPath(normalizePath(`/launch/${topic.slug}`));
}

export function refreshPlanningTopicPath(topic) {
  return normalizePath(`/growth/${topic.slug}`);
}

export function freshnessPagePath(topic) {
  return normalizePath(`/updates/${topic.slug}`);
}

export function localizedTopicPath(topic) {
  return normalizePath(`/${topic.locale === "pt" ? "pt-br" : topic.locale}/${topic.slug}`);
}

export function canonicalUrl(path) {
  return `${siteUrl}${normalizePath(path)}`;
}

export function findAniimoBySlug(slug) {
  return aniimo.find((item) => item.id === slug || item.aliases?.includes(slug));
}

export function findRegionBySlug(slug) {
  return regions.find((item) => item.id === slug);
}

export function resolveRoute(path) {
  const normalized = normalizePath(path);
  if (consolidatedRoutes[normalized]) {
    const target = resolveRoute(consolidatedRoutes[normalized]);
    return { type: "consolidated-redirect", path: normalized, redirectTo: target.path, title: target.title, description: target.description };
  }
  // The launch tracker is a real player-facing status hub. Keep it noindex
  // while preserving a 200 response so old crawled links do not become 404s.
  if (isMaintenanceNoindexRoute(normalized) && normalized !== "/launch-tracker/") {
    return {
      type: "not-found",
      path: normalized,
      title: "Page Not Available | Aniimo.games",
      description: "This Aniimo.games page is not available as a public guide.",
    };
  }
  const localizedAniimoMatch = normalized.match(/^\/pt-br\/aniimo\/([^/]+)\/$/);
  if (localizedAniimoMatch) {
    const item = findAniimoBySlug(localizedAniimoMatch[1]);
    if (item && isIndexableAniimo(item)) return { type: "localized-aniimo", path: localizedAniimoPath(item), title: `${item.name} Aniimo: Localização, Evolução e Habilidades`, description: `Guia em português sobre ${item.name}: região, formas, evolução, função, habilidade e status da fonte oficial.`, detail: item, locale: "pt-BR" };
  }
  if (normalized.startsWith("/pt/")) {
    const legacy = normalized.replace(/^\/pt\//, "/pt-br/");
    const target = localizedTopics.find((item) => localizedTopicPath(item) === legacy);
    if (target) return { type: "localized-legacy", path: normalized, redirectTo: legacy, title: target.title, description: target.description, localizedTopic: target };
  }
  if (normalized === "/updates/official-news-tracker/") {
    const target = freshnessPages.find((item) => item.slug === "official-news");
    return {
      type: "freshness-page-redirect",
      path: "/updates/official-news-tracker/",
      redirectTo: freshnessPagePath(target),
      title: target.title,
      description: target.description,
      freshnessPage: target,
    };
  }
  if (normalized === "/compare/aniimo/") return { type: "aniimo-compare", path: normalized, title: "Compare Aniimo | Aniimo Wiki", description: "Compare up to four reviewed Aniimo forms side-by-side by element, role, habitats, mobility, traits, displayed combat skills and official Wiki sources." };
  if (normalized === "/team-builder/") return { type: "team-builder", path: normalized, title: "Aniimo Team Builder | Aniimo Wiki", description: "Build and share a shortlist of up to six reviewed forms, check element and role coverage, and compare their skill conditions." };
  if (normalized === "/collection-tracker/") return { type: "collection-tracker", path: normalized, title: "Aniimo Collection Tracker: Your Local Aniimo Dex", description: "Search and track wanted, captured and personally verified Aniimo. Progress counts only source-matched site entries and stays local to your browser." };
  if (normalized === "/weekly-plan/") return { type: "weekly-plan", path: normalized, title: "Aniimo Weekly Plan: Season 2 Events & Repeatable Goals", description: "Plan Field Research, Legendary Reunion and Egg Heist, then check server-specific Starfrost, Tempestra and seasonal Prismana windows." };
  const aniimoMatch = normalized.match(/^\/aniimo\/([^/]+)\//);
  if (aniimoMatch) {
    const detail = findAniimoBySlug(aniimoMatch[1]);
    if (detail) {
      return {
        type: "aniimo",
        path: aniimoPath(detail),
        title: detail.playerGuide?.seoTitle || `${detail.name}: Location, Forms & Skills | Aniimo`,
        description: detail.playerGuide?.seoDescription || `Check ${detail.name} by reviewed form: elements, role, habitats, trait, skills and official-source scope. Evolution and capture requirements are labeled separately.`,
        detail,
      };
    }
  }

  const regionMatch = normalized.match(/^\/regions\/([^/]+)\//);
  if (regionMatch) {
    const regionDetail = findRegionBySlug(regionMatch[1]);
    if (regionDetail) {
      const highIntentRegions = new Set(["sea-of-flowers", "forest-of-falling-stars", "blitzwood"]);
      return {
        type: "region",
        path: regionPath(regionDetail),
        title: regionDetail.id === "nimbus-fields" ? "Nimbus Fields Map: 12 Listed Aniimo & Habitat Guide" : highIntentRegions.has(regionDetail.id) ? `${regionDetail.name} Aniimo Map, Locations & Route Guide` : `${regionDetail.name} Aniimo Locations & Route Guide`,
        description: regionDetail.id === "nimbus-fields" ? "Find Nimbus Fields habitat records for Emberpup, Chirpi, Budclaw and more. Choose a creature, open its source and filter the community map before traveling." : highIntentRegions.has(regionDetail.id)
          ? `Plan a ${regionDetail.name} Aniimo route: choose a creature or resource, open the region map layer, use travel points, and verify live encounter conditions.`
          : `${regionDetail.name} route guide with reviewed Aniimo habitat lists, exploration mechanics, travel checklists and direct community map links.`,
        regionDetail,
      };
    }
  }

  const elementMatch = normalized.match(/^\/elements\/([^/]+)\//);
  if (elementMatch) {
    const guide = collectionGuide(aniimo, "element", elementMatch[1]);
    const label = guide.label;
    return {
      type: "element",
      path: elementPath(elementMatch[1]),
      title: guide.seoTitle || `${label} Aniimo Element Guide | Aniimo Wiki`,
      description: guide.seoDescription || `Compare reviewed ${label} Aniimo forms, including secondary elements, roles, skill conditions, habitats and official sources.`,
      element: elementMatch[1],
    };
  }

  const roleMatch = normalized.match(/^\/roles\/([^/]+)\//);
  if (roleMatch) {
    const guide = collectionGuide(aniimo, "role", roleMatch[1]);
    const label = guide.label;
    return {
      type: "role",
      path: rolePath(roleMatch[1]),
      title: guide.seoTitle || `${label} Aniimo Role Guide | Aniimo Wiki`,
      description: guide.seoDescription || `Compare reviewed ${label} Aniimo forms by elements, skill conditions, habitats and official sources.`,
      role: roleMatch[1],
    };
  }

  const stageMatch = normalized.match(/^\/stages\/([^/]+)\//);
  if (stageMatch) {
    const stage = findBySlug([...new Set(aniimo.map((item) => item.stage))], stageMatch[1]);
    if (stage) {
      return {
        type: "stage",
        path: stagePath(stage),
        title: `${stage} Aniimo Guide | Aniimo Wiki`,
        description: `Browse ${stage} Aniimo by official Wiki number, element, role, region and related detail pages.`,
        stage,
      };
    }
  }

  const statusMatch = normalized.match(/^\/status\/([^/]+)\//);
  if (statusMatch) {
    const status = findBySlug([...new Set(aniimo.map((item) => item.status))], statusMatch[1]);
    if (status) {
      return {
        type: "status",
        path: statusPath(status),
        title: `${status} Aniimo Data Guide | Aniimo Wiki`,
        description: `Browse ${status} Aniimo entries by official Wiki number, element, role, stage, region and source notes.`,
        status,
      };
    }
  }

  const beginnerTopic = beginnerTopics.find((item) => beginnerTopicPath(item) === normalized);
  if (beginnerTopic) return { type: "beginner-topic", path: beginnerTopicPath(beginnerTopic), title: beginnerTopic.title, description: beginnerTopic.description, beginnerTopic };

  const downloadTopic = downloadTopics.find((item) => normalizePath(`/download/${item.slug}`) === normalized);
  if (downloadTopic) return { type: "download-topic", path: downloadTopicPath(downloadTopic), title: downloadTopic.title, description: downloadTopic.description, downloadTopic };

  const codeRewardTopic = undefined; // All former code/reward subtopics are consolidated above.
  if (codeRewardTopic) return { type: "code-reward-topic", path: codeRewardTopicPath(codeRewardTopic), title: codeRewardTopic.title, description: codeRewardTopic.description, codeRewardTopic };

  const newsTopic = newsTopics.find((item) => newsTopicPath(item) === normalized);
  if (newsTopic) return { type: "news-topic", path: newsTopicPath(newsTopic), title: newsTopic.title, description: newsTopic.summary, newsTopic };

  const locationMatch = normalized.match(/^\/locations\/([^/]+)\//);
  if (locationMatch) {
    const locationRegion = findRegionBySlug(locationMatch[1]);
    if (locationRegion) {
      return {
        type: "location-topic",
        path: locationTopicPath(locationRegion),
        title: `${locationRegion.name} Aniimo Location Guide`,
        description: `Choose a source-listed ${locationRegion.name} Aniimo and exact form, compare its habitat and plan a visit using the linked community map.`,
        locationRegion,
      };
    }
  }

  const choiceTopic = choiceTopics.find((item) => choiceTopicPath(item) === normalized);
  if (choiceTopic) return { type: "choice-topic", path: choiceTopicPath(choiceTopic), title: choiceTopic.title, description: choiceTopic.description, choiceTopic };

  const officialPitchTopic = officialPitchTopics.find((item) => officialPitchTopicPath(item) === normalized);
  if (officialPitchTopic) return { type: "official-pitch-topic", path: officialPitchTopicPath(officialPitchTopic), title: officialPitchTopic.title, description: officialPitchTopic.description, officialPitchTopic };

  const socialIntentTopic = socialIntentTopics.find((item) => socialIntentTopicPath(item) === normalized);
  if (socialIntentTopic) return { type: "social-intent-topic", path: socialIntentTopicPath(socialIntentTopic), title: socialIntentTopic.title, description: socialIntentTopic.description, socialIntentTopic };

  const searchSuggestionTopic = searchSuggestionTopics.find((item) => searchSuggestionTopicPath(item) === normalized);
  if (searchSuggestionTopic) return { type: "search-suggestion-topic", path: searchSuggestionTopicPath(searchSuggestionTopic), title: searchSuggestionTopic.title, description: searchSuggestionTopic.description, searchSuggestionTopic };

  if (normalized === "/guides/" || normalized === "/guide/") {
    return { type: "static", path: "/guides/", label: "Guide Hub", title: "Aniimo Guides Hub: Season 2 & Mechanics", description: "Browse Aniimo Season 2 guides, beginner tips, catching and Twine mechanics, Egg Heist strategies, Homeland RV planning and troubleshooting walkthroughs." };
  }

  const glossaryTopic = glossaryTopics.find((item) => glossaryTopicPath(item) === normalized);
  if (glossaryTopic) return { type: "glossary-topic", path: glossaryTopicPath(glossaryTopic), title: glossaryTopic.title, description: glossaryTopic.description, glossaryTopic };

  const troubleshootingTopic = troubleshootingTopics.find((item) => troubleshootingTopicPath(item) === normalized);
  if (troubleshootingTopic) return { type: "troubleshooting-topic", path: troubleshootingTopicPath(troubleshootingTopic), title: troubleshootingTopic.title, description: troubleshootingTopic.description, troubleshootingTopic };

  const mechanicDeepDiveTopic = mechanicDeepDiveTopics.find((item) => mechanicDeepDiveTopicPath(item) === normalized);
  if (mechanicDeepDiveTopic) return { type: "mechanic-deep-dive-topic", path: mechanicDeepDiveTopicPath(mechanicDeepDiveTopic), title: mechanicDeepDiveTopic.title, description: mechanicDeepDiveTopic.description, mechanicDeepDiveTopic };

  const mediaDetailTopic = mediaDetailTopics.find((item) => mediaDetailTopicPath(item) === normalized);
  if (mediaDetailTopic) return { type: "media-detail-topic", path: mediaDetailTopicPath(mediaDetailTopic), title: mediaDetailTopic.title, description: mediaDetailTopic.description, mediaDetailTopic };

  const conversionTopic = conversionTopics.find((item) => normalizePath(`/launch/${item.slug}`) === normalized);
  if (conversionTopic) return { type: "conversion-topic", path: conversionTopicPath(conversionTopic), title: conversionTopic.title, description: conversionTopic.description, conversionTopic };

  const refreshPlanningTopic = refreshPlanningTopics.find((item) => refreshPlanningTopicPath(item) === normalized);
  if (refreshPlanningTopic) return { type: "refresh-planning-topic", path: refreshPlanningTopicPath(refreshPlanningTopic), title: refreshPlanningTopic.title, description: refreshPlanningTopic.description, refreshPlanningTopic };

  const freshnessPage = freshnessPages.find((item) => freshnessPagePath(item) === normalized);
  if (freshnessPage) return { type: "freshness-page", path: freshnessPagePath(freshnessPage), title: freshnessPage.title, description: freshnessPage.description, freshnessPage };

  const localizedTopic = localizedTopics.find((item) => localizedTopicPath(item) === normalized);
  if (localizedTopic) return { type: "localized-topic", path: localizedTopicPath(localizedTopic), title: localizedTopic.title, description: localizedTopic.description, localizedTopic };

  const staticRoute = staticRoutes.find((item) => item.path === normalized);
  if (staticRoute) {
    const mobileType = normalized.match(/^\/platforms\/(mobile|ios|android)\/$/)?.[1];
    const platformGuide = mobileType && downloadTopics.find(topic => topic.slug === mobileType);
    return { type: "static", ...staticRoute, ...(platformGuide ? {platformGuide, title: platformGuide.title, description: platformGuide.description} : {}) };
  }

  return {
    type: "not-found",
    path: "/",
    title: "Aniimo Wiki: Release Date, Codes, Map & Database",
    description: gameInfo.summary,
  };
}

export function sitemapRoutes() {
  return primarySitemapRoutes();
}

export function fullSitemapRoutes() {
  const indexableAniimo = aniimo.filter(isIndexableAniimo);
  return uniqueRoutes([
    ...staticRoutes.filter((item) => !noindexRoutes.includes(item.path) && !consolidatedRoutes[item.path]).map((item) => item.path),
    ...[...new Set(indexableAniimo.flatMap((item) => item.elements))].map(elementPath),
    ...[...new Set(indexableAniimo.map((item) => item.role))].map(rolePath),
    ...[...new Set(indexableAniimo.map((item) => item.stage))].map(stagePath),
    ...[...new Set(indexableAniimo.map((item) => item.status))].map(statusPath),
    ...beginnerTopics.map(beginnerTopicPath),
    ...downloadTopics.map(downloadTopicPath),
    ...codeRewardTopics.map(codeRewardTopicPath),
    ...regions.map(locationTopicPath),
    ...choiceTopics.map(choiceTopicPath),
    ...officialPitchTopics.map(officialPitchTopicPath),
    ...socialIntentTopics.map(socialIntentTopicPath),
    ...searchSuggestionTopics.filter((topic) => !noindexRoutes.includes(searchSuggestionTopicPath(topic))).map(searchSuggestionTopicPath),
    ...glossaryTopics.map(glossaryTopicPath),
    ...troubleshootingTopics.map(troubleshootingTopicPath),
    ...mechanicDeepDiveTopics.map(mechanicDeepDiveTopicPath),
    ...mediaDetailTopics.map(mediaDetailTopicPath),
    ...conversionTopics.map(conversionTopicPath),
    ...freshnessPages.map(freshnessPagePath),
    ...localizedTopics.map(localizedTopicPath),
    ...indexableAniimo.map(aniimoPath),
    ...indexableAniimo.filter((item) => hasLocalizedDetail(item)).map((item) => localizedAniimoPath(item)),
    ...regions.map(regionPath),
  ]).filter((path) => !consolidatedRoutes[path] && !noindexRoutes.includes(path));
}

export function primarySitemapRoutes() {
  const featuredAniimo = [
    "glacy",
    "inferlupa",
    "fragrancier",
    "wisptis",
    "eklue",
    "skippy",
    "cozite",
    "helgon",
    "emberpup",
    "susuta",
  ];

  return uniqueRoutes([
    "/",
    "/aniimo/",
    "/map/",
    "/guides/",
    "/codes/",
    "/rewards/",
    "/download/",
    "/release-date/",
    "/launch/",
    "/launch-day/",
    "/events/",
    "/weekly-plan/",
    "/site-index/",
    "/mechanics/",
    "/evolution/",
    "/best-aniimo/",
    "/updates/",
    "/beginner-guide/",
    "/team-builder/",
    "/media/",
    "/troubleshooting/",
    ...choiceTopics.map(choiceTopicPath),
    ...[...new Set(aniimo.filter(isIndexableAniimo).flatMap((item) => item.elements))].map(elementPath),
    ...[...new Set(aniimo.filter(isIndexableAniimo).map((item) => item.role))].map(rolePath),
    ...localizedTopics
      .filter((topic) =>
        ["aniimo-data-de-lancamento", "aniimo-telecharger", "aniimo-herunterladen"].includes(topic.slug) ||
        ["pt", "fr", "de", "es"].some((loc) => topic.locale === loc && localizedTopics.find((first) => first.locale === loc)?.slug === topic.slug)
      )
      .map(localizedTopicPath),
    "/platforms/steam/",
    "/platforms/mobile/",
    "/platforms/ps5/",
    "/platforms/xbox/",
    "/platforms/epic-games/",
    "/platforms/ios/",
    "/platforms/android/",
    ...downloadTopics.map(downloadTopicPath),
    ...codeRewardTopics.map(codeRewardTopicPath),
    ...beginnerTopics.map(beginnerTopicPath),
    ...officialPitchTopics.map(officialPitchTopicPath),
    ...socialIntentTopics
      .filter((topic) => ["aniimo-crossplay", "aniimo-cross-save", "aniimo-controller-support", "aniimo-system-requirements", "aniimo-coop", "aniimo-pvp", "aniimo-price", "aniimo-developer", "aniimo-vs-temtem", "games-like-aniimo"].includes(topic.slug))
      .map(socialIntentTopicPath),
    ...searchSuggestionTopics
      .filter((topic) => ["aniimo-apk", "aniimo-torrent", "aniimo-beta-key", "aniimo-official-website", "aniimo-wiki-dex", "aniimo-combat", "aniimo-solo", "aniimo-evolution-list", "aniimo-locations", "aniimo-cross-save", "aniimo-controller-support", "aniimo-system-requirements", "aniimo-vs-temtem", "games-like-aniimo"].includes(topic.slug))
      .map(searchSuggestionTopicPath),
    ...troubleshootingTopics.map(troubleshootingTopicPath),
    ...mechanicDeepDiveTopics.map(mechanicDeepDiveTopicPath),
    ...mediaDetailTopics.filter((topic) => ["aniimo-trailers", "aniimo-logo"].includes(topic.slug)).map(mediaDetailTopicPath),
    ...regions.map(regionPath),
    ...regions.map(locationTopicPath),
    ...featuredAniimo.map((slug) => aniimo.find((item) => item.id === slug)).filter(isIndexableAniimo).map(aniimoPath),
    ...aniimo.filter((item) => localizedFeaturedIds.includes(item.id)).filter(isIndexableAniimo).map((item) => localizedAniimoPath(item)),
  ]).filter((path) => fullSitemapRoutes().includes(path));
}

export function prerenderRoutes() {
  return uniqueRoutes([
    ...fullSitemapRoutes(),
    ...Object.keys(consolidatedRoutes),
    // Preserve unresolved legacy entries as explanatory noindex pages.
    ...aniimo.filter((item) => !isIndexableAniimo(item)).map(aniimoPath),
    // Keep this noindex support hub crawlable as a real 200 page.
    "/launch-tracker/",
    ...archivedNoindexRoutes,
    ...aniimo.flatMap((item) => (item.aliases || []).map((alias) => normalizePath(`/aniimo/${alias}`))),
  ]);
}

export function pageFaqsForRoute(routeInfo) {
  if (["element", "role", "stage", "status"].includes(routeInfo.type)) return collectionGuide(aniimo, routeInfo.type, routeInfo[routeInfo.type]).faq;
  if (routeInfo.path === "/map/") return mapSearchFaq;
  if (routeInfo.path === "/beginner-guide/") return beginnerFaq;
  if (routeInfo.path === "/best-aniimo/") return choiceHub.faq;
  const topic = topicForRoute(routeInfo);
  if (topic?.faq) return topic.faq;
  if (routeInfo.newsTopic) return [];

  if (routeInfo.detail) {
    const detail = routeInfo.detail;
    if (detail.faq) return detail.faq;
    return [
      [`Where can I find ${detail.name}?`, `${detail.name} is tracked under ${detail.region}. Spawn and route details stay separated from official index facts until verified.`],
      [`How does ${detail.name} evolve?`, detail.evolution],
    ];
  }

  if (routeInfo.path === "/aniimo/") return faqs.database;
  if (routeInfo.path === "/codes/") return faqs.codes;
  if (routeInfo.path === "/download/") return faqs.download;
  return routeInfo.path === "/" ? faqs.home : [];
}

export function structuredDataForRoute(routeInfo, pageFaqs) {
  const url = canonicalUrl(routeInfo.path);
  const base = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Aniimo.games",
      url: siteUrl,
      description: "Independent Aniimo wiki and guide site using official public sources and clearly labeled launch verification notes.",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "editorial support",
        url: `${siteUrl}/contact/`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Aniimo Wiki",
      url: siteUrl,
      publisher: {
        "@type": "Organization",
        name: "Aniimo.games",
        url: siteUrl,
      },
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteUrl}/aniimo/?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ];

  if (routeInfo.path !== "/") {
    const breadcrumbs = [
      { name: "Home", item: siteUrl },
      { name: routeInfo.detail?.name || routeInfo.regionDetail?.name || routeInfo.title.replace(" | Aniimo Wiki", ""), item: url },
    ];
    base.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: crumb.item,
      })),
    });
  }

  if (routeInfo.path === "/" || routeInfo.path === "/download/" || routeInfo.path === "/release-date/") {
    base.push({
      "@context": "https://schema.org",
      "@type": "VideoGame",
      name: gameInfo.title,
      description: gameInfo.summary,
      genre: gameInfo.genre,
      gamePlatform: platforms.map((platform) => platform.name),
      publisher: gameInfo.publisher,
      url: siteUrl,
      image: canonicalAssetUrl(gameInfo.ogImage),
      datePublished: releaseInfo.pcConsole,
    });
  }

  if (routeInfo.path === "/") {
    base.push({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: routeInfo.title,
      description: routeInfo.description,
      url,
      dateModified: contentModifiedForRoute(routeInfo),
      datePublished: "2026-08-27",
      author: {
        ...editorialEntity,
      },
      publisher: {
        "@type": "Organization",
        name: "Aniimo.games",
        url: siteUrl,
      },
    });
  }

  if (routeInfo.path === "/aniimo/") {
    base.push({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Aniimo Dex",
      description: routeInfo.description,
      url,
      mainEntity: {
        "@type": "ItemList",
        name: "Aniimo Dex",
        itemListElement: aniimo.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: canonicalUrl(aniimoPath(item)),
          name: item.name,
        })),
      },
    });
  }

  if (routeInfo.path === "/map/") {
    base.push({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Aniimo Map",
      description: routeInfo.description,
      url,
      mainEntity: {
        "@type": "ItemList",
        name: "Aniimo region guide",
        itemListElement: regions.map((region, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: canonicalUrl(regionPath(region)),
          name: region.name,
        })),
      },
    });
  }

  if (routeInfo.detail || routeInfo.regionDetail) {
    const entity = routeInfo.detail || routeInfo.regionDetail;
    base.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: routeInfo.title,
      description: routeInfo.description,
      image: canonicalAssetUrl(entity.image || gameInfo.ogImage),
      dateModified: contentModifiedForRoute(routeInfo),
      datePublished: "2026-08-27",
      author: {
        ...editorialEntity,
      },
      publisher: {
        "@type": "Organization",
        name: "Aniimo.games",
      },
      mainEntityOfPage: url,
    });
  }

  const topic = topicForRoute(routeInfo);
  if (topic) {
    if (pageFaqs?.length && !routeInfo.detail && !routeInfo.regionDetail) {
      base.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: pageFaqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: {
            "@type": "Answer",
            text: answer,
          },
        })),
      });
    }
    base.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: routeInfo.title,
      description: routeInfo.description,
      image: canonicalAssetUrl(topic.image || gameInfo.ogImage),
      dateModified: contentModifiedForRoute(routeInfo),
      datePublished: topic.published || topic.date || "2026-08-27",
      author: {
        ...editorialEntity,
      },
      publisher: {
        "@type": "Organization",
        name: "Aniimo.games",
      },
      mainEntityOfPage: url,
    });
  }

  return base;
}

function topicForRoute(routeInfo) {
  return routeInfo.platformGuide
    || routeInfo.beginnerTopic
    || routeInfo.downloadTopic
    || routeInfo.codeRewardTopic
    || routeInfo.newsTopic
    || routeInfo.choiceTopic
    || routeInfo.officialPitchTopic
    || routeInfo.socialIntentTopic
    || routeInfo.searchSuggestionTopic
    || routeInfo.glossaryTopic
    || routeInfo.troubleshootingTopic
    || routeInfo.mechanicDeepDiveTopic
    || routeInfo.mediaDetailTopic
    || routeInfo.conversionTopic
    || routeInfo.refreshPlanningTopic
    || routeInfo.freshnessPage
    || routeInfo.localizedTopic;
}

function canonicalAssetUrl(path) {
  return path?.startsWith("http") ? path : `${siteUrl}${path}`;
}

function titleCase(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function findBySlug(values, slug) {
  return values.find((value) => slugify(value) === slug);
}

function uniqueRoutes(routes) {
  return [...new Set(routes.map(normalizePath))];
}
