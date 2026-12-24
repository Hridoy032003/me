"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { getConsent, resetConsent, saveConsent } from "@/lib/analytics";

const noSubscribe = () => () => {};
const needsChoice = () => getConsent() === null;

export function CookieConsent() {
  const pending = useSyncExternalStore(noSubscribe, needsChoice, () => false);
  const [answered, setAnswered] = useState(false);
  if (!pending || answered) return null;

  const button = "flex-1 rounded-full border border-foreground px-5 py-2.5 text-sm font-medium transition";
  return (
    <section aria-label="Cookie consent" className="fixed inset-x-4 bottom-4 z-50 rounded-3xl border border-line bg-background p-5 shadow-lg sm:right-auto sm:max-w-sm">
      <p className="text-sm leading-relaxed">
        Can I use analytics cookies to see how this site is used?{" "}
        <Link href="/privacy" className="underline">Privacy policy</Link>
      </p>
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={() => { saveConsent("declined"); setAnswered(true); }} className={`${button} hover:bg-foreground/5`}>
          Decline
        </button>
        <button type="button" onClick={() => { saveConsent("accepted"); setAnswered(true); }} className={`${button} bg-foreground text-background hover:bg-foreground/85`}>
          Accept
        </button>
      </div>
    </section>
  );
}

export function CookieSettingsButton() {
  return (
    <button type="button" onClick={resetConsent} className="rounded-full border border-foreground px-5 py-2.5 text-sm font-medium transition hover:bg-foreground/5">
      Change cookie choice
    </button>
  );
}
