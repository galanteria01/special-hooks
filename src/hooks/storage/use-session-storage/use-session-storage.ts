import { useCallback, useState } from "react";

import { isBrowser } from "../../../utils/is-browser";
import type { SetValue, UseStorageReturn } from "../use-local-storage/use-local-storage";

function readValue<T>(key: string, initialValue: T): T {
  if (!isBrowser) return initialValue;
  try {
    const item = window.sessionStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : initialValue;
  } catch (error) {
    console.error(`Error reading sessionStorage key "${key}":`, error);
    return initialValue;
  }
}

export default function useSessionStorage<T>(
  key: string,
  initialValue: T
): UseStorageReturn<T> {
  const [storedValue, setStoredValue] = useState<T>(() =>
    readValue(key, initialValue)
  );

  const setValue = useCallback<SetValue<T>>(
    (value) => {
      setStoredValue((prev) => {
        const valueToStore = value instanceof Function ? value(prev) : value;
        if (isBrowser) {
          try {
            window.sessionStorage.setItem(key, JSON.stringify(valueToStore));
          } catch (error) {
            console.error(`Error setting sessionStorage key "${key}":`, error);
          }
        }
        return valueToStore;
      });
    },
    [key]
  );

  const remove = useCallback(() => {
    if (isBrowser) {
      try {
        window.sessionStorage.removeItem(key);
      } catch (error) {
        console.error(`Error removing sessionStorage key "${key}":`, error);
      }
    }
    setStoredValue(initialValue);
  }, [key, initialValue]);

  return { value: storedValue, setValue, remove };
}
