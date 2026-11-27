import { GraduationCap } from "lucide-react";
import { education, experience } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { ResumeButton } from "./ResumeButton";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-24 sm:px-6 sm:pb-32">
      <SectionHeading eyebrow="Experience" title="Where I've" accent="worked">
        <p>Production work across telehealth and consumer web products.</p>
        <ResumeButton variant="outline" className="mt-5">Full resume</ResumeButton>
      </SectionHeading>

      <ol className="mt-12 space-y-4">
        {experience.map((job) => {
          const current = job.period.includes("Present");
          return (
            <li key={job.company}>
              <Reveal>
                <article className="grid gap-8 rounded-3xl border border-line bg-white/50 p-6 transition duration-300 hover:border-foreground/30 hover:bg-white/80 sm:p-9 lg:grid-cols-[17rem_1fr] lg:gap-12">
                  <header className="flex flex-col items-start">
                    {current && (
                      <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Current
                      </span>
                    )}
                    <h3 className="text-3xl font-semibold tracking-tight">{job.company.replace(" Technologies Pvt. Ltd.", "")}</h3>
                    <p className="mt-1 font-medium">{job.role}</p>
                    <p className="label mt-4 text-muted">{job.period}</p>
                    {job.location && <p className="mt-1 text-sm text-muted">{job.location}</p>}
                  </header>

                  <div>
                    {job.metrics && (
                      <dl className="mb-7 grid grid-cols-3 divide-x divide-background/15 rounded-2xl bg-ink py-5 text-background">
                        {job.metrics.map((m) => (
                          <div key={m.label} className="flex flex-col px-3 sm:px-6">
                            <dt className="order-2 mt-2 text-xs leading-snug text-background/60">{m.label}</dt>
                            <dd className="display text-3xl sm:text-4xl">{m.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <ul className="space-y-3">
                      {job.points.map((pt) => (
                        <li key={pt} className="flex gap-3 leading-relaxed text-foreground/80">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    {job.stack.length > 0 && (
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {job.stack.map((t) => (
                          <li key={t} className="rounded-full border border-line bg-background px-3 py-1 text-xs font-medium">{t}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <ul className="mt-4 space-y-4">
        {education.map((e) => (
          <li key={e.degree}>
            <Reveal className="flex flex-wrap items-center gap-5 rounded-3xl border border-dashed border-foreground/25 p-6 sm:px-9">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-foreground/5">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1 basis-56">
                <p className="font-semibold">{e.degree}</p>
                <p className="text-sm text-muted">{e.school}</p>
              </div>
              <p className="label text-muted">{e.period}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
