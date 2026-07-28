import { useState, useEffect } from 'react';

const DB_NAME = 'bartender-db';
const DB_VERSION = 1;

function useIndexedDB<T>(storeName: string, key: string, initialValue: T): [T, (value: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [db, setDb] = useState<IDBDatabase | null>(null);

  useEffect(() => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => {
      console.error('Error opening IndexedDB');
    };

    request.onsuccess = () => {
      setDb(request.result);
    };

    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(storeName)) {
        database.createObjectStore(storeName, { keyPath: 'id' });
      }
    };
  }, [storeName]);

  useEffect(() => {
    if (!db) return;

    const transaction = db.transaction(storeName, 'readonly');
    const store = transaction.objectStore(storeName);
    const request = store.get(key);

    request.onsuccess = () => {
      if (request.result) {
        setStoredValue(request.result.value);
      }
    };
  }, [db, storeName, key]);

  const setValue = (value: T) => {
    if (!db) return;

    const transaction = db.transaction(storeName, 'readwrite');
    const store = transaction.objectStore(storeName);
    store.put({ id: key, value });

    setStoredValue(value);
  };

  return [storedValue, setValue];
}

export default useIndexedDB;
