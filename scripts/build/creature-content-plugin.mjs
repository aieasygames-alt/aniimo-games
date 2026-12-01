import { detailPlayerGuides } from '../../data/content/detail-player-guides.js';
const prefix = 'virtual:creature-body/';
export const creatureBodyFields = ['decision', 'points', 'faq', 'routeChecklist', 'relatedGuides', 'sources'];
export function creatureContentPlugin() {
  const bodies = new Map();
  return {
    name: 'route-creature-content', enforce: 'pre',
    resolveId(id) { if (id.startsWith(prefix)) return '\0' + id; },
    load(id) {
      if (id.startsWith('\0' + prefix)) return bodies.get(id.slice(1));
      if (!id.replaceAll('\\', '/').endsWith('/data/content/detail-player-guides.js')) return;
      bodies.clear();
      const catalog = {}, loaders = [];
      for (const [slug, guide] of Object.entries(detailPlayerGuides)) {
        const body = Object.fromEntries(Object.entries(guide).filter(([key]) => creatureBodyFields.includes(key)));
        catalog[slug] = Object.fromEntries(Object.entries(guide).filter(([key]) => !creatureBodyFields.includes(key)));
        const key = prefix + slug;
        bodies.set(key, `export default ${JSON.stringify(body)};`);
        loaders.push(`Object.defineProperty(detailPlayerGuides[${JSON.stringify(slug)}], 'loadBody', { value: () => import(${JSON.stringify(key)}).then(({ default: body }) => Object.assign(detailPlayerGuides[${JSON.stringify(slug)}], body)) });`);
      }
      return `export const detailPlayerGuides = ${JSON.stringify(catalog)};\n${loaders.join('\n')}`;
    },
  };
}
