import { readFileSync, statSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
import * as content from '../data/content/content-clusters.js';

const manifest = JSON.parse(readFileSync('dist/.vite/manifest.json', 'utf8'));
const eager = new Set();
function visit(key) {
  if (eager.has(key)) return;
  assert.ok(manifest[key], `Missing manifest entry ${key}`);
  eager.add(key);
  for (const imported of manifest[key].imports || []) visit(imported);
}
visit('index.html');
const bodyEntries = Object.entries(manifest).filter(([key]) => key.startsWith('virtual:topic-body/'));
const expectedCount = Object.values(content).filter(Array.isArray).flat().filter(topic => topic.slug && ['intro','decision','points','faq','links','comparison','gallery'].some(field => field in topic)).length;
assert.equal(bodyEntries.length, expectedCount, 'A deferred topic body is missing or shares another topic identity');
for (const [key, entry] of bodyEntries) {
  assert.ok(!eager.has(key), `${key} is eagerly loaded`);
  const [collection, identity] = key.slice('virtual:topic-body/'.length).split('/');
  const topic = content[collection].find(topic => `${topic.locale || 'en'}--${topic.slug}` === identity);
  assert.ok(topic, `Unknown topic body ${key}`);
  const expected = Object.fromEntries(Object.entries(topic).filter(([field]) => ['intro', 'decision', 'points', 'faq', 'links', 'comparison', 'gallery'].includes(field)));
  const actual = await import(pathToFileURL(resolve('dist', entry.file)).href);
  assert.deepEqual(actual.default, expected, `Deferred body differs from audited source: ${key}`);
}
const { detailPlayerGuides } = await import('../data/content/detail-player-guides.js');
const { creatureBodyFields } = await import('./build/creature-content-plugin.mjs');
const creatureEntries = Object.entries(manifest).filter(([key]) => key.startsWith('virtual:creature-body/'));
assert.equal(creatureEntries.length, Object.keys(detailPlayerGuides).length);
for (const [key, entry] of creatureEntries) {
  assert.ok(!eager.has(key), `${key} must be deferred`);
  const guide = detailPlayerGuides[key.slice('virtual:creature-body/'.length)];
  const actual = await import(pathToFileURL(resolve('dist', entry.file)).href);
  assert.deepEqual(actual.default, Object.fromEntries(Object.entries(guide).filter(([field]) => creatureBodyFields.includes(field))));
}
const assets = [...eager].map(key => {
  const file = 'dist/' + manifest[key].file;
  return { file: manifest[key].file, bytes: statSync(file).size, gzip: gzipSync(readFileSync(file)).length };
});
console.log(JSON.stringify({ deferredCreatures: creatureEntries.length, deferredTopics: bodyEntries.length, eagerAssets: assets, eagerBytes: assets.reduce((n,x) => n+x.bytes,0), eagerGzip: assets.reduce((n,x) => n+x.gzip,0) }, null, 2));
