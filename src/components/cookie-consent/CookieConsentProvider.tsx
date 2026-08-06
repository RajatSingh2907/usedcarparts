"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CookiePreferences = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

type CookieConsentContextValue = {
  isReady: boolean;
  hasResponded: boolean;
  preferences: CookiePreferences | null;
  isPreferencesOpen: boolean;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  savePreferences: (preferences: Pick<CookiePreferences, "analytics" | "marketing">) => void;
  openPreferences: () => void;
  closePreferences: () => void;
};

const STORAGE_KEY = "parts-central-cookie-consent";
const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

function readStoredPreferences(): CookiePreferences | null {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null");
    if (
      value &&
      typeof value === "object" &&
      "analytics" in value &&
      "marketing" in value &&
      typeof value.analytics === "boolean" &&
      typeof value.marketing === "boolean"
    ) {
      return { necessary: true, analytics: value.analytics, marketing: value.marketing };
    }
  } catch {
    // Treat corrupt or unavailable storage as a first visit.
  }

  return null;
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<CookiePreferences | null>(null);
  const [hasHydrated, setHasHydrated] = useState(false);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);

  useEffect(() => {
    const task = window.setTimeout(() => {
      setPreferences(readStoredPreferences());
      setHasHydrated(true);
    }, 0);
    return () => window.clearTimeout(task);
  }, []);

  const persistPreferences = useCallback((nextPreferences: CookiePreferences) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextPreferences));
    } catch {
      // The in-memory choice still applies for the current visit.
    }
    setPreferences(nextPreferences);
    setIsPreferencesOpen(false);
    window.dispatchEvent(new CustomEvent("cookie-consent-change", { detail: nextPreferences }));
  }, []);

  const acceptAll = useCallback(
    () => persistPreferences({ necessary: true, analytics: true, marketing: true }),
    [persistPreferences],
  );
  const rejectNonEssential = useCallback(
    () => persistPreferences({ necessary: true, analytics: false, marketing: false }),
    [persistPreferences],
  );
  const savePreferences = useCallback(
    (nextPreferences: Pick<CookiePreferences, "analytics" | "marketing">) =>
      persistPreferences({ necessary: true, ...nextPreferences }),
    [persistPreferences],
  );

  const value = useMemo(
    () => ({
      isReady: hasHydrated,
      hasResponded: hasHydrated && preferences !== null,
      preferences,
      isPreferencesOpen,
      acceptAll,
      rejectNonEssential,
      savePreferences,
      openPreferences: () => setIsPreferencesOpen(true),
      closePreferences: () => setIsPreferencesOpen(false),
    }),
    [acceptAll, hasHydrated, isPreferencesOpen, preferences, rejectNonEssential, savePreferences],
  );

  return <CookieConsentContext.Provider value={value}>{children}</CookieConsentContext.Provider>;
}

export function useCookieConsent() {
  const context = useContext(CookieConsentContext);
  if (!context) {
    throw new Error("useCookieConsent must be used within a CookieConsentProvider.");
  }
  return context;
}
