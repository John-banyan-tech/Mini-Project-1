import { useState, useCallback } from 'react';
import { loadFromStorage, saveToStorage } from '../utils/storage';

export default function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => loadFromStorage(key, defaultValue));

  const set = useCallback(
    (next) => {
      setValue((prev) => {
        const resolved = typeof next === 'function' ? next(prev) : next;
        saveToStorage(key, resolved);
        return resolved;
      });
    },
    [key],
  );

  return [value, set];
}
