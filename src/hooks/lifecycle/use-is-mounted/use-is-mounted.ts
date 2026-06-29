import { useCallback, useEffect, useRef } from "react";

/**
 * Returns a stable callback that reports whether the component is still mounted.
 * Useful to avoid setting state after async work resolves post-unmount.
 */
export default function useIsMounted(): () => boolean {
  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  return useCallback(() => isMounted.current, []);
}
