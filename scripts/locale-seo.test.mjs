import test from 'node:test';
import assert from 'node:assert/strict';
import { localizedTopics } from '../data/content.js';
import { localeForPath, messagesForPath } from '../data/locales/index.js';
import { localeAlternatesForRoute } from '../data/locales/alternates.js';
import { resolveRoute, localizedTopicPath, prerenderRoutes } from '../src/lib/routes.js';

test('every localized article declares its actual language while untranslated UI falls back to English', () => {
  for (const topic of localizedTopics) {
    const path = localizedTopicPath(topic);
    assert.equal(localeForPath(path), topic.locale === 'pt' ? 'pt-BR' : topic.locale, path);
    assert.ok(messagesForPath(path).nav.database, path);
  }
});

test('language peers are real reciprocal routes without duplicate language entries', () => {
  for (const path of prerenderRoutes()) {
    const route = resolveRoute(path);
    if (route.redirectTo || route.type === 'not-found') continue;
    const links = localeAlternatesForRoute(route, localeForPath(path));
    assert.equal(new Set(links.map(link => link.lang)).size, links.length, path);
    assert.ok(links.some(link => link.href === route.path && link.lang === localeForPath(route.path)), path);
    for (const link of links.filter(link => link.lang !== 'x-default')) {
      const peer = resolveRoute(link.href);
      assert.notEqual(peer.type, 'not-found', link.href);
      assert.equal(localeForPath(link.href), link.lang, link.href);
      assert.deepEqual(localeAlternatesForRoute(peer, link.lang), links, `${path} -> ${link.href}`);
    }
  }
});

test('unmatched localized campaigns do not fabricate an English homepage translation', () => {
  const path = '/pt-br/aniimo-pre-registro/';
  assert.deepEqual(localeAlternatesForRoute(resolveRoute(path), 'pt-BR'), [{ lang: 'pt-BR', href: path }]);
});

test('every advertised translation is a published document, not a redirect-only or unbuilt creature route', () => {
 const published=new Set(prerenderRoutes());
 for(const path of prerenderRoutes()){
  const route=resolveRoute(path);if(route.redirectTo||route.type==='not-found')continue;
  for(const link of localeAlternatesForRoute(route,localeForPath(path))){
   assert.ok(published.has(link.href),`${path} advertises unpublished ${link.href}`);
  }
 }
});
