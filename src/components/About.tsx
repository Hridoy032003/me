import { profile, skills, stats } from "@/data/portfolio";
import { Code2, Database, FlaskConical, Megaphone, MonitorSmartphone, Rocket, Server, Wrench } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-24 sm:px-6 sm:pb-32">
      <SectionHeading eyebrow="About me" title="Beyond the" accent="interface" />

      <div className="mt-12 grid gap-4 lg:grid-cols-[2fr_1fr]">
        <Reveal className="rounded-3xl border border-line bg-white/50 p-7 sm:p-12">
          <p className="display text-[clamp(1.8rem,3.4vw,3rem)] !leading-[1.12] !tracking-[-0.03em]">
            I build scalable web applications, from <span className="serif text-accent">responsive interfaces</span> to the
            APIs and databases behind them.
          </p>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">{profile.about}</p>
        </Reveal>

        <dl className="grid grid-cols-3 gap-4 lg:grid-cols-1">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="h-full">
              <div
                className={`flex h-full flex-col justify-center rounded-3xl p-4 sm:p-7 ${
                  i === 0 ? "bg-accent text-white" : "border border-line bg-white/50"
                }`}
              >
                <dt className={`order-2 mt-2 text-xs sm:text-sm ${i === 0 ? "text-white/80" : "text-muted"}`}>{s.label}</dt>
                <dd className="display text-4xl sm:text-6xl">{s.value}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

// Same order as the groups in the data file
const skillIcons = [Code2, MonitorSmartphone, Server, Database, FlaskConical, Rocket, Megaphone, Wrench];

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-24 sm:px-6 sm:pb-32">
      <SectionHeading eyebrow="Skills" title="My" accent="toolkit">
        The languages, frameworks and tools I use to build, test, ship and promote.
      </SectionHeading>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => {
          const Icon = skillIcons[i % skillIcons.length];
          // The last card fills the rest of its row so the grid has no gap
          const last = i === skills.length - 1;
          return (
            <Reveal key={s.group} delay={(i % 3) * 0.06} className={last ? "lg:col-span-2" : ""}>
              <article className="group h-full rounded-3xl border border-line bg-white/50 p-6 transition duration-300 hover:border-foreground/30 hover:bg-white/80 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-background transition group-hover:bg-accent">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-xl font-semibold tracking-tight">{s.group}</h3>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <li key={item} className="rounded-full border border-line bg-background px-3.5 py-1.5 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
