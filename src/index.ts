// State
export { default as useCounter } from "./hooks/state/use-counter";
export type {
  UseCounterOptions,
  UseCounterReturn,
} from "./hooks/state/use-counter";
export { default as useToggle } from "./hooks/state/use-toggle";
export type { UseToggleActions } from "./hooks/state/use-toggle";
export { default as usePrevious } from "./hooks/state/use-previous";
export { default as useStep } from "./hooks/state/use-step";
export type { UseStepActions } from "./hooks/state/use-step";
export { default as useDebounce } from "./hooks/state/use-debounce";
export { default as useThrottle } from "./hooks/state/use-throttle";
export { default as useDebouncedCallback } from "./hooks/state/use-debounced-callback";
export type { DebouncedFunction } from "./hooks/state/use-debounced-callback";

// Storage
export { default as useLocalStorage } from "./hooks/storage/use-local-storage";
export type {
  SetValue,
  UseStorageReturn,
} from "./hooks/storage/use-local-storage";
export { default as useSessionStorage } from "./hooks/storage/use-session-storage";

// Data
export { default as useFetch } from "./hooks/data/use-fetch";
export type {
  UseFetchOptions,
  UseFetchReturn,
} from "./hooks/data/use-fetch";
export { default as useAsync } from "./hooks/data/use-async";
export type { AsyncStatus, UseAsyncReturn } from "./hooks/data/use-async";
export { default as useTable } from "./hooks/data/use-table";
export type {
  SortDirection,
  UseTableOptions,
  UseTableReturn,
} from "./hooks/data/use-table";
export { default as useValidateEmail } from "./hooks/data/use-validate-email";

// UI / DOM
export { default as useClickOutside } from "./hooks/ui/use-click-outside";
export { default as useHover } from "./hooks/ui/use-hover";
export { default as useMediaQuery } from "./hooks/ui/use-media-query";
export type { UseMediaQueryOptions } from "./hooks/ui/use-media-query";
export { default as useWindowSize } from "./hooks/ui/use-window-size";
export type { WindowSize } from "./hooks/ui/use-window-size";
export {
  default as useElementSize,
  useResizeObserver,
} from "./hooks/ui/use-element-size";
export type { ElementSize } from "./hooks/ui/use-element-size";
export { default as useIntersectionObserver } from "./hooks/ui/use-intersection-observer";
export type {
  UseIntersectionObserverOptions,
  UseIntersectionObserverReturn,
} from "./hooks/ui/use-intersection-observer";
export { default as useScrollLock } from "./hooks/ui/use-scroll-lock";
export type { UseScrollLockReturn } from "./hooks/ui/use-scroll-lock";
export { default as useAutoScroll } from "./hooks/ui/use-auto-scroll";
export type { UseAutoScrollReturn } from "./hooks/ui/use-auto-scroll";
export {
  useHorizontalOverflow,
  useVerticalOverflow,
} from "./hooks/ui/use-overflow";
export { default as useTheme } from "./hooks/ui/use-theme";
export type {
  Theme,
  UseThemeOptions,
  UseThemeReturn,
} from "./hooks/ui/use-theme";
export { default as useDocumentTitle } from "./hooks/ui/use-document-title";
export type { UseDocumentTitleOptions } from "./hooks/ui/use-document-title";
export { default as useCopyToClipboard } from "./hooks/ui/use-copy-to-clipboard";
export type {
  UseCopyToClipboardOptions,
  UseCopyToClipboardReturn,
} from "./hooks/ui/use-copy-to-clipboard";

// Lifecycle
export { default as useInterval } from "./hooks/lifecycle/use-interval";
export { default as useTimeout } from "./hooks/lifecycle/use-timeout";
export type { UseTimeoutReturn } from "./hooks/lifecycle/use-timeout";
export { default as useUpdateEffect } from "./hooks/lifecycle/use-update-effect";
export { default as useIsMounted } from "./hooks/lifecycle/use-is-mounted";
export { default as useEventListener } from "./hooks/lifecycle/use-event-listener";

// Network
export {
  default as useNetworkState,
  useOnline,
} from "./hooks/network/use-network-state";
export type { NetworkState } from "./hooks/network/use-network-state";
