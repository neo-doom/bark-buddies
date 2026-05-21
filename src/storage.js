// Minimal promisified IndexedDB key-value store. One DB, one object store,
// one record holding the whole app state. Plenty for a single-user app, and
// IndexedDB (unlike localStorage) comfortably holds photo data URLs.

const DB_NAME = 'bark-buddies';
const STORE = 'kv';
const KEY = 'state';

export const DEFAULT_STATE = {
  sightings: [],
  settings: { theme: 'classic', stickerTilt: true },
};

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadState() {
  try {
    const db = await openDB();
    const state = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly');
      const req = tx.objectStore(STORE).get(KEY);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    db.close();
    if (!state) return structuredClone(DEFAULT_STATE);
    return {
      sightings: Array.isArray(state.sightings) ? state.sightings : [],
      settings: { ...DEFAULT_STATE.settings, ...(state.settings || {}) },
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export async function saveState(state) {
  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(state, KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch (e) {
    console.warn('Could not save app state:', e);
  }
}
