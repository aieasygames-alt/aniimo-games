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
