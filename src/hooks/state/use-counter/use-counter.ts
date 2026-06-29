import { useCallback, useState } from "react";

export interface UseCounterOptions {
  min?: number;
  max?: number;
  step?: number;
}

export interface UseCounterReturn {
  count: number;
  increment: (by?: number) => void;
  decrement: (by?: number) => void;
  set: (value: number) => void;
  reset: () => void;
}

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

export default function useCounter(
  initialValue: number = 0,
  options: UseCounterOptions = {}
): UseCounterReturn {
  const { min = -Infinity, max = Infinity, step = 1 } = options;

  const [count, setCount] = useState(() => clamp(initialValue, min, max));

  const set = useCallback(
    (value: number) => setCount(clamp(value, min, max)),
    [min, max]
  );

  const increment = useCallback(
    (by: number = step) => setCount((prev) => clamp(prev + by, min, max)),
    [min, max, step]
  );

  const decrement = useCallback(
    (by: number = step) => setCount((prev) => clamp(prev - by, min, max)),
    [min, max, step]
  );

  const reset = useCallback(
    () => setCount(clamp(initialValue, min, max)),
    [initialValue, min, max]
  );

  return { count, increment, decrement, set, reset };
}
