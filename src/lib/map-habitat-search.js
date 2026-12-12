// Candidates must already be eligible for public creature detail links.
export function mapCreatureMatches(candidates, query, region) {
  const name = query.trim().toLocaleLowerCase();
  if (!name && !region) return [];
  const habitat = region?.wikiHabitat || region?.name;
  return candidates.filter(item => item.name.toLocaleLowerCase().includes(name)
    && (!habitat || (item.habitats || []).includes(habitat)));
}
