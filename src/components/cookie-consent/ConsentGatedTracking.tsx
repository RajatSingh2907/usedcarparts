"use client";

import { useEffect } from "react";
import { useCookieConsent } from "./CookieConsentProvider";

const GTM_ID = "GTM-N4TTZNVW";

export default function ConsentGatedTracking() {
  const { preferences } = useCookieConsent();
  useEffect(() => {
    if (!preferences?.analytics || document.getElementById("google-tag-manager")) return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    const script = document.createElement("script");
    script.id = "google-tag-manager";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    document.head.appendChild(script);
  }, [preferences?.analytics]);
  return null;
}

declare global { interface Window { dataLayer?: Record<string, unknown>[]; } }
