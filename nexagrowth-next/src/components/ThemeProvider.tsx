"use client";
import React, { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

const STORAGE_KEY = "ng-theme";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (next: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  setTheme: () => {},
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function normalizeTheme(raw: string | null | undefined): Theme {
  if (raw === "light" || raw === "notebook" || raw === "field-guide") return "light";
  return "dark";
}

function readResolvedTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return normalizeTheme(stored);
    }
  } catch {
    // Ignore storage restrictions
  }
  const attr = document.documentElement.getAttribute("data-theme");
  return normalizeTheme(attr);
}

function subscribe(callback: () => void) {
  listeners.add(callback);

  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    applyThemeToDocument(readResolvedTheme());
    callback();
  };

  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getServerSnapshot(): Theme {
  return "dark";
}

function applyThemeToDocument(next: Theme) {
  const root = document.documentElement;
  root.setAttribute("data-theme", next);
  root.style.colorScheme = next;
}

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, readResolvedTheme, getServerSnapshot);

  // The inline script in the layout sets the attribute before first paint, so only
  // the browser bar colour is left to match here.
  useEffect(() => {
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", theme === "light" ? "#EEEBE6" : "#141210"));
  }, [theme]);

  const setTheme = useCallback((next: Theme) => {
    const clean = normalizeTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, clean);
    } catch {
      // Continue applying in-memory
    }
    applyThemeToDocument(clean);
    notifyListeners();
  }, []);

  const toggleTheme = useCallback(() => {
    const current = readResolvedTheme();
    setTheme(current === "dark" ? "light" : "dark");
  }, [setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
