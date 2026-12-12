import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { localizedTopics } from '../data/content.js';
import { iberianReviewRecords } from '../data/content/iberian-player-review.js';
import { resolveRoute, localizedTopicPath, pageFaqsForRoute, fullSitemapRoutes } from '../src/lib/routes.js';

test('Portuguese and Spanish player guides resolve to useful source-linked workflows and matching FAQs', () => {
  let count = 0;
  for (const topic of localizedTopics.filter(x => iberianReviewRecords[x.locale]?.[x.slug])) {
    count++;
    const path = localizedTopicPath(topic);
    assert.equal(resolveRoute(path).localizedTopic, topic);
    assert.ok(fullSitemapRoutes().includes(path));
    assert.equal(topic.points.length, ['aniimo-launch-tracker', 'aniimo-fecha-de-lanzamiento'].includes(topic.slug) ? 8 : 5);
    assert.equal(new Set(topic.points.map(([title]) => title)).size, topic.points.length);
    assert.deepEqual(pageFaqsForRoute(resolveRoute(path)), topic.faq);
    for (const [, href] of topic.relatedGuides) assert.notEqual(resolveRoute(href).type, 'not-found', `${path} -> ${href}`);
    for (const [label, href] of topic.links) {
      assert.ok(label && href.startsWith('https://'), path);
    }
    assert.doesNotMatch(JSON.stringify(topic), /buscas crescem|responde buscas|sera atualizado|serão atualizados|se sigue para|GSC|high-intent/i);
  }
  assert.equal(count, 14);
});

test('localized account and code advice retains platform-specific conditions and evidence boundaries', () => {
  const get = (locale, slug) => JSON.stringify(iberianReviewRecords[locale][slug]);
  for (const [locale, slug] of [['pt', 'aniimo-download'], ['es', 'aniimo-descargar']]) {
    const text = get(locale, slug);
    assert.match(text, /Email Link/);
    assert.match(text, /94/);
    assert.match(text, /PSN/);
  }
  assert.match(get('pt', 'aniimo-codigos'), /não prova que não existam/);
  assert.match(get('es', 'aniimo-codigos'), /no demuestra que no existan/);
  assert.match(get('pt', 'aniimo'), /cinco nomes antigos/);
  assert.match(get('pt', 'aniimo-controle'), /Não declaramos selo Verified/);
});

test('site branding distinguishes the independent guide from the official logo', () => {
  const main = readFileSync('src/main.jsx', 'utf8');
  assert.doesNotMatch(main, /images\/brand\/aniimo-logo/);
  assert.match(main, /fan-made, not official/);
  assert.match(main, /siteChromeForLocale/);
});
