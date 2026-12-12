import { readFileSync } from "node:fs";
import { siteUrl } from "../src/lib/routes.js";

const key = "1d4f7299d7d34b68ac75b38ffb9498f8";
const keyLocation = `${siteUrl}/${key}.txt`;
const endpoint = "https://www.bing.com/indexnow";
const sitemapFiles = ["public/sitemap.xml", "public/sitemap-supplemental.xml"];
const eligibleUrls = new Set(sitemapFiles.flatMap((file) => {
  const sitemap = readFileSync(file, "utf8");
  return [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
}));
const urlsFileIndex = process.argv.indexOf("--urls-file");
if (urlsFileIndex < 0 || !process.argv[urlsFileIndex + 1]) {
  console.error("Usage: npm run submit:indexnow -- --urls-file <changed-url-list.txt> [--dry-run]. Submit only deployed, materially changed URLs; the list must use canonical URLs from the published sitemaps.");
  process.exit(1);
}
const urls = [...new Set(readFileSync(process.argv[urlsFileIndex + 1], "utf8").split(/\r?\n/).map((line) => line.trim()).filter((line) => line && !line.startsWith("#")))];
const invalidUrls = urls.filter((url) => !eligibleUrls.has(url));
if (invalidUrls.length) {
  console.error(`IndexNow submit refused: URLs must be canonical and indexable in the published sitemaps:\n${invalidUrls.join("\n")}`);
  process.exit(1);
}
const issues = [];

if (!urls.length) {
  console.error("IndexNow submit failed: changed URL list is empty.");
  process.exit(1);
}

if (process.argv.includes("--dry-run")) {
  console.log(`IndexNow dry run: ${urls.length} changed URLs validated; no requests sent.\n${urls.join("\n")}`);
  process.exit(0);
}

for (const url of urls) {
  const submitUrl = new URL(endpoint);
  submitUrl.search = new URLSearchParams({ url, key, keyLocation }).toString();
  const response = await fetch(submitUrl, {
    signal: AbortSignal.timeout(15000),
  }).catch((error) => {
    issues.push(`Request failed for ${url}: ${error.message}`);
    return null;
  });

  if (!response) continue;
  if (![200, 202].includes(response.status)) {
    const text = await response.text().catch(() => "");
    issues.push(`${url} returned ${response.status}: ${text.slice(0, 240)}`);
  } else {
    console.log(`Submitted ${url} (${response.status}).`);
  }
}

if (issues.length) {
  console.error(`IndexNow submit finished with ${issues.length} issue(s):`);
  issues.forEach((issue) => console.error(`- ${issue}`));
  process.exit(1);
}

console.log(`IndexNow submit finished: ${urls.length} changed URLs submitted. An accepted request does not guarantee indexing.`);
