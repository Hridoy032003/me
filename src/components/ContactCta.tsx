import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { ResumeButton } from "./ResumeButton";

const info = [
  { label: "Email", value: profile.email },
  { label: "Location", value: profile.location },
  { label: "Response time", value: "Within 24 hours" },
];

export function ContactCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
      <Reveal>
        <div className="relative isolate grid gap-12 overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-background sm:px-14 sm:py-20 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div aria-hidden className="absolute -right-32 -top-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-accent/35 blur-[110px]" />
          <div>
            <p className="label text-background/50">Have a project in mind?</p>
            <h2 className="display mt-5 text-[clamp(2.6rem,6.2vw,5.5rem)]">
              Let&apos;s build something <span className="serif text-accent">great</span> together
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-4 rounded-full bg-accent py-2 pl-7 pr-2 text-base font-medium text-white transition hover:bg-background hover:text-foreground"
              >
                Start a project
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 transition group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </Link>
              <ResumeButton variant="outline" className="!border-background/30 !py-3.5 !text-background hover:!bg-background hover:!text-foreground">
                View resume
              </ResumeButton>
            </div>
          </div>

          <dl className="divide-y divide-background/15 border-y border-background/15">
            {info.map((i) => (
              <div key={i.label} className="py-4">
                <dt className="label text-background/50">{i.label}</dt>
                <dd className="mt-1 break-all text-lg font-medium">{i.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
