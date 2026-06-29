import { RefObject, useEffect, useRef, useState } from "react";

export interface UseIntersectionObserverOptions extends IntersectionObserverInit {
  /** Freeze the entry once the element has intersected once. */
  freezeOnceVisible?: boolean;
}

export interface UseIntersectionObserverReturn<T extends Element> {
  ref: RefObject<T>;
  entry: IntersectionObserverEntry | null;
  isIntersecting: boolean;
}

export default function useIntersectionObserver<T extends Element = HTMLElement>({
  root = null,
  rootMargin = "0px",
  threshold = 0,
  freezeOnceVisible = false,
}: UseIntersectionObserverOptions = {}): UseIntersectionObserverReturn<T> {
  const ref = useRef<T>(null);
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);

  const frozen = entry?.isIntersecting && freezeOnceVisible;

  useEffect(() => {
    const node = ref.current;
    if (!node || frozen || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([observedEntry]) => setEntry(observedEntry),
      { root, rootMargin, threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [root, rootMargin, JSON.stringify(threshold), frozen]);

  return { ref, entry, isIntersecting: entry?.isIntersecting ?? false };
}
