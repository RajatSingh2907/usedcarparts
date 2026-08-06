"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import Button from "@/components/ui/Button";
import { useCookieConsent } from "./CookieConsentProvider";

const focusableSelector = 'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function CookiePreferencesModal() {
  const { isPreferencesOpen, closePreferences, preferences, savePreferences } = useCookieConsent();
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isPreferencesOpen) {
      const task = window.setTimeout(() => {
        setAnalytics(preferences?.analytics ?? false);
        setMarketing(preferences?.marketing ?? false);
        closeButtonRef.current?.focus();
      }, 0);
      return () => window.clearTimeout(task);
    }
  }, [isPreferencesOpen, preferences]);

  useEffect(() => {
    if (!isPreferencesOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePreferences();
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(focusableSelector));
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [closePreferences, isPreferencesOpen]);

  if (!isPreferencesOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] grid place-items-end bg-slate-950/55 p-0 backdrop-blur-sm sm:place-items-center sm:p-6" onMouseDown={(event) => event.target === event.currentTarget && closePreferences()}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="cookie-preferences-title" className="max-h-[90vh] w-full overflow-y-auto rounded-t-3xl border border-border bg-white p-5 shadow-2xl dark:border-border-dark dark:bg-slate-900 sm:max-w-xl sm:rounded-3xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div><h2 id="cookie-preferences-title" className="font-display text-2xl font-bold text-secondary">Cookie preferences</h2><p className="mt-2 text-sm leading-6 text-muted">Choose which optional technologies can be used on this device.</p></div>
          <button ref={closeButtonRef} type="button" onClick={closePreferences} className="rounded-xl p-2 text-muted transition hover:bg-slate-100 hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:hover:bg-white/10" aria-label="Close cookie preferences"><X className="size-5" /></button>
        </div>
        <div className="mt-6 divide-y divide-border rounded-2xl border border-border dark:divide-border-dark dark:border-border-dark">
          <PreferenceRow title="Necessary cookies" description="Required for security, core functionality, and your saved consent choice." checked disabled onChange={() => undefined} />
          <PreferenceRow title="Analytics cookies" description="Help us understand site usage and improve performance." checked={analytics} onChange={setAnalytics} />
          <PreferenceRow title="Marketing cookies" description="Support personalized advertising and campaign measurement." checked={marketing} onChange={setMarketing} />
        </div>
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end"><Button variant="outline" onClick={closePreferences}>Cancel</Button><Button onClick={() => savePreferences({ analytics, marketing })}>Save preferences</Button></div>
      </div>
    </div>
  );
}

function PreferenceRow({ title, description, checked, disabled = false, onChange }: { title: string; description: string; checked: boolean; disabled?: boolean; onChange: (checked: boolean) => void }) {
  return <label className="flex cursor-pointer items-center justify-between gap-4 p-4 first:rounded-t-2xl last:rounded-b-2xl"><span><span className="block font-semibold text-secondary">{title}</span><span className="mt-1 block text-sm leading-5 text-muted">{description}</span></span><input type="checkbox" checked={checked} disabled={disabled} onChange={(event) => onChange(event.target.checked)} aria-label={title} className="size-5 shrink-0 accent-primary disabled:cursor-not-allowed disabled:opacity-70" /></label>;
}
