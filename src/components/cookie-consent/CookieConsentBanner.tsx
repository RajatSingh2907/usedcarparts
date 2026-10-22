"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import { useCookieConsent } from "./CookieConsentProvider";

// The dialog is only reachable from this late-page banner, so keep its code
// out of the initial route bundle without changing when it is displayed.
const CookiePreferencesModal = dynamic(() => import("./CookiePreferencesModal"));

export default function CookieConsentBanner() {
  const { isReady, hasResponded, acceptAll, rejectNonEssential, openPreferences } = useCookieConsent();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isReady || hasResponded) return;

    const showWhenNearPageEnd = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 1;

      if (scrollProgress >= 0.9) setIsVisible(true);
    };

    showWhenNearPageEnd();
    window.addEventListener("scroll", showWhenNearPageEnd, { passive: true });
    window.addEventListener("resize", showWhenNearPageEnd);

    return () => {
      window.removeEventListener("scroll", showWhenNearPageEnd);
      window.removeEventListener("resize", showWhenNearPageEnd);
    };
  }, [hasResponded, isReady]);

  if (!isReady || hasResponded || !isVisible) return null;

  return (
    <section role="region" aria-label="Cookie consent" className="fixed bottom-3 right-3 z-[60] w-[calc(100%-1.5rem)] sm:bottom-5 sm:right-5 sm:w-80">
    <div className="animate-cookie-consent fixed bottom-3 right-4 z-50 w-[360px] rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
  <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-600">
    Cookie Settings
  </p>

  <h3 className="text-2xl font-bold text-slate-900">
    Your privacy matters
  </h3>

  <p className="mt-2 text-sm leading-6 text-slate-600">
    We use essential and optional cookies to improve your experience,
    analyze traffic, and personalize content.
    <Link
      href="/cookie-policy"
      className="ml-1 font-medium text-sky-600 hover:underline"
    >
      Cookie Policy
    </Link>
  </p>

  <div className="mt-5 flex gap-2">
    <Button
      variant="outline"
      onClick={rejectNonEssential}
      className="flex-1"
    >
      Reject
    </Button>

    <Button
      variant="outline"
      onClick={openPreferences}
      className="flex-1"
    >
      Manage
    </Button>

    <Button
      onClick={acceptAll}
      className="flex-1 bg-gradient-to-r from-sky-500 to-blue-600 text-white"
    >
      Accept
    </Button>
  </div>
    </div>
    <CookiePreferencesModal />
    </section>
  );
}
