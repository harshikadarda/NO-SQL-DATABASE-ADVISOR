import type { HistoryEntry } from '../types';

const DB_NAME = 'NoSQLAdvisorDB';
const STORE_NAME = 'history';
const DB_VERSION = 1;

let dbPromise: Promise<IDBDatabase> | null = null;

const getDb = (): Promise<IDBDatabase> => {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onerror = () => {
        console.error('IndexedDB error:', request.error);
        reject(request.error);
      };
    });
  }
  return dbPromise;
};

export const getHistory = async (): Promise<HistoryEntry[]> => {
  const db = await getDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();

    request.onsuccess = () => {
      // Sort by timestamp descending to show the newest entries first
      const sortedHistory = request.result.sort((a, b) => new Date(b.id).getTime() - new Date(a.id).getTime());
      resolve(sortedHistory);
    };

    request.onerror = () => {
      console.error('Failed to get history from IndexedDB', request.error);
      reject(request.error);
    };
  });
};

export const saveHistoryEntry = async (newEntry: HistoryEntry): Promise<void> => {
  const db = await getDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.add(newEntry);

    request.onsuccess = () => {
      resolve();
    };

    request.onerror = () => {
      console.error('Failed to save history to IndexedDB', request.error);
      reject(request.error);
    };
  });
};

export const clearHistory = async (): Promise<void> => {
  const db = await getDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.clear();

    request.onsuccess = () => {
      resolve();
    };

    request.onerror = () => {
      console.error('Failed to clear history from IndexedDB', request.error);
      reject(request.error);
    };
  });
};