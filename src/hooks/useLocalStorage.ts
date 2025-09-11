import { useError } from 'contexts';
import { useState } from 'react';

export const useLocalStorage = <T>(key: string, initialValue: T) => {
  const { showError } = useError();
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      showError('Error getting cached data');
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch {
      showError('Error saving cached data');
    }
  };

  return [storedValue, setValue] as const;
};
