import { useEffect, useLayoutEffect } from "react";

import { isBrowser } from "./is-browser";

// useLayoutEffect warns when run on the server. Fall back to useEffect there.
export const useIsomorphicLayoutEffect = isBrowser ? useLayoutEffect : useEffect;
