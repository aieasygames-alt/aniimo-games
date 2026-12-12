// Search only the fields advertised by the database, including reviewed skill text.
export function matchesAniimoSearch(item, query) {
  const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const text = [item.name, item.id, item.no, item.role, item.stage, item.region,
    item.element, ...(item.elements || []), ...(item.habitats || []),
    ...(item.aliases || []), ...(item.forms || []), item.sourceForm,
    item.ability, item.trait, item.description, ...(item.skills || []).flat()].join(' ').toLocaleLowerCase();
  return terms.every(term => text.includes(term));
}

export function databaseFiltersFromSearch(search) {
  const params = new URLSearchParams(search);
  return Object.fromEntries(['q', 'element', 'region', 'role', 'stage', 'status', 'sort']
    .map(key => [key, params.get(key) || (key === 'q' ? '' : key === 'sort' ? 'Number' : 'All')]));
}
