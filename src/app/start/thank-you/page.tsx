import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 sm:pt-40">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-foreground text-background">
        <Check className="h-6 w-6" />
      </span>
      <h1 className="display mt-8 text-[clamp(2.8rem,8vw,7rem)]">
        Thank <span className="serif text-accent">you</span>
      </h1>
      <p className="mt-6 max-w-md text-lg leading-snug text-muted">
        Your message has been sent. I&apos;ll reply by email within 24 hours.
      </p>
      <Link href="/#projects" className="mt-10 inline-block rounded-full bg-foreground px-7 py-4 font-medium text-background transition hover:bg-accent">
        See my work
      </Link>
    </main>
  );
}
