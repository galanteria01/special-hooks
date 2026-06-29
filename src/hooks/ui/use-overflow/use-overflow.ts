import { RefObject, useState } from "react";

import { useIsomorphicLayoutEffect } from "../../../utils/use-isomorphic-layout-effect";

type Axis = "horizontal" | "vertical";

function useOverflow(
  ref: RefObject<HTMLElement>,
  axis: Axis,
  callback?: (hasOverflow: boolean) => void
): boolean {
  const [isOverflow, setIsOverflow] = useState<boolean>(false);

  useIsomorphicLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const trigger = () => {
      const hasOverflow =
        axis === "horizontal"
          ? element.scrollWidth > element.clientWidth
          : element.scrollHeight > element.clientHeight;

      setIsOverflow(hasOverflow);
      callback?.(hasOverflow);
    };

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(trigger);
      observer.observe(element);
    }

    trigger();

    return () => observer?.disconnect();
  }, [ref, axis, callback]);

  return isOverflow;
}

export function useHorizontalOverflow(
  ref: RefObject<HTMLElement>,
  callback?: (hasOverflow: boolean) => void
): boolean {
  return useOverflow(ref, "horizontal", callback);
}

export function useVerticalOverflow(
  ref: RefObject<HTMLElement>,
  callback?: (hasOverflow: boolean) => void
): boolean {
  return useOverflow(ref, "vertical", callback);
}
