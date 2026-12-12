import { contentModifiedForRoute } from "../../data/content/page-revisions.js";
import { localeAlternatesForRoute } from "../../data/locales/alternates.js";
import { canonicalUrl, isIndexableAniimo, isNoindexRoute, resolveRoute, pageFaqsForRoute, structuredDataForRoute } from "../lib/routes.js";
import { localeForPath } from "../../data/locales/index.js";
import { gameInfo } from "../../data/content.js";

export function applySeo(path) {
  const routeInfo = resolveRoute(path);
  const locale = localeForPath(path);
  const searchParams = new URLSearchParams(window.location.search);
  const isToolShareUrl = searchParams.has("ids") && ["/compare/aniimo/", "/team-builder/"].includes(routeInfo.path);
  document.documentElement.lang = locale;

  document.title = routeInfo.title;
  setMeta("meta[name='robots']", "content", routeInfo.type === "not-found" || (routeInfo.detail && !isIndexableAniimo(routeInfo.detail)) || isToolShareUrl || isNoindexRoute(routeInfo.path) ? "noindex,follow" : "index,follow");
  setMeta("meta[name='description']", "content", routeInfo.description);
  setMeta("link[rel='canonical']", "href", routeInfo.type === "not-found" ? canonicalUrl(path) : canonicalUrl(routeInfo.path));
  setMeta("meta[property='og:title']", "content", routeInfo.title);
  setMeta("meta[property='og:url']", "content", canonicalUrl(routeInfo.path));
  setMeta("meta[property='og:description']", "content", routeInfo.description);
  setMeta("meta[property='og:image']", "content", gameInfo.ogImage?.startsWith("http") ? gameInfo.ogImage : `https://aniimo.games${gameInfo.ogImage}`);
  const modified = contentModifiedForRoute(routeInfo);
  document.querySelectorAll("meta[name='dateModified']").forEach(node => node.remove());
  if (modified) {
    const node = document.createElement("meta");
    node.name = "dateModified";
    node.content = modified;
    document.head.appendChild(node);
  }
  syncHreflang(routeInfo.path, locale);
  // Refresh the one prerendered graph; do not append duplicate schema scripts.
  const schema = document.getElementById("route-jsonld");
  if (schema) schema.textContent = JSON.stringify(structuredDataForRoute(routeInfo, pageFaqsForRoute(routeInfo)));
}

function syncHreflang(path, locale) {
  document.querySelectorAll("link[data-locale-alternate]").forEach((node) => node.remove());
  document.querySelectorAll("link[rel='alternate'][hreflang]").forEach((node) => node.remove());
  const links = localeAlternatesForRoute(resolveRoute(path), locale);
  links.forEach(({ lang, href }) => {
    const node = document.createElement("link");
    node.rel = "alternate";
    node.hreflang = lang;
    node.href = canonicalUrl(href);
    node.dataset.localeAlternate = "true";
    document.head.appendChild(node);
  });
}

function setMeta(selector, attribute, value) {
  const node = document.querySelector(selector);
  if (node) node.setAttribute(attribute, value);
}
