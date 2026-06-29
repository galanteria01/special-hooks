import { useCallback, useEffect, useRef } from "react";

export interface UseTimeoutReturn {
  reset: () => void;
  clear: () => void;
}

/**
 * Declarative setTimeout. Pass `null` as the delay to disable. Returns helpers
 * to manually reset or clear the pending timeout.
 */
export default function useTimeout(
  callback: () => void,
  delay: number | null
): UseTimeoutReturn {
  const savedCallback = useRef(callback);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  const clear = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const set = useCallback(() => {
    if (delay === null) return;
    clear();
    timeoutRef.current = setTimeout(() => savedCallback.current(), delay);
  }, [delay, clear]);

  const reset = useCallback(() => {
    set();
  }, [set]);

  useEffect(() => {
    set();
    return clear;
  }, [set, clear]);

  return { reset, clear };
}
