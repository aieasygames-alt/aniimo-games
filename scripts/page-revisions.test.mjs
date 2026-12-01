import test from 'node:test';
import assert from 'node:assert/strict';
import { contentModifiedForRoute, validRevisionDate } from '../data/content/page-revisions.js';
import { resolveRoute, prerenderRoutes, pageFaqsForRoute, structuredDataForRoute } from '../src/lib/routes.js';

test('content revision dates stay independent from source checks and unknown history', () => {
  const topic = { updated: '2026-11-28', checked: '2026-11-30' };
  assert.equal(contentModifiedForRoute({ path: '/example/', beginnerTopic: topic }), '2026-11-28');
  topic.checked = '2026-12-01';
  assert.equal(contentModifiedForRoute({ path: '/example/', beginnerTopic: topic }), '2026-11-28');
  assert.equal(contentModifiedForRoute({ path: '/example/', beginnerTopic: { checked: '2026-11-30' } }), undefined);
  assert.equal(contentModifiedForRoute({ path: '/example/' }), undefined);
  assert.equal(contentModifiedForRoute({ path: '/', redirectTo: '/other/' }), undefined);
  assert.equal(validRevisionDate('2026-02-30'), false);
  assert.equal(validRevisionDate('2026-11-30'), true);
});

test('audited routes keep their own substantive content revision', () => {
  assert.equal(contentModifiedForRoute(resolveRoute('/aniimo/glameep/')), '2026-12-01');
  assert.equal(contentModifiedForRoute(resolveRoute('/aniimo/emberpup/')), '2026-11-29');
  assert.equal(contentModifiedForRoute(resolveRoute('/aniimo/somniwing/')), '2026-12-01');
  assert.equal(contentModifiedForRoute(resolveRoute('/guides/prismana-snapshots/')), '2026-11-30');
  for (const path of prerenderRoutes()) {
    const route = resolveRoute(path);
    const expected = contentModifiedForRoute(route);
    if (expected) assert.ok(validRevisionDate(expected), path);
    for (const entity of structuredDataForRoute(route, pageFaqsForRoute(route))) {
      if (Object.hasOwn(entity, 'dateModified')) assert.equal(entity.dateModified, expected, path);
    }
  }
});
