"use client";

import { useRef, useState, type FocusEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { sendLead } from "@/app/start/actions";
import { profile } from "@/data/portfolio";
import { track } from "@/lib/analytics";

const interests = ["Website", "Web app", "SEO", "Meta ads", "Other"];

const field =
  "mt-2 w-full rounded-xl border border-line bg-white/50 px-4 py-3 text-base outline-none transition placeholder:text-muted/60 focus:border-foreground focus:bg-white";

export function LeadForm() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const emailTracked = useRef(false);

  // Records that a valid email was typed, not the address itself
  const onEmailBlur = (e: FocusEvent<HTMLInputElement>) => {
    if (emailTracked.current || !e.target.value || !e.target.validity.valid) return;
    emailTracked.current = true;
    track("lead_email_entered");
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    data.set("source", window.location.search); // utm_* and fbclid from the ad link
    setStatus("sending");

    const sent = await sendLead(data).catch(() => false);
    if (!sent) {
      track("lead_submit_failed");
      setStatus("error");
      return;
    }
    track("lead_submitted");
    router.push("/start/thank-you");
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6 self-start rounded-3xl border border-line bg-white/40 p-5 sm:p-8">
      <label className="block text-sm font-medium">
        Name
        <input name="name" required maxLength={100} autoComplete="name" className={field} />
      </label>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Email
          <input name="email" type="email" required maxLength={254} autoComplete="email" onBlur={onEmailBlur} className={field} />
        </label>
        <label className="block text-sm font-medium">
          Phone <span className="font-normal text-muted">(optional)</span>
          <input name="phone" type="tel" maxLength={30} autoComplete="tel" className={field} />
        </label>
      </div>
      <fieldset>
        <legend className="text-sm font-medium">
          I&apos;m interested in <span className="font-normal text-muted">(pick any)</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {interests.map((interest) => (
            <label key={interest} className="relative cursor-pointer">
              <input type="checkbox" name="interest" value={interest} className="peer sr-only" />
              <span className="inline-block rounded-full border border-line px-4 py-2 text-sm transition peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-accent hover:border-foreground/50">
                {interest}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block text-sm font-medium">
        Project details
        <textarea name="message" required maxLength={5000} rows={4} placeholder="What do you need, and when do you need it?" className={`${field} resize-y`} />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-foreground px-7 py-4 font-medium text-background transition hover:bg-accent disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
      <p className="text-center text-sm text-muted">
        I only use your details to reply. <Link href="/privacy" className="underline">Privacy policy</Link>
      </p>
      {status === "error" && (
        <p role="alert" className="text-sm">
          Your message could not be sent. Please email me at{" "}
          <a href={`mailto:${profile.email}`} className="underline">{profile.email}</a>.
        </p>
      )}
    </form>
  );
}
