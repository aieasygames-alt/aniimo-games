import { decemberReviews } from '../data/content/december-rollover.js';
import assert from 'node:assert/strict';
import { rejectedCreatureImages } from '../data/content/image-identity-review.js';
import { readFileSync } from 'node:fs';
import { renderCorePage } from '../.prerender/render.mjs';
import { resolveRoute, fullSitemapRoutes } from '../src/lib/routes.js';
import { consolidatedRoutes } from '../src/lib/consolidated-routes.js';
import { localizedTopics } from '../data/content.js';
import { localizedTopicPath } from '../src/lib/routes.js';
const core = ['/evolution/','/codes/','/rewards/','/download/','/release-date/','/beginner-guide/','/updates/','/events/','/weekly-plan/','/launch-day/','/sources/','/site-index/','/compare/','/mechanics/','/launch/','/glossary/','/media/','/troubleshooting/','/source-archive/','/collection-tracker/','/about/','/editorial-policy/','/contact/','/privacy-policy/','/terms/', ...['steam','mobile','ps5','xbox','epic-games','ios','android'].map(x=>`/platforms/${x}/`)];
const text = html => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g,' ').trim();
for (const path of core) {
 const html = readFileSync(`dist${path}index.html`, 'utf8');
 const expected = text(renderCorePage(resolveRoute(path)));
 assert.ok(text(html).includes(expected), `Initial HTML missing actual React body: ${path}`);
 assert.equal((html.match(/<h1[\s>]/g)||[]).length, 1, `Heading count: ${path}`);
 assert.ok(!html.includes('How this guide is maintained'), `Generic fallback: ${path}`);
}
for (const path of fullSitemapRoutes()) {
 const html = readFileSync(path === '/' ? 'dist/index.html' : `dist${path}index.html`, 'utf8');
 for (const [,href] of html.matchAll(/href="([^"?#]*)/g)) assert.ok(!consolidatedRoutes[href], `Retired inlink on ${path}: ${href}`);
 assert.ok(!html.includes('Open full-size image'), `Asset distribution link on ${path}`);
}
for (const [old, target] of Object.entries(consolidatedRoutes)) {
 const html = readFileSync(`dist${old}index.html`, 'utf8');
 assert.ok(html.includes(`content="0;url=${target}"`), `Static redirect missing: ${old}`);
 assert.ok(html.includes(`rel="canonical" href="https://aniimo.games${target}"`), `Redirect canonical: ${old}`);
 assert.ok(!html.includes('adsbygoogle.js'), `Advertising loader on redirect: ${old}`);
}
assert.match(readFileSync('dist/privacy-policy/index.html','utf8'), /fallback does not change or revoke consent/);
assert.match(readFileSync('dist/contact/index.html','utf8'), /mailto:gachiawiki@gmail.com/);
const localized = localizedTopics.filter(topic => topic.relatedGuides?.length);
for (const topic of localized) {
 const path = localizedTopicPath(topic);
 const html = readFileSync(`dist${path}index.html`, 'utf8');
 assert.ok(text(html).includes(text(renderCorePage(resolveRoute(path)))), `Localized initial body: ${path}`);
 assert.equal((html.match(/<h1[\s>]/g)||[]).length, 1, `Localized heading count: ${path}`);
 for (const [question] of topic.faq) assert.ok(text(html).includes(question), `Localized FAQ: ${path}`);
}
console.log(`Localized publication audit passed: ${localized.length} complete player guides and matching FAQs.`);
console.log(`Publication audit passed: ${core.length} shared React bodies, single headings, canonical inlinks and privacy fallback.`);

// Verify the delivered player aids exist before client scripts execute.
const rankingPages = ["/aniimo/bubbeep/", "/aniimo/glameep/", "/aniimo/leafy/", "/aniimo/eklue/", "/aniimo/piopiota/", "/aniimo/coraliz/", "/aniimo/geoclaw/", "/aniimo/somniwing/", "/troubleshooting/aniimo-known-issues/", "/topics/aniimo-cross-save/", "/topics/aniimo-system-requirements/", "/topics/aniimo-controller-support/", "/guides/aniimo-season-2/", "/guides/aniimo-egg-heist-guide/", "/mechanics/egg-heist-rules/", "/mechanics/egg-heist-rewards/", "/topics/aniimo-shiny/", "/regions/nimbus-fields/", "/map/", "/beginner-guide/"];
for (const path of rankingPages) {
 const html = readFileSync(`dist${path}index.html`, "utf8");
 const route = resolveRoute(path);
 assert.ok(text(html).includes(text(renderCorePage(route))), `Player aid missing from initial HTML: ${path}`);
 const decision = route.detail?.playerGuide?.decision || Object.values(route).find(value => value?.decision)?.decision;
 if (decision) {
  assert.ok(html.includes("<table>"), `Decision table absent: ${path}`);
  assert.ok(text(html).includes(decision.title), `Decision answer absent: ${path}`);
 }
 assert.equal((html.match(/<h1[\s>]/g)||[]).length, 1, `Player-aid heading count: ${path}`);
}
console.log(`Player-aid publication audit passed: ${rankingPages.length} complete initial bodies.`);

// Additional task pages must publish the real answer, not the old summary body.
const expandedPaths = [
 ...['mistwoods','echoback-landing','sea-of-flowers','blitzwood','forest-of-falling-stars'].map(id=>`/regions/${id}/`),
 ...['heal','regen','support'].map(role=>`/roles/${role}/`),
 ...['whisperwake-isles-unlock','return-to-idyll','aniimo-affinity','aniimo-homeland-guide','aniimo-holo-battle','aniimo-pathfinder-challenge','aniimo-prismatic-energy'].map(slug=>`/guides/${slug}/`),
 ...['aniimo-aniilog','aniimo-carried-items','aniimo-locations'].map(slug=>`/topics/${slug}/`),
 '/aniimo-best-settings/', '/troubleshooting/aniimo-download-not-available/',
];
for (const path of expandedPaths) {
 const html = readFileSync(`dist${path}index.html`, 'utf8');
 const route = resolveRoute(path);
 assert.ok(text(html).includes(text(renderCorePage(route))), `Expanded initial body missing: ${path}`);
 assert.equal((html.match(/<h1[\s>]/g)||[]).length, 1, `Expanded heading count: ${path}`);
 assert.ok(html.includes(`rel="canonical" href="https://aniimo.games${path}"`), `Expanded canonical: ${path}`);
 if (route.regionDetail?.taskGuide) {
  for (const [id] of route.regionDetail.taskGuide.targets) assert.ok(html.includes(`href="/aniimo/${id}/"`), `Target missing: ${path}/${id}`);
 }
}
assert.match(readFileSync('dist/topics/aniimo-locations/index.html','utf8'), /Browse every source-listed habitat/);
console.log(`Expanded task publication audit passed: ${expandedPaths.length} complete initial bodies.`);

// December 2: discovery aids must be present without client JavaScript.
const discoveryPaths = [
 ...['hummin','tuckin','fentuft','tromber','chirpi','emberpup'].map(id=>`/aniimo/${id}/`),
 '/topics/aniimo-characters/', '/mechanics/twine-abilities/', '/aniimo-roles/', '/aniimo-beginner-mistakes/',
];
for (const path of discoveryPaths) {
 const html = readFileSync(`dist${path}index.html`, 'utf8');
 const route=resolveRoute(path);
 const body=route.detail?.playerGuide || Object.values(route).find(v=>v?.decision);
 assert.ok(text(html).includes(text(renderCorePage(route))), `Discovery SSR body missing: ${path}`);
 assert.ok(text(html).includes(body.decision.title), `Discovery answer missing: ${path}`);
 assert.equal((html.match(/<h1[\s>]/g)||[]).length,1, `Discovery H1: ${path}`);
 assert.ok(html.includes(`rel="canonical" href="https://aniimo.games${path}"`),`Discovery canonical: ${path}`);
}
console.log(`Discovery publication audit passed: ${discoveryPaths.length} complete initial bodies.`);

const combatChoices = ['scorchhowl','inferlupa','stellarys','cornet','iris','irisal'];
for (const id of combatChoices) {
 const path = `/aniimo/${id}/`;
 const html = readFileSync(`dist${path}index.html`, 'utf8');
 assert.ok(text(html).includes(text(renderCorePage(resolveRoute(path)))), `Combat body missing: ${path}`);
 assert.ok(html.includes('<table>'), `Combat choice table missing: ${path}`);
 assert.equal((html.match(/<h1[\s>]/g)||[]).length,1,path);
 assert.ok(html.includes(`rel="canonical" href="https://aniimo.games${path}"`),path);
}
console.log('Combat choice publication audit passed: six complete initial bodies.');

// A rejected portrait must not leak through cards, social metadata or structured data.
for (const id of Object.keys(rejectedCreatureImages)) {
 for (const path of fullSitemapRoutes()) {
   const html = readFileSync(path === '/' ? 'dist/index.html' : `dist${path}index.html`, 'utf8');
   assert.ok(!html.includes(`/images/aniimo/aniimo-${id}.webp`), `Rejected portrait on ${path}: ${id}`);
 }
 const html = readFileSync(`dist/aniimo/${id}/index.html`, 'utf8');
 assert.ok(html.includes(`${id[0].toUpperCase()+id.slice(1)}: illustration awaiting verification`), `Missing accessible fallback: ${id}`);
}

// Every published English creature detail must expose the actual page before JS.
let completeCreatureBodies = 0;
for (const path of fullSitemapRoutes()) {
 const route = resolveRoute(path);
 if (!path.startsWith('/aniimo/') || !route.detail) continue;
 const html = readFileSync(`dist${path}index.html`, 'utf8');
 assert.ok(text(html).includes(text(renderCorePage(route))), `Incomplete initial creature body: ${path}`);
 assert.equal((html.match(/<h1[\s>]/g)||[]).length, 1, `Creature heading count: ${path}`);
 completeCreatureBodies++;
}
console.log(`Complete initial creature bodies verified: ${completeCreatureBodies}.`);

// Every materially updated season guide must expose the complete answer before JS.
for (const slug of Object.keys(decemberReviews)) {
 const path = fullSitemapRoutes().find(path => path.endsWith('/' + slug + '/'));
 assert.ok(path, `Season guide not discoverable: ${slug}`);
 const html = readFileSync(`dist${path}index.html`, 'utf8');
 assert.ok(text(html).includes(text(renderCorePage(resolveRoute(path)))), `Season guide initial body: ${path}`);
 assert.equal((html.match(/<h1[\s>]/g)||[]).length, 1, `Season guide heading: ${path}`);
}
console.log('Season settlement publication audit passed: 10 complete initial guide bodies.');

// Search-intent updates must preserve complete destinations and answers before JS.
for (const path of ['/topics/aniimo-reddit/', '/topics/aniimo-discord/', '/troubleshooting/aniimo-server-status/', '/compare/aniimo-pvp/', '/compare/aniimo-coop/']) {
 const route = resolveRoute(path);
 const html = readFileSync(`dist${path}index.html`, 'utf8');
 assert.ok(text(html).includes(text(renderCorePage(route))), `Search support initial body: ${path}`);
 assert.equal((html.match(/<h1[\s>]/g)||[]).length, 1, path);
}
console.log('Search support publication audit passed: 5 complete initial guide bodies.');

// Entire discoverable site: indexable content must use the actual client body.
for (const path of fullSitemapRoutes()) {
 const html = readFileSync(path === '/' ? 'dist/index.html' : `dist${path}index.html`, 'utf8');
 const expected = text(renderCorePage(resolveRoute(path)));
 assert.ok(expected.length > 0 && text(html).includes(expected), `Full-site initial body mismatch: ${path}`);
 assert.equal((html.match(/<h1[\s>]/g)||[]).length, 1, `Full-site H1: ${path}`);
}
console.log(`Full-site publication audit passed: ${fullSitemapRoutes().length} complete initial bodies.`);
