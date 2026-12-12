import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { resolveRoute } from '../src/lib/routes.js';

test('galleries expose existing images, descriptive captions and matching valid guide destinations', () => {
  for (const [path, count] of [['/media/aniimo-screenshots/',3],['/media/aniimo-region-art/',6]]) {
    const topic = resolveRoute(path).mediaDetailTopic;
    assert.equal(topic.gallery.length, count);
    assert.equal(new Set(topic.gallery.map(item => item.image)).size, count);
    for (const item of topic.gallery) {
      assert.ok(fs.statSync(new URL('../public'+item.image, import.meta.url)).size > 0, item.image);
      assert.ok(item.alt.length > 30 && item.caption.length > 60);
      assert.notEqual(resolveRoute(item.href).type, 'not-found', item.href);
      if (path.includes('region-art')) assert.ok(item.image.includes(item.href.split('/')[2]), item.href);
    }
  }
});

test('reservation separates campaign cutoff from distribution and mail expiry', () => {
  const topic = resolveRoute('/troubleshooting/aniimo-pre-registration-not-working/').troubleshootingTopic;
  const text = JSON.stringify(topic);
  assert.match(text, /14:00/);
  assert.match(text, /19:00/);
  assert.match(text, /January 21, 2027/);
  assert.match(text, /7 days/);
  assert.match(text, /chosen character/);
});
