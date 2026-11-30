import { useEffect, useState } from 'react';
import { aniimo } from '../../data/content.js';
import { cleanCollectionState, trackerKey, updateCollectionState } from '../lib/collection-state.js';
const ids = aniimo.map(item => item.id);

export function useCollectionTracker() {
  const [storageMessage, setStorageMessage] = useState('');
  const [state, setState] = useState(() => {
    try { return cleanCollectionState(JSON.parse(localStorage.getItem(trackerKey) || '{}'), ids); }
    catch { return {}; }
  });
  useEffect(() => {
    try { localStorage.setItem(trackerKey, JSON.stringify(state)); setStorageMessage(''); }
    catch { setStorageMessage('Changes are kept for this visit only because browser storage is unavailable. Export a backup before leaving.'); }
  }, [state]);
  return { state, setState, storageMessage, update: (id, status) => setState(current => updateCollectionState(current, id, status)) };
}
