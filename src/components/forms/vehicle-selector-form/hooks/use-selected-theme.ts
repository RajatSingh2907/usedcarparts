import { useEffect, useState } from "react";
import type { Theme } from "../types/vehicle-form";

/**
 * Tracks the app's active theme by observing the `dark` class on <html>.
 * Falls back to `fallback` until mounted (SSR-safe) and stays in sync
 * with runtime theme toggles via a MutationObserver.
 */
export function useSelectedTheme(fallback: Theme): Theme {
  const [selectedTheme, setSelectedTheme] = useState<Theme>(fallback);

  useEffect(() => {
    const root = document.documentElement;

    const syncTheme = () => {
      setSelectedTheme(root.classList.contains("dark") ? "dark" : "light");
    };

    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, []);

  return selectedTheme;
}