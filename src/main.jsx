import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { aniimo, officialLinks, siteLastUpdated } from "../data/content.js";
import { localeForPath, messagesForPath } from "../data/locales/index.js";
import { siteChromeForLocale } from "../data/locales/site-chrome.js";
import {
  findAniimoBySlug,
  isIndexableAniimo,
  findRegionBySlug,
  navRoutes,
  normalizePath,
  navigationTarget,
  resolveRoute,
} from "./lib/routes.js";
import { matchesAniimoSearch, databaseFiltersFromSearch } from "./lib/database-search.js";
import { applySeo } from "./seo/runtime.js";
import { RouteContent } from "./pages/route-content.jsx";
import { localizedAniimoPath, hasLocalizedDetail } from "./lib/routes.js";
import "./styles.css";

// Topic bodies are loaded before rendering, so visible text and FAQ metadata agree.
async function loadRouteTopic(path) {
  await Promise.all(Object.values(resolveRoute(path)).filter(value => value?.loadBody).map(topic => topic.loadBody()));
}

let navigationRequest = 0;

function App() {
  const [path, setPath] = useState(navigationTarget(window.location.href).path);
  const [routeKey, setRouteKey] = useState(window.location.pathname + window.location.search);
  const initialFilters = databaseFiltersFromSearch(window.location.search);
  const [query, setQuery] = useState(initialFilters.q);
  const [element, setElement] = useState(initialFilters.element);
  const [region, setRegion] = useState(initialFilters.region);
  const [role, setRole] = useState(initialFilters.role);
  const [stage, setStage] = useState(initialFilters.stage);
  const [statusFilter, setStatusFilter] = useState(initialFilters.status);
  const [sortBy, setSortBy] = useState(initialFilters.sort);

  function restoreDatabaseFilters(search) {
    const filters = databaseFiltersFromSearch(search);
    setQuery(filters.q); setElement(filters.element); setRegion(filters.region);
    setRole(filters.role); setStage(filters.stage); setStatusFilter(filters.status); setSortBy(filters.sort);
  }

  const elements = ["All", ...new Set(aniimo.flatMap((item) => item.elements))];
  const regionNames = ["All", ...new Set(aniimo.flatMap((item) => item.habitats || [item.region]))];
  const roles = ["All", ...new Set(aniimo.map((item) => item.role))];
  const stages = ["All", ...new Set(aniimo.map((item) => item.stage))];

  const filteredAniimo = useMemo(() => {
    return aniimo.filter((item) => {
      return (
        matchesAniimoSearch(item, query) &&
        (element === "All" || item.elements.includes(element)) &&
        (region === "All" || (item.habitats || [item.region]).includes(region)) &&
        (role === "All" || item.role === role) &&
        (stage === "All" || item.stage === stage)
      );
    });
  }, [query, element, region, role, stage]);

  async function navigate(event, href) {
    if (!href.startsWith("/") || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return;
    event.preventDefault();
    const target = navigationTarget(href);
    const request = ++navigationRequest;
    try {
      await loadRouteTopic(target.path);
    } catch {
      if (request === navigationRequest) window.location.assign(target.href);
      return;
    }
    if (request !== navigationRequest) return;
    window.history.pushState({}, "", target.href);
    if (target.path === "/aniimo/") restoreDatabaseFilters(new URL(target.href, window.location.origin).search);
    setRouteKey(target.href);
    setPath(target.path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  React.useEffect(() => {
    if (path !== "/aniimo/") return;
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (element !== "All") params.set("element", element);
    if (region !== "All") params.set("region", region);
    if (role !== "All") params.set("role", role);
    if (stage !== "All") params.set("stage", stage);
    if (statusFilter !== "All") params.set("status", statusFilter);
    if (sortBy !== "Number") params.set("sort", sortBy);
    const next = params.toString() ? `/aniimo/?${params}` : "/aniimo/";
    if (window.location.pathname + window.location.search !== next) window.history.replaceState({}, "", next);
  }, [path, query, element, region, role, stage, statusFilter, sortBy]);

  React.useEffect(() => {
    const onPopState = async () => {
      const request = ++navigationRequest;
      const next = navigationTarget(window.location.href).path;
      try {
        await loadRouteTopic(next);
        if (request === navigationRequest) {
          if (next === "/aniimo/") restoreDatabaseFilters(window.location.search);
          setRouteKey(window.location.pathname + window.location.search + window.location.hash);
          setPath(next);
        }
      } catch {
        if (request === navigationRequest) window.location.reload();
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  React.useEffect(() => {
    applySeo(path);
  }, [path]);

  const routeInfo = resolveRoute(path);
  const portugueseHref = path.startsWith("/pt-br/") ? "/" : (path.startsWith("/aniimo/") && routeInfo.detail && hasLocalizedDetail(routeInfo.detail) ? `/pt-br/aniimo/${routeInfo.detail.id}/` : "/pt-br/aniimo-download/");
  const ui = messagesForPath(path);
  const chrome = siteChromeForLocale(localeForPath(path));
  const aniimoMatch = path.match(/^\/aniimo\/([^/]+)\//);
  const regionMatch = path.match(/^\/regions\/([^/]+)\//);
  const detail = aniimoMatch ? findAniimoBySlug(aniimoMatch[1]) : null;
  const regionDetail = regionMatch ? findRegionBySlug(regionMatch[1]) : null;

  const sharedProps = {
    query,
    setQuery,
    element,
    setElement,
    region,
    setRegion,
    role,
    setRole,
    stage,
    setStage,
    statusFilter,
    setStatusFilter,
    sortBy,
    setSortBy,
    elements,
    regionNames,
    roles,
    stages,
    filteredAniimo,
    navigate,
  };

  function showPrivacyChoices(event) {
    event.preventDefault();
    if (typeof window.googlefc?.showRevocationMessage === "function") {
      window.googlefc.showRevocationMessage();
    } else {
      window.location.href = "/privacy-policy/#advertising-choices";
    }
  }

  return (
    <>
      <header className="topbar" lang={chrome.code}>
        <a className="brand" href="/" onClick={(event) => navigate(event, "/")}>
          <span className="brand-wordmark"><strong>Aniimo.games</strong><small>{chrome.brand}</small></span>
        </a>
        <nav>
          {navRoutes.map(({ label, path: navPath }) => (
            <a key={label} href={navPath} aria-current={path === navPath ? "page" : undefined} onClick={(event) => navigate(event, navPath)}>
              {chrome.nav[label] || label}
            </a>
          ))}
        </nav>
        <a className="language-switch" href={localeForPath(path) === "pt-BR" ? "/" : portugueseHref} onClick={(event) => navigate(event, localeForPath(path) === "pt-BR" ? "/" : portugueseHref)}>{localeForPath(path) === "pt-BR" ? "English" : "Português (Brasil)"}</a>
      </header>

      <main>
        <RouteContent key={routeKey} routeInfo={routeInfo} path={path} detail={detail} regionDetail={regionDetail} sharedProps={sharedProps} navigate={navigate} />
      </main>
      <footer className="site-footer" lang={chrome.code}>
        <div>
          <strong>Aniimo.games</strong>
          <p>{chrome.description}</p>
          {chrome.destinationNote && <p>{chrome.destinationNote}</p>}
          <p lang="en">©Pawprint Interactive Entertainment Pte. Ltd., fan-made, not official. <a href="https://www.aniimo.com/aniimo-derivative-works-guidelines">Content guidelines</a></p>
        </div>
        <nav aria-label={chrome.information}>
          <a href="/about/" onClick={(event) => navigate(event, "/about/")}>{chrome.footer[0]}</a>
          <a href="/editorial-policy/" onClick={(event) => navigate(event, "/editorial-policy/")}>{chrome.footer[1]}</a>
          <a href="/sources/" onClick={(event) => navigate(event, "/sources/")}>{chrome.footer[2]}</a>
          <a href="/contact/" onClick={(event) => navigate(event, "/contact/")}>{chrome.footer[3]}</a>
          <a href="/privacy-policy/" onClick={(event) => navigate(event, "/privacy-policy/")}>{chrome.footer[4]}</a>
          <a href="/terms/" onClick={(event) => navigate(event, "/terms/")}>{chrome.footer[5]}</a>
          <a href="/privacy-policy/#advertising-choices" onClick={showPrivacyChoices}>{chrome.footer[6]}</a>
        </nav>
        <p className="site-footer-meta">{chrome.updated} {siteLastUpdated}</p>
      </footer>
    </>
  );
}

const initialTarget = navigationTarget(window.location.href);
if (initialTarget.href !== window.location.pathname + window.location.search + window.location.hash) {
  window.history.replaceState({}, "", initialTarget.href);
}
loadRouteTopic(initialTarget.path)
  .then(() => createRoot(document.getElementById("root")).render(<App />))
  .catch(error => console.error("Interactive guide could not load; the published HTML remains available.", error));
