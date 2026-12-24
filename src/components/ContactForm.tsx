"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { profile } from "@/data/portfolio";

const types = ["Website", "Web app", "Redesign", "SEO or ads", "Something else"];

const field =
  "mt-2 w-full rounded-xl border border-line bg-white/50 px-4 py-3 text-base outline-none transition placeholder:text-muted/60 focus:border-foreground focus:bg-white";

export function ContactForm() {
  const [type, setType] = useState(types[0]);
  const [sent, setSent] = useState(false);

  // No backend yet: this opens the visitor's email app with the message filled in.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = `${type} project from ${d.get("name")}`;
    const body = `${d.get("message")}\n\n— ${d.get("name")} (${d.get("email")})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-white/40 p-5 sm:p-8">
      <fieldset>
        <legend className="label text-muted">I need</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {types.map((t) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} className="peer sr-only" />
              <span className="inline-block rounded-full border border-line px-4 py-2 text-sm transition peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-accent hover:border-foreground/50">
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Your name
          <input name="name" required autoComplete="name" placeholder="Jane Doe" className={field} />
        </label>
        <label className="block text-sm font-medium">
          Email
          <input name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={field} />
        </label>
      </div>

      <label className="mt-6 block text-sm font-medium">
        Project details
        <textarea name="message" required rows={6} placeholder="What are you building, and when do you need it?" className={`${field} resize-y`} />
      </label>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="group inline-flex items-center gap-4 rounded-full bg-foreground py-2 pl-7 pr-2 text-base font-medium text-background transition hover:bg-accent"
        >
          Send message
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white transition group-hover:rotate-45 group-hover:bg-white/20">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </button>
        {sent && (
          <p role="status" className="inline-flex items-center gap-2 text-sm text-muted">
            <Check className="h-4 w-4 text-accent" /> Opening your email app. Didn&apos;t open? Write to {profile.email}
          </p>
        )}
      </div>
    </form>
  );
}
