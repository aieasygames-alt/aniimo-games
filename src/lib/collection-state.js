export const trackerKey = 'aniimo-tracker';
const statuses = new Set(['wanted', 'captured', 'verified']);

export function cleanCollectionState(value, ids) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const known = new Set(ids);
  return Object.fromEntries(Object.entries(value).filter(([id, status]) => known.has(id) && statuses.has(status)));
}

export function parseCollectionBackup(text, ids) {
  if (text.length > 131072) throw new Error('Backup is too large. Choose an Aniimo collection JSON backup under 128 KB.');
  let value;
  try { value = JSON.parse(text); } catch { throw new Error('The file is not valid JSON. Your collection has not changed.'); }
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Choose an Aniimo collection backup object. Your collection has not changed.');
  const known = new Set(ids);
  if (Object.entries(value).some(([id, status]) => !known.has(id) || !(statuses.has(status) || status === 'none'))) {
    throw new Error('The backup contains unknown Aniimo or tracking statuses. Your collection has not changed.');
  }
  return cleanCollectionState(value, ids);
}

export function updateCollectionState(state, id, status) {
  const next = { ...state };
  if (status === 'none') delete next[id];
  else if (statuses.has(status)) next[id] = status;
  return next;
}

// Personal collection progress is measured only against entries matched to
// reviewed official Wiki records. Legacy notes remain trackable but cannot
// inflate the denominator.
export function collectionProgress(state, items) {
  const reviewed = items.filter(item => item.review?.matched === true);
  const reviewedIds = new Set(reviewed.map(item => item.id));
  const values = Object.entries(state || {});
  const completed = values.filter(([id, value]) => reviewedIds.has(id) && ['captured', 'verified'].includes(value)).length;
  const wanted = values.filter(([, value]) => value === 'wanted').length;
  const unresolvedTracked = values.filter(([id]) => !reviewedIds.has(id)).length;
  return { reviewed: reviewed.length, completed, wanted, unresolvedTracked, percent: reviewed.length ? Math.round(completed / reviewed.length * 100) : 0 };
}

// Group completion by a display dimension (element or region). Only source-matched
// entries count, matching collectionProgress; legacy notes never add to a group.
export function collectionBreakdown(state, items, dimension) {
  const groups = new Map();
  const keyFor = (item) => dimension === 'element'
    ? (item.elements?.[0] || 'Unknown')
    : (item.region || 'Not listed');
  for (const item of items) {
    if (item.review?.matched !== true) continue;
    const key = keyFor(item);
    if (!groups.has(key)) groups.set(key, { key, total: 0, completed: 0, wanted: 0 });
    groups.get(key).total += 1;
    const value = (state || {})[item.id];
    if (value === 'captured' || value === 'verified') groups.get(key).completed += 1;
    else if (value === 'wanted') groups.get(key).wanted += 1;
  }
  return [...groups.values()]
    .map((group) => ({ ...group, percent: group.total ? Math.round(group.completed / group.total * 100) : 0 }))
    .sort((a, b) => b.total - a.total || a.key.localeCompare(b.key));
}
