import { isBrowser } from "../../../utils/is-browser";
import { useIsomorphicLayoutEffect } from "../../../utils/use-isomorphic-layout-effect";

export interface UseDocumentTitleOptions {
  /** Restore the previous title on unmount. Defaults to false. */
  restoreOnUnmount?: boolean;
}

export default function useDocumentTitle(
  title: string,
  { restoreOnUnmount = false }: UseDocumentTitleOptions = {}
): void {
  useIsomorphicLayoutEffect(() => {
    if (!isBrowser) return;
    const previousTitle = document.title;
    document.title = title;

    return () => {
      if (restoreOnUnmount) document.title = previousTitle;
    };
  }, [title, restoreOnUnmount]);
}
