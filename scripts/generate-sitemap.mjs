import { writeFileSync } from "node:fs";
import { contentModifiedForRoute } from "../data/content/page-revisions.js";
import { fullSitemapRoutes, sitemapRoutes, siteUrl, resolveRoute } from "../src/lib/routes.js";

const routes = sitemapRoutes();
const supplementalRoutes = fullSitemapRoutes().filter((route) => !routes.includes(route));

function sitemapXml(routeList) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routeList.map((route) => {
  const modified = contentModifiedForRoute(resolveRoute(route));
  return `  <url><loc>${siteUrl}${route}</loc>${modified ? `<lastmod>${modified}</lastmod>` : ""}</url>`;
}).join("\n")}
</urlset>
`;
}

writeFileSync("public/sitemap.xml", sitemapXml(routes));
writeFileSync("public/sitemap-supplemental.xml", sitemapXml(supplementalRoutes));
writeFileSync("public/robots.txt", `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
Sitemap: ${siteUrl}/sitemap-supplemental.xml
`);
