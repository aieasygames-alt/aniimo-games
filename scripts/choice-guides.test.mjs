import test from 'node:test';
import assert from 'node:assert/strict';
import { aniimo, choiceTopics, officialPitchTopics } from '../data/content.js';
import { decisionGuideTopics, choiceCandidates, selectedAniimo, compareSelectionPath, comparisonFields } from '../data/content/choice-guides.js';
import { navigationTarget, resolveRoute, pageFaqsForRoute, prerenderRoutes, choiceTopicPath } from '../src/lib/routes.js';
import { detailPlayerGuides } from '../data/content/player-guides.js';
import { systemGuideReviews } from '../data/content/system-guides.js';

test('choice filters include dual-element Fire and never leak unrelated or unresolved candidates', () => {
 const filters = {
  'best-fire-aniimo': item => item.elements.includes('Fire'),
  'best-support-aniimo': item => item.role === 'Support',
  'best-dps-aniimo': item => item.role === 'DPS',
  'best-healer-aniimo': item => item.role === 'Heal',
 };
 for (const [slug, predicate] of Object.entries(filters)) {
  const picks = choiceCandidates({slug}, aniimo);
  assert.deepEqual(picks.map(x=>x.id), aniimo.filter(x=>x.status==='Confirmed' && x.review && predicate(x)).map(x=>x.id));
  assert.ok(picks.every(x=>x.review && x.status === 'Confirmed'));
 }
 assert.ok(choiceCandidates({slug:'best-fire-aniimo'},aniimo).some(x=>x.id==='inferlupa'));
 assert.ok(!choiceCandidates({slug:'best-healer-aniimo'},aniimo).some(x=>x.id==='coraliz'));
 const synthetic = [{id:'dual',status:'Confirmed',review:{},elements:['Dark','Fire'],role:'BREAK'}];
 assert.equal(choiceCandidates({slug:'best-fire-aniimo'},synthetic)[0].id,'dual');
});

test('choice and decision guides have matching route FAQs and discoverable source links', () => {
 const routes = new Set(prerenderRoutes());
 for (const topic of [...choiceTopics,...decisionGuideTopics]) {
  const path = choiceTopics.includes(topic) ? choiceTopicPath(topic) : `/guides/${topic.slug}/`;
  const route = resolveRoute(path);
  assert.equal(route.title, topic.title);
  assert.ok(routes.has(path),path);
  assert.deepEqual(pageFaqsForRoute(route),topic.faq,path);
  for (const [,href]of topic.links.filter(x=>x[1].startsWith('/'))) assert.notEqual(resolveRoute(href).type,'not-found',href);
  assert.doesNotMatch(JSON.stringify(topic),/pre-launch|after launch|evolution line/i);
 }
 for(const topic of decisionGuideTopics) assert.ok(officialPitchTopics.some(x=>x.slug===topic.slug));
});

test('shared tool selections deduplicate, reject unknown identities and preserve chosen order across compare links', () => {
 const search='?ids=bubbeep,bubbeep,witchin,invalid,coraliz,geoclaw,somniwing,emberpup';
 const team=selectedAniimo(search,aniimo,6);
 assert.deepEqual(team.map(x=>x.id),['bubbeep','coraliz','geoclaw','somniwing','emberpup']);
 const link=compareSelectionPath(team);
 assert.deepEqual(selectedAniimo(link.split('?')[1],aniimo,4).map(x=>x.id),team.slice(0,4).map(x=>x.id));
 assert.equal(compareSelectionPath([]),'/compare/aniimo/');
 assert.ok(!comparisonFields.some(([label])=>label==='Stage'));
 assert.match(comparisonFields.find(([label])=>label==='Displayed skills')[1](team[0]),/Grass-type/);
});

test('healing and control advice keeps recipient, resource and stack restrictions', () => {
 const recovery=JSON.stringify(decisionGuideTopics[0]),control=JSON.stringify(decisionGuideTopics[1]);
 assert.match(recovery,/Grass-type Aniimo to 24%/);
 assert.match(recovery,/caster’s max HP/);
 assert.match(recovery,/not an instant 24-EP grant/);
 assert.match(control,/at least six/);
 assert.match(control,/Damage removes sleep/);
 assert.match(control,/Grass-type Aniimo are immune/);
 for (const copy of [detailPlayerGuides.bubbeep,systemGuideReviews['aniimo-roles'] || Object.values(systemGuideReviews).find(x=>x.title.includes('Role'))]) {
  assert.ok(copy);
  assert.match(JSON.stringify(copy),/24%[^.]*Grass-type|Grass-type[^.]*24%/);
 }
});


test('client navigation keeps tool query parameters out of route lookup', () => {
 const link=compareSelectionPath(selectedAniimo('?ids=bubbeep,coraliz,geoclaw,somniwing',aniimo,6));
 const target=navigationTarget(link);
 assert.equal(target.path,'/compare/aniimo/');
 assert.equal(target.href,link);
 assert.equal(resolveRoute(target.path).type,'aniimo-compare');
 assert.deepEqual(selectedAniimo(new URL(target.href,'https://aniimo.games').search,aniimo,4).map(x=>x.id),['bubbeep','coraliz','geoclaw','somniwing']);
 assert.deepEqual(navigationTarget('/team-builder?ids=bubbeep#selection'),{path:'/team-builder/',href:'/team-builder/?ids=bubbeep#selection'});
});
