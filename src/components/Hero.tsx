"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { experience, profile, projects, skills } from "@/data/portfolio";
import { ResumeButton } from "./ResumeButton";

const line = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: 0,
    transition: { duration: 0.9, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function Line({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span className="block" variants={line} custom={i} initial="hidden" animate="show">
        {children}
      </motion.span>
    </span>
  );
}

// Proof panel: current roles, live products and headline numbers, all from the data file
function Showcase() {
  const current = experience.filter((job) => job.period.includes("Present"));
  const featured = projects.filter((p) => p.image).slice(0, 3);
  const figures = [
    { value: profile.experienceYears, label: "Years in production" },
    { value: String(projects.length), label: "Products on show" },
  ];

  return (
    <motion.aside
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Highlights"
      className="mx-auto w-full max-w-md rounded-[2rem] bg-ink p-3 text-background shadow-[0_40px_80px_-40px_rgba(17,17,17,0.6)] lg:mr-0"
    >
      <div className="px-4 pb-5 pt-4">
        <p className="label text-background/50">Currently at</p>
        <ul className="mt-3 space-y-2">
          {current.map((job) => (
            <li key={job.company} className="flex items-baseline justify-between gap-4">
              <span className="text-lg font-semibold tracking-tight">{job.company.replace(" Technologies Pvt. Ltd.", "")}</span>
              <span className="text-right text-sm text-background/50">{job.role}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl bg-background p-2 text-foreground">
        <p className="label flex items-center gap-2 px-3 pb-1 pt-3 text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Live products
        </p>
        <ul>
          {featured.map((p) => {
            const url = p.product ?? p.live;
            return (
              <li key={p.slug}>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl p-3 transition hover:bg-foreground/5"
                >
                  <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-line">
                    <Image src={p.image!} alt="" fill sizes="64px" className="object-cover object-top" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold leading-tight">{p.title}</span>
                    {url && <span className="block truncate font-mono text-xs text-muted">{new URL(url).host}</span>}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition group-hover:rotate-45 group-hover:text-accent" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <dl className="grid grid-cols-2 divide-x divide-background/15 py-5">
        {figures.map((f) => (
          <div key={f.label} className="flex flex-col px-4">
            <dt className="order-2 mt-2 text-xs leading-snug text-background/50">{f.label}</dt>
            <dd className="display text-3xl">{f.value}</dd>
          </div>
        ))}
      </dl>
    </motion.aside>
  );
}

export function Hero() {
  const words = skills.flatMap((s) => s.items);

  return (
    <section id="top" className="relative flex min-h-screen flex-col justify-between pt-28 sm:pt-32">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[1.45fr_1fr]">
          <div>
            <h1 className="display text-[clamp(3rem,8.4vw,7rem)]">
              <span className="label mb-5 flex items-center gap-2 text-muted">
                <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
                {profile.name} — {profile.role}
              </span>
              <Line i={0}>Software</Line>
              <Line i={1}>
                that <span className="serif text-accent">performs</span>
              </Line>
              <Line i={2}>and scales.</Line>
            </h1>

            <p className="mt-8 max-w-md text-lg leading-snug text-muted">
              {profile.role} with {profile.experienceYears} years of experience, based in {profile.location}. {profile.tagline}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-foreground py-2 pl-6 pr-2 text-sm font-medium text-background"
              >
                See selected work
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white transition group-hover:rotate-[-45deg]">
                  <ArrowDownRight className="h-4 w-4" />
                </span>
              </a>
              <ResumeButton variant="outline" className="!py-3.5">
                Resume
              </ResumeButton>
            </div>
          </div>

          <Showcase />
        </div>
      </div>

      <div className="mt-16 overflow-hidden bg-ink py-5 text-background" aria-hidden>
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <ul key={n} className="flex shrink-0 items-center">
              {words.map((w) => (
                <li key={w + n} className="flex items-center text-2xl font-medium tracking-tight">
                  <span className="px-6">{w}</span>
                  <span className="serif text-accent">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
