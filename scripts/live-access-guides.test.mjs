import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveRoute, pageFaqsForRoute} from '../src/lib/routes.js';
const paths = ['/how-to-catch-aniimo/','/aniipod-guide/','/aniimo-beginner-tips/',...['aniimo-beta','aniimo-beta-key','aniimo-steam-deck','aniimo-game-pass','aniimo-wiki-dex','aniimo-torrent','aniimo-gameplay'].map(s=>`/topics/${s}/`),...['aniimo-launch-countdown'].map(s=>`/launch/${s}/`),...['aniimo-store-page-not-visible','aniimo-region-availability'].map(s=>`/troubleshooting/${s}/`)];
const topic = path => Object.values(resolveRoute(path)).find(v=>v?.slug);
test('live access answers distinguish cloud plans, old clients and historical launch clocks',()=>{
 const gp=topic('/topics/aniimo-game-pass/');
 assert.match(gp.intro,/Essential, Premium and Ultimate/);
 assert.match(JSON.stringify(gp.points),/not evidence that a PC-only plan includes cloud access/);
 assert.match(JSON.stringify(gp.points),/not interpret this as unrestricted free streaming/);
 assert.match(topic('/topics/aniimo-beta/').intro,/previous test clients cannot be reused/);
 assert.match(topic('/topics/aniimo-beta-key/').intro,/do not need to buy/);
 const clock=topic('/launch/aniimo-launch-countdown/');
 assert.deepEqual(clock.decision.rows.slice(0,3).map(r=>r[1]),['September 16, 2026 · 10:00','September 16, 2026 · 02:00','September 15, 2026 · 22:00']);
 assert.match(clock.decision.rows[3][2],/Exact completion hour not announced/);
});
test('catching and device guidance preserves unverified data boundaries and real destinations',()=>{
 assert.match(topic('/topics/aniimo-steam-deck/').intro,/passed Steam Deck compatibility verification/);
 assert.match(JSON.stringify(topic('/how-to-catch-aniimo/').faq),/not verified a complete probability table/);
 assert.match(JSON.stringify(topic('/aniipod-guide/').faq),/does not guarantee Perfect Potential/);
 assert.doesNotMatch(JSON.stringify(topic('/troubleshooting/aniimo-region-availability/')),/GSC follow-up|build country pages/);
 for(const path of paths){
  const t=topic(path);assert.ok(t?.decision,path);
  assert.deepEqual(pageFaqsForRoute(resolveRoute(path)),t.faq,path);
  for(const [,href] of t.links) if(href.startsWith('/'))assert.notEqual(resolveRoute(href).type,'not-found',href);
 }
});
