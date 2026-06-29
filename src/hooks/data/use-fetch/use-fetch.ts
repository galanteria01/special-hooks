import { useCallback, useEffect, useState } from "react";

export interface UseFetchOptions extends Omit<RequestInit, "signal"> {
  /** Skip the request until set to true. Defaults to true. */
  enabled?: boolean;
}

export interface UseFetchReturn<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

export default function useFetch<T = unknown>(
  url: string,
  options: UseFetchOptions = {}
): UseFetchReturn<T> {
  const { enabled = true, ...requestInit } = options;

  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(enabled);
  const [error, setError] = useState<Error | null>(null);

  // Serialize so the effect re-runs when meaningful options change without
  // depending on a new object identity every render.
  const serializedInit = JSON.stringify(requestInit);

  const fetchData = useCallback(
    async (signal: AbortSignal) => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(url, { ...requestInit, signal });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const json = (await response.json()) as T;
        setData(json);
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setError(err as Error);
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [url, serializedInit]
  );

  const [reloadToken, setReloadToken] = useState(0);
  const refetch = useCallback(() => setReloadToken((t) => t + 1), []);

  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    fetchData(controller.signal);
    return () => controller.abort();
  }, [enabled, fetchData, reloadToken]);

  return { data, loading, error, refetch };
}
