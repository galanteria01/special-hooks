import { useCallback, useEffect, useState } from "react";

import { isBrowser } from "../../../utils/is-browser";

export type Theme = "light" | "dark";

export interface UseThemeOptions {
  defaultTheme?: Theme;
  storageKey?: string;
  /** Attribute set on <html>; set to "class" to toggle a class instead. */
  attribute?: "data-theme" | "class";
}

export interface UseThemeReturn {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

function getSystemTheme(): Theme {
  if (!isBrowser) return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getInitialTheme(defaultTheme: Theme, storageKey: string): Theme {
  if (!isBrowser) return defaultTheme;
  const stored = window.localStorage.getItem(storageKey) as Theme | null;
  if (stored === "light" || stored === "dark") return stored;
  return getSystemTheme();
}

export default function useTheme(options: UseThemeOptions = {}): UseThemeReturn {
  const {
    defaultTheme = "light",
    storageKey = "theme",
    attribute = "data-theme",
  } = options;

  const [theme, setThemeState] = useState<Theme>(() =>
    getInitialTheme(defaultTheme, storageKey)
  );

  const applyTheme = useCallback(
    (next: Theme) => {
      if (!isBrowser) return;
      const root = document.documentElement;
      if (attribute === "class") {
        root.classList.remove("light", "dark");
        root.classList.add(next);
      } else {
        root.setAttribute("data-theme", next);
      }
    },
    [attribute]
  );

  useEffect(() => {
    applyTheme(theme);
  }, [theme, applyTheme]);

  const setTheme = useCallback(
    (next: Theme) => {
      setThemeState(next);
      if (isBrowser) window.localStorage.setItem(storageKey, next);
    },
    [storageKey]
  );

  const toggleTheme = useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light");
  }, [theme, setTheme]);

  return { theme, setTheme, toggleTheme };
}
