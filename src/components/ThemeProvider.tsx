"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { SiteThemeSettings } from "@/data/types";
import { resolveThemeState, type ResolvedThemeState } from "@/lib/theme";

interface SiteThemeContextValue {
  theme: ResolvedThemeState;
  snowEnabled: boolean;
  toggleSnow: () => void;
  applyServerTheme: (settings: SiteThemeSettings, resolved?: ResolvedThemeState) => void;
}

const SiteThemeContext = createContext<SiteThemeContextValue | null>(null);

const SNOW_STORAGE_KEY = "mr_snow_enabled_v1";

export function SiteThemeProvider({
  initialResolved,
  children,
}: {
  initialResolved: ResolvedThemeState;
  children: ReactNode;
}) {
  const [theme, setTheme] = useState<ResolvedThemeState>(initialResolved);
  const [snowEnabled, setSnowEnabled] = useState<boolean>(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SNOW_STORAGE_KEY);
      if (saved === "0") {
        setSnowEnabled(false);
        return;
      }
      if (saved === "1") {
        setSnowEnabled(true);
        return;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setSnowEnabled(false);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme.activeTheme;
  }, [theme.activeTheme]);

  const toggleSnow = useCallback(() => {
    setSnowEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SNOW_STORAGE_KEY, next ? "1" : "0");
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const applyServerTheme = useCallback(
    (settings: SiteThemeSettings, resolved?: ResolvedThemeState) => {
      const next = resolved ?? resolveThemeState(settings);
      setTheme(next);
      document.documentElement.dataset.theme = next.activeTheme;
    },
    []
  );

  return (
    <SiteThemeContext.Provider
      value={{
        theme,
        snowEnabled,
        toggleSnow,
        applyServerTheme,
      }}
    >
      {children}
    </SiteThemeContext.Provider>
  );
}

export function useSiteTheme(): SiteThemeContextValue {
  const ctx = useContext(SiteThemeContext);
  if (!ctx) {
    throw new Error("useSiteTheme must be used inside SiteThemeProvider");
  }
  return ctx;
}
