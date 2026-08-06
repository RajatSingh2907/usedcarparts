"use client";

import Link from "next/link";
import Button from "@/components/ui/Button";
import { useCookieConsent } from "./CookieConsentProvider";

export default function CookieConsentBanner() {
  const { isReady, hasResponded, acceptAll, rejectNonEssential, openPreferences } = useCookieConsent();
  if (!isReady || hasResponded) return null;
  return <section role="region" aria-label="Cookie consent" className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-5"><div className="container-shell"><div className="animate-rise rounded-2xl border border-border bg-white p-4 shadow-2xl dark:border-border-dark dark:bg-slate-900 sm:p-5"><div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"><div className="max-w-3xl"><h2 className="font-display text-lg font-bold text-secondary">Your privacy matters</h2><p className="mt-1 text-sm leading-6 text-muted">We use necessary cookies to keep this site working and optional cookies to measure performance and deliver relevant marketing. Read our <Link href="/cookie-policy" className="font-semibold text-primary underline underline-offset-2 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Cookie Policy</Link>.</p></div><div className="grid gap-2 sm:grid-cols-3 lg:flex"><Button variant="outline" size="sm" onClick={openPreferences}>Manage preferences</Button><Button variant="secondary" size="sm" onClick={rejectNonEssential}>Reject non-essential</Button><Button size="sm" onClick={acceptAll}>Accept all</Button></div></div></div></div></section>;
}
