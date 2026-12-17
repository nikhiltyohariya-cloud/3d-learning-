const DB_NAME = 'cbse12.kore.audio.v1';
const STORE_NAME = 'clips';
const MAX_STORED_CLIPS = 60;

interface StoredClip {
  key: string;
  dataUrl: string;
  updatedAt: number;
}

function openAudioDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function getCachedKoreClip(key: string): Promise<string | null> {
  const db = await openAudioDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => {
        const item = req.result as StoredClip | undefined;
        resolve(typeof item?.dataUrl === 'string' ? item.dataUrl : null);
      };
      req.onerror = () => resolve(null);
      tx.oncomplete = () => db.close();
    } catch {
      db.close();
      resolve(null);
    }
  });
}

export async function saveCachedKoreClip(key: string, dataUrl: string): Promise<void> {
  const db = await openAudioDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const allReq = store.getAll();
      allReq.onsuccess = () => {
        const items = (allReq.result as StoredClip[] | undefined) ?? [];
        if (items.length >= MAX_STORED_CLIPS) {
          items.sort((a, b) => a.updatedAt - b.updatedAt);
          const toDelete = items.slice(0, items.length - MAX_STORED_CLIPS + 1);
          for (const old of toDelete) {
            store.delete(old.key);
          }
        }
        store.put({ key, dataUrl, updatedAt: Date.now() } satisfies StoredClip);
      };
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}
