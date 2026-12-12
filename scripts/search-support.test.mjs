import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveRoute, pageFaqsForRoute} from '../src/lib/routes.js';
import {liveSupportStatus} from '../data/content/verification.js';
const paths=['/topics/aniimo-reddit/','/topics/aniimo-discord/','/troubleshooting/aniimo-server-status/','/compare/aniimo-pvp/','/compare/aniimo-coop/'];
const topic = path => Object.values(resolveRoute(path)).find(v => v?.slug);
test('community and mode pages expose distinct destinations and current availability boundaries',()=>{
 const reddit=topic(paths[0]);
 assert.ok(reddit.quickLinks.some(([,h])=>h.includes('1ybchkl')));
 assert.ok(reddit.quickLinks.some(([,h])=>h.includes('1ybchk8')));
 assert.match(JSON.stringify(reddit.points),/prohibits user-to-user transactions/);
 const discord=topic(paths[1]);
 assert.ok(discord.quickLinks.some(([,h])=>h==='https://discord.gg/aniimo'));
 assert.match(JSON.stringify(discord.decision),/channel layout and admission were not inspected/);
 assert.match(topic(paths[2]).intro,/not a published server maintenance duration/);
 assert.match(liveSupportStatus.summary,/does not receive live server telemetry/);
 assert.equal(liveSupportStatus.lastChecked,'2026-12-12');
 assert.match(topic(paths[3]).intro,/not a notice closing Spar/);
 assert.match(JSON.stringify(topic(paths[3]).points),/not a Season 2 opening schedule/);
 assert.match(JSON.stringify(topic(paths[4]).faq),/do not establish a universal fix/);
 for(const path of paths){
  const t=topic(path);assert.ok(t.decision,path);
  assert.deepEqual(pageFaqsForRoute(resolveRoute(path)),t.faq,path);
  for(const [,h] of t.links)if(h.startsWith('/'))assert.notEqual(resolveRoute(h).type,'not-found',h);
 }
});
