import { useCallback, useEffect, useState } from "react";

import { isBrowser } from "../../../utils/is-browser";

export type SetValue<T> = (value: T | ((prev: T) => T)) => void;

export interface UseStorageReturn<T> {
  value: T;
  setValue: SetValue<T>;
  remove: () => void;
}

function readValue<T>(key: string, initialValue: T): T {
  if (!isBrowser) return initialValue;
  try {
    const item = window.localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : initialValue;
  } catch (error) {
    console.error(`Error reading localStorage key "${key}":`, error);
    return initialValue;
  }
}

export default function useLocalStorage<T>(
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
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
            window.dispatchEvent(
              new StorageEvent("local-storage", { key })
            );
          } catch (error) {
            console.error(`Error setting localStorage key "${key}":`, error);
          }
        }
        return valueToStore;
      });
    },
    [key]
  );

  const remove = useCallback(() => {
    if (!isBrowser) return;
    try {
      window.localStorage.removeItem(key);
      window.dispatchEvent(new StorageEvent("local-storage", { key }));
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
    setStoredValue(initialValue);
  }, [key, initialValue]);

  useEffect(() => {
    const handleChange = (event: StorageEvent) => {
      if (event.key && event.key !== key) return;
      setStoredValue(readValue(key, initialValue));
    };

    window.addEventListener("storage", handleChange);
    window.addEventListener("local-storage", handleChange as EventListener);

    return () => {
      window.removeEventListener("storage", handleChange);
      window.removeEventListener(
        "local-storage",
        handleChange as EventListener
      );
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return { value: storedValue, setValue, remove };
}
