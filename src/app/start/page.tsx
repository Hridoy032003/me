import type { Metadata } from "next";
import { Check } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { profile, services } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Start a project",
  description: `Tell ${profile.name} about your website, web app, SEO or ads and get a reply within 24 hours.`,
  // Only for ad traffic, so keep it out of search results
  robots: { index: false },
};

export default function StartPage() {
  return (
    <main className="mx-auto grid max-w-7xl gap-12 px-4 pb-24 pt-28 sm:px-6 sm:pt-36 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
      <div>
        <p className="label flex items-center gap-2 text-muted">
          <span className="h-2 w-2 rounded-full bg-accent" /> {profile.role}
        </p>
        <h1 className="display mt-6 text-[clamp(2.6rem,6vw,5rem)]">
          Need a website or <span className="serif text-accent">web app?</span>
        </h1>
        <p className="mt-6 max-w-md text-lg leading-snug text-muted">
          Tell me what you need. I&apos;ll reply within 24 hours with next steps.
        </p>
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {services.map((s) => (
            <li key={s.title} className="flex items-center gap-3 py-3 font-medium">
              <Check className="h-4 w-4 shrink-0 text-accent" /> {s.title}
            </li>
          ))}
        </ul>
      </div>
      <LeadForm />
    </main>
  );
}
