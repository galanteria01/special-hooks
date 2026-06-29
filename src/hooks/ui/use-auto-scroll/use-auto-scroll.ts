import { RefObject, useCallback, useEffect, useRef, useState } from "react";

export interface UseAutoScrollReturn<T extends HTMLElement> {
  ref: RefObject<T>;
  isPinned: boolean;
  scrollToBottom: () => void;
}

/**
 * Keeps a scroll container pinned to the bottom as content is added (chat-style),
 * but only while the user is already at the bottom - it won't yank them down
 * while they're reading scrollback.
 */
export default function useAutoScroll<T extends HTMLElement = HTMLDivElement>(
  threshold: number = 40
): UseAutoScrollReturn<T> {
  const ref = useRef<T>(null);
  const [isPinned, setIsPinned] = useState(true);

  const scrollToBottom = useCallback(() => {
    const el = ref.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleScroll = () => {
      const distanceFromBottom =
        el.scrollHeight - el.scrollTop - el.clientHeight;
      setIsPinned(distanceFromBottom <= threshold);
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof MutationObserver === "undefined") return;

    const observer = new MutationObserver(() => {
      if (isPinned) el.scrollTop = el.scrollHeight;
    });

    observer.observe(el, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [isPinned]);

  return { ref, isPinned, scrollToBottom };
}
