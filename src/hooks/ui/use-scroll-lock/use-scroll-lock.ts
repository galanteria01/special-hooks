import { useCallback, useRef } from "react";

import { isBrowser } from "../../../utils/is-browser";

export interface UseScrollLockReturn {
  lock: () => void;
  unlock: () => void;
}

/**
 * Locks/unlocks scrolling on the document body. Useful for modals and drawers.
 * Preserves the original overflow/padding to avoid layout shift.
 */
export default function useScrollLock(): UseScrollLockReturn {
  const originalStyle = useRef<{ overflow: string; paddingRight: string } | null>(
    null
  );

  const lock = useCallback(() => {
    if (!isBrowser || originalStyle.current) return;
    const { body } = document;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    originalStyle.current = {
      overflow: body.style.overflow,
      paddingRight: body.style.paddingRight,
    };

    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      const currentPadding = parseInt(window.getComputedStyle(body).paddingRight, 10) || 0;
      body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
    }
  }, []);

  const unlock = useCallback(() => {
    if (!isBrowser || !originalStyle.current) return;
    const { body } = document;
    body.style.overflow = originalStyle.current.overflow;
    body.style.paddingRight = originalStyle.current.paddingRight;
    originalStyle.current = null;
  }, []);

  return { lock, unlock };
}
