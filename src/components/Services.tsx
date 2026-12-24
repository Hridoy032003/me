import { Gauge, Layers, LayoutDashboard, Megaphone, Search, Server } from "lucide-react";
import { services } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons = [Layers, Server, LayoutDashboard, Gauge, Search, Megaphone];

// Bento layout: wide and narrow cards alternate, the first one is dark
const spans = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3"];

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-24 sm:px-6 sm:pb-32">
      <SectionHeading eyebrow="Services" title="What I" accent="do">
        From the first database table to the last pixel, and keeping it fast once it is live. Then helping customers find it.
      </SectionHeading>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {services.map((s, i) => {
          const Icon = icons[i % icons.length];
          const dark = i === 0;
          return (
            <Reveal key={s.title} delay={(i % 2) * 0.08} className={spans[i % spans.length]}>
              <article
                className={`group flex h-full flex-col rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 sm:p-8 ${
                  dark ? "border-ink bg-ink text-background" : "border-line bg-white/50 hover:border-foreground/30 hover:bg-white/80"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl transition group-hover:bg-accent group-hover:text-white ${
                      dark ? "bg-background/10" : "bg-foreground/5"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className={`label ${dark ? "text-background/40" : "text-muted"}`}>0{i + 1}</span>
                </div>
                <h3 className="mt-10 text-2xl font-semibold tracking-tight sm:text-3xl">{s.title}</h3>
                <p className={`mt-3 max-w-md leading-relaxed ${dark ? "text-background/60" : "text-muted"}`}>{s.text}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-7">
                  {s.tags.map((t) => (
                    <li key={t} className={`rounded-full px-3 py-1 text-xs font-medium ${dark ? "bg-background/10" : "bg-foreground/5"}`}>
                      {t}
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
