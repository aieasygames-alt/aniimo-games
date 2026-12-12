import test from 'node:test';
import assert from 'node:assert/strict';
import { rolloverDeadlines, decemberReviews, rolloverSource, fixesSource } from '../data/content/december-rollover.js';
import * as content from '../data/content/content-clusters.js';
import { resolveRoute } from '../src/lib/routes.js';
const topics = Object.values(content).filter(Array.isArray).flat();
const topic = slug => topics.find(t => t.slug === slug);
const body = slug => JSON.stringify(topic(slug));

test('regional season clocks agree and Egg Heist settlement precedes each by 30 minutes', () => {
  const clocks = [
    ['2026-12-09T22:30:00+00:00', '2026-12-09T23:00:00+00:00', 'December 9, 2026 · 22:30', 'December 9, 2026 · 23:00'],
    ['2026-12-09T18:30:00-04:00', '2026-12-09T19:00:00-04:00', 'December 9, 2026 · 18:30', 'December 9, 2026 · 19:00'],
    ['2026-12-10T06:30:00+08:00', '2026-12-10T07:00:00+08:00', 'December 10, 2026 · 06:30', 'December 10, 2026 · 07:00'],
  ];
  clocks.forEach(([mode, season, modeText, seasonText], i) => {
    assert.equal(Date.parse(season) - Date.parse(mode), 30 * 60 * 1000);
    assert.equal(Date.parse(season), Date.parse(clocks[0][1]));
    assert.deepEqual(rolloverDeadlines.rows[i].slice(1), [modeText, seasonText]);
  });
  assert.match(rolloverDeadlines.note, /after update maintenance/);
});

test('final composed topics preserve actionable settlement distinctions and source links', () => {
  assert.equal(Object.keys(decemberReviews).length, 10);
  for (const slug of Object.keys(decemberReviews)) {
    assert.equal(topic(slug)?.updated, ['aniimo-holo-battle','return-to-idyll','aniimo-multiplayer'].includes(slug) ? decemberReviews[slug].revision || '2026-12-03' : '2026-12-12', slug);
    assert.ok(topic(slug).links.some(([, href]) => [rolloverSource, fixesSource].includes(href)), slug);
    for (const [,href] of topic(slug).links.filter(([,h])=>h.startsWith('/'))) {
      assert.notEqual(resolveRoute(href).type, 'not-found', `${slug}: ${href}`);
    }
  }
  const holo = topic('aniimo-holo-battle').decision.rows;
  assert.match(holo[0][1], /unavailable.*claim manually/i);
  assert.match(holo[1][1], /Mailed/);
  const rewards = topic('egg-heist-rewards').decision.rows;
  assert.match(rewards[0][2], /Do not contain new Season 2/);
  assert.match(rewards[1][1], /S1 \+ S2/);
  assert.match(rewards[1][2], /excluded/);
  assert.match(body('egg-heist-rules'), /Rising Egg Scout III/);
  assert.match(body('aniimo-multiplayer'), /does not announce closure of Spar/);
  assert.match(body('aniimo-known-issues'), /December 10 official notice/);
  assert.match(body('aniimo-homeland-guide'), /set but unpublished rate/);
  assert.match(body('aniimo-prismatic-energy'), /already spawned uncaught/);
  assert.doesNotMatch(body('aniimo-season-2'), /does not establish exact entry gates, resets, carry-over/);
});

test('published season windows close exactly, without inventing present availability', async () => {
  const { liveUpdate, eventStatus } = await import('../data/content/freshness.js');
  for (const [name, cutoff] of [['Egg Heist PvP Test', '2026-12-09T22:30:00Z'], ['Holo-Battle Interlink', '2026-12-09T23:00:00Z'], ['Magical Wonder Night season settlement', '2026-12-09T23:00:00Z']]) {
    const event = liveUpdate.events.find(e => e.name === name);
    assert.equal(eventStatus(event, new Date(Date.parse(cutoff) - 1)), 'Check in client');
    assert.equal(eventStatus(event, new Date(cutoff)), 'Ended');
  }
});
