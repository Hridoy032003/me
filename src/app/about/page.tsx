import type { Metadata } from "next";
import { About, Skills } from "@/components/About";
import { ContactCta } from "@/components/ContactCta";
import { Experience } from "@/components/Experience";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `About: ${profile.role} in ${profile.location}`,
  description: `Learn about ${profile.name}: background, experience, education and the tools used to build and ship web applications.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="pt-32 sm:pt-40">
      <header className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <p className="label flex items-center gap-2 text-muted">
          <span className="h-2 w-2 rounded-full bg-accent" /> About
        </p>
        <h1 className="display mt-6 max-w-4xl text-[clamp(2.8rem,8vw,7rem)]">
          The story <span className="serif text-accent">so far</span>
        </h1>
      </header>
      <About />
      <Experience />
      <Skills />
      <ContactCta />
    </main>
  );
}
