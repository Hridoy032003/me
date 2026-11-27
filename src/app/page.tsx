import type { Metadata } from "next";
import { About, Skills } from "@/components/About";
import { ContactCta } from "@/components/ContactCta";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { StructuredData } from "@/components/StructuredData";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main>
      <StructuredData />
      <Hero />
      <Projects />
      <Services />
      <About />
      <Experience />
      <Skills />
      <ContactCta />
    </main>
  );
}
