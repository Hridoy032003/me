import posthog from "posthog-js";

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const storageKey = "cookie-consent";

export type Consent = "accepted" | "declined";

export function getConsent(): Consent | null {
  try {
    return localStorage.getItem(storageKey) as Consent | null;
  } catch {
    return "declined"; // the browser blocks storage
  }
}

// PostHog is never started, or contacted, without consent
export function startAnalytics() {
  if (!key || posthog.__loaded || getConsent() !== "accepted") return;
  posthog.init(key, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
    // Also turns on page views for client-side navigation
    defaults: "2026-08-30",
  });
}

export function saveConsent(consent: Consent) {
  localStorage.setItem(storageKey, consent);
  startAnalytics();
}

// Deletes PostHog's cookies and asks again
export function resetConsent() {
  localStorage.removeItem(storageKey);
  if (posthog.__loaded) posthog.set_config({ disable_persistence: true, capture_pageleave: false });
  window.location.reload();
}

export function track(event: string) {
  if (posthog.__loaded) posthog.capture(event);
}
