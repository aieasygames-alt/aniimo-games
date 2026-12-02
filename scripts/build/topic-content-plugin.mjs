import * as content from '../../data/content/content-clusters.js';

// Node builds and audits keep the complete, synchronously resolved content.
// Only the browser module gets a compact catalog and separately loaded bodies.
const bodyFields = new Set(['intro', 'decision', 'points', 'faq', 'links', 'comparison', 'gallery']);
const prefix = 'virtual:topic-body/';

export function topicContentPlugin() {
  const bodies = new Map();
  return {
    name: 'route-topic-content',
    enforce: 'pre',
    resolveId(id) {
      if (id.startsWith(prefix)) return '\0' + id;
    },
    load(id) {
      if (id.startsWith('\0' + prefix)) return bodies.get(id.slice(1));
      if (!id.replaceAll('\\', '/').endsWith('/data/content/content-clusters.js')) return;
      bodies.clear();
      return Object.entries(content).map(([name, value]) => {
        if (!Array.isArray(value)) return `export const ${name} = ${JSON.stringify(value)};`;
        const loaders = [];
        const catalog = value.map((topic, index) => {
          if (!topic.slug) return topic;
          const body = Object.fromEntries(Object.entries(topic).filter(([key]) => bodyFields.has(key)));
          if (!Object.keys(body).length) return topic;
          const key = `${prefix}${name}/${topic.locale || "en"}--${topic.slug}`;
          bodies.set(key, `export default ${JSON.stringify(body)};`);
          loaders.push(`Object.defineProperty(${name}[${index}], 'loadBody', { value: () => import(${JSON.stringify(key)}).then(({ default: body }) => Object.assign(${name}[${index}], body)) });`);
          return Object.fromEntries(Object.entries(topic).filter(([key]) => !bodyFields.has(key)));
        });
        return `export const ${name} = ${JSON.stringify(catalog)};\n${loaders.join('\n')}`;
      }).join('\n');
    },
  };
}
