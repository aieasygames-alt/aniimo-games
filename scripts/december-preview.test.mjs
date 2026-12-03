import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveRoute, structuredDataForRoute, pageFaqsForRoute } from '../src/lib/routes.js';
import { contentModifiedForRoute } from '../data/content/page-revisions.js';
import * as content from '../data/content/content-clusters.js';
const topics = Object.values(content).filter(Array.isArray).flat();
const get = slug => topics.find(t => t.slug === slug);
const prose = t => JSON.stringify(t.points);

test('December preview separates acquisition windows, old-box pools and future availability', () => {
  const season = get('aniimo-season-2');
  assert.match(prose(season), /Frostwingel.*December 10–January 20.*Companion Handbook/);
  assert.match(prose(season), /Conchkid.*December 18–January 20.*Starfrost Wishes/);
  assert.match(prose(season), /Tempestra.*December 18–March 3/);
  assert.match(prose(season), /future windows.*not currently playable/);
  assert.ok(!season.points.some(([h]) => ['Winter and Homeland previews','Four areas and three story chapters'].includes(h)));
  const reward = get('egg-heist-rewards');
  assert.match(reward.decision.rows[0][2], /Do not contain new Season 2/);
  assert.match(prose(reward), /seven new collectibles.*December 10–March 3/);
  assert.match(prose(get('aniimo-egg-heist-guide')), /does not reverse.*PvP test closure/);
  assert.match(prose(get('aniimo-prismatic-energy')), /January 11–20.*no precise hours, timezone or exact odds/);
});

test('selected form comparisons and continuation routes retain exact scope and prerequisites', () => {
  const detail = id => resolveRoute(`/aniimo/${id}/`).detail;
  for (const id of ['scorchhowl','nimbi','irisalis','sparkelf']) assert.equal(contentModifiedForRoute(resolveRoute(`/aniimo/${id}/`)), '2026-12-03');
  assert.match(prose(detail('scorchhowl').playerGuide), /HP 95, ATK 119.*Thunderstorm is Fire \/ Lightning/);
  assert.match(prose(detail('nimbi').playerGuide), /Rainfall.*only Nimbus Fields.*HP 80, ATK 84/);
  assert.match(prose(detail('nimbi').playerGuide), /no exact transformation procedure/);
  const spark = detail('sparkelf');
  assert.match(spark.acquisition, /existing Flame Cookie Formula owners/);
  assert.match(prose(spark.playerGuide), /does not announce a new post-event way to obtain the Formula/);
  assert.match(prose(spark.playerGuide), /RV dispatches.*does not publish a probability/);
  assert.match(prose(detail('irisalis').playerGuide), /Petals.*crafting.*unused.*uncaught Irisalis/);
  assert.match(detail('irisalis').source, /prismana-form/);
});

test('canonical mobile platform routes load their distinct guide and matching FAQ schema', async () => {
  const intros = new Set();
  for (const slug of ['mobile','ios','android']) {
    const r = resolveRoute(`/platforms/${slug}/`);
    assert.equal(r.type, 'static');
    assert.equal(r.platformGuide.slug, slug);
    await r.platformGuide.loadBody?.();
    intros.add(r.platformGuide.intro);
    const schema = structuredDataForRoute(r, pageFaqsForRoute(r));
    assert.match(JSON.stringify(schema), /Does PC Quick Repair fix the mobile app/);
    assert.equal(schema.find(x => x['@type'] === 'Article').dateModified, '2026-12-03');
    assert.match(prose(r.platformGuide), /same.server|server.*independent/);
    assert.match(prose(r.platformGuide), /Quick Repair/);
    assert.match(prose(r.platformGuide), /December 10/);
    assert.ok(r.platformGuide.links.some(([,url]) => url.endsWith('/100089')));
  }
  assert.equal(intros.size, 3);
});

test('four localized release entries publish preview and settlement sources together', () => {
  for (const path of ['/pt-br/aniimo-launch-tracker/','/es/aniimo-fecha-de-lanzamiento/','/fr/aniimo-date-de-sortie/','/de/wann-kommt-aniimo/']) {
    const r = resolveRoute(path);
    const t = Object.values(r).find(v => v?.slug);
    assert.match(prose(t), /Tempestra/);
    assert.match(prose(t), /Conchkid/);
    for (const id of ['100359','100372']) assert.ok(t.links.some(([,url]) => url.endsWith(`/${id}`)), `${path}: ${id}`);
  }
});
