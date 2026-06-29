import { useCallback, useEffect, useRef, useState } from "react";

export type AsyncStatus = "idle" | "pending" | "success" | "error";

export interface UseAsyncReturn<T, Args extends unknown[]> {
  status: AsyncStatus;
  value: T | null;
  error: Error | null;
  loading: boolean;
  execute: (...args: Args) => Promise<T | undefined>;
}

export default function useAsync<T, Args extends unknown[] = []>(
  asyncFunction: (...args: Args) => Promise<T>,
  immediate: boolean = false
): UseAsyncReturn<T, Args> {
  const [status, setStatus] = useState<AsyncStatus>("idle");
  const [value, setValue] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);

  const isMounted = useRef(true);
  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  const execute = useCallback(
    async (...args: Args) => {
      setStatus("pending");
      setValue(null);
      setError(null);
      try {
        const result = await asyncFunction(...args);
        if (isMounted.current) {
          setValue(result);
          setStatus("success");
        }
        return result;
      } catch (err) {
        if (isMounted.current) {
          setError(err as Error);
          setStatus("error");
        }
        return undefined;
      }
    },
    [asyncFunction]
  );

  useEffect(() => {
    if (immediate) {
      void execute(...([] as unknown as Args));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [execute, immediate]);

  return { status, value, error, loading: status === "pending", execute };
}
