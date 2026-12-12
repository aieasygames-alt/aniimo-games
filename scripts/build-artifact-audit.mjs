import { localeForPath } from "../data/locales/index.js";
import { localeAlternatesForRoute } from "../data/locales/alternates.js";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { canonicalUrl, isIndexableAniimo, isNoindexRoute, prerenderRoutes, resolveRoute } from "../src/lib/routes.js";

export function validateBuildArtifacts({ html, route, expectedRobots }) {
  const issues = [];
  if (!html.includes(`<meta name="robots" content="${expectedRobots}"`)) issues.push(`Missing robots meta for ${route}`);
  if (!html.includes("<link rel=\"canonical\"")) issues.push(`Missing canonical link for ${route}`);
  return issues;
}

if (process.argv[1]?.endsWith("build-artifact-audit.mjs")) {
  const issues = [];
  const routes = prerenderRoutes();

  for (const route of routes) {
    const file = route === "/" ? "dist/index.html" : join("dist", route, "index.html");
    if (!existsSync(file)) {
      issues.push(`Missing prerendered HTML: ${route}`);
      continue;
    }

    const html = readFileSync(file, "utf8");
    const routeInfo = resolveRoute(route);
    const expectedRobots = routeInfo.type === "not-found" || isNoindexRoute(routeInfo.path) ? "noindex,follow" : "index,follow";
    validateBuildArtifacts({ html, route, expectedRobots }).forEach((issue) => issues.push(issue));
    if (!routeInfo.redirectTo && !(routeInfo.detail && !isIndexableAniimo(routeInfo.detail))) {
      const locale = localeForPath(routeInfo.path);
      if (!html.includes(`<html lang="${locale}">`)) issues.push(`HTML language mismatch: ${route}`);
      const actual = [...html.matchAll(/<link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"/g)].map(([,lang,href]) => ({lang,href}));
      const expected = localeAlternatesForRoute(routeInfo, locale).map(({lang,href}) => ({lang,href:canonicalUrl(href)}));
      if (JSON.stringify(actual) !== JSON.stringify(expected)) issues.push(`Language alternates mismatch: ${route}`);
    }

  }

  if (!existsSync("dist/assets")) issues.push("Missing dist/assets directory");
  if (!existsSync("dist/sitemap.xml")) issues.push("Missing dist/sitemap.xml");
  if (!existsSync("dist/robots.txt")) issues.push("Missing dist/robots.txt");

  if (issues.length) {
    console.error(`Build artifact audit failed with ${issues.length} issue(s):`);
    issues.forEach((issue) => console.error(`- ${issue}`));
    process.exit(1);
  }

  console.log(`Build artifact audit passed: ${routes.length} HTML routes verified.`);
}
