import type { Metadata } from "next";
import { Clock, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { ResumeButton } from "@/components/ResumeButton";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact for web development, SEO and Meta ads",
  description: `Get in touch with ${profile.name} about your website, web app, SEO or Meta ads. Replies within 24 hours.`,
  alternates: { canonical: "/contact" },
};

const details = [
  { Icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { Icon: MapPin, label: "Location", value: profile.location },
  { Icon: Clock, label: "Response time", value: "Within 24 hours" },
];

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 sm:pt-40">
      <p className="label flex items-center gap-2 text-muted">
        <span className="h-2 w-2 rounded-full bg-accent" /> Contact
      </p>
      <h1 className="display mt-6 max-w-4xl text-[clamp(2.8rem,8vw,7rem)]">
        Tell me about your <span className="serif text-accent">project</span>
      </h1>

      <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <aside className="space-y-10">
          <p className="max-w-md text-lg leading-snug text-muted">
            Have an idea, a redesign or a product to launch? Fill in the form and I&apos;ll get back to you with next steps.
          </p>
          <ul className="divide-y divide-line border-y border-line">
            {details.map(({ Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4 py-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-foreground/5">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="label text-muted">{label}</p>
                  {href ? (
                    <a href={href} className="break-all font-medium transition hover:text-accent">{value}</a>
                  ) : (
                    <p className="font-medium">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-3">
            <ResumeButton variant="solid">View resume</ResumeButton>
          </div>
        </aside>

        <ContactForm />
      </div>
    </main>
  );
}
