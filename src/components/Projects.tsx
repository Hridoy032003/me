"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "./icons";
import { Modal } from "./Modal";
import { projects, type Project } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

// Colour backdrop with a browser window showing the project (screenshot or placeholder UI)
function Cover({ project, className = "" }: { project: Project; className?: string }) {
  const url = project.product ?? project.live;
  const host = url ? new URL(url).host : "private project";
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: project.color }}>
      <div className="absolute inset-x-[8%] bottom-0 top-[14%] flex flex-col overflow-hidden rounded-t-xl bg-background shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] transition-transform duration-700 ease-out group-hover:-translate-y-2">
        <div className="flex shrink-0 items-center gap-3 border-b border-line px-3 py-2 sm:px-4 sm:py-2.5">
          <span className="flex gap-1.5" aria-hidden>
            <i className="h-2 w-2 rounded-full bg-foreground/15 sm:h-2.5 sm:w-2.5" />
            <i className="h-2 w-2 rounded-full bg-foreground/15 sm:h-2.5 sm:w-2.5" />
            <i className="h-2 w-2 rounded-full bg-foreground/15 sm:h-2.5 sm:w-2.5" />
          </span>
          <span className="mx-auto w-3/5 truncate rounded-md bg-foreground/5 px-3 py-1 text-center font-mono text-[10px] text-muted">
            {host}
          </span>
          <span className="w-8 sm:w-[42px]" aria-hidden />
        </div>
        <div className="relative flex-1 @container">
          {project.image ? (
            <Image src={project.image} alt={project.title} fill className="object-cover object-top" sizes="(min-width: 768px) 50vw, 100vw" />
          ) : (
            <div className="space-y-2.5 p-4 sm:space-y-3 sm:p-5" aria-hidden>
              <div className="h-2.5 w-1/4 rounded-full bg-foreground/10" />
              <div className="h-5 w-3/4 rounded-md bg-foreground/90 sm:h-7" />
              <div className="h-5 w-1/2 rounded-md bg-foreground/90 sm:h-7" />
              <div className="h-2 w-2/3 rounded-full bg-foreground/10" />
              <div className="flex gap-2 pt-1">
                <div className="h-7 w-20 rounded-full sm:h-8 sm:w-24" style={{ background: project.color }} />
                <div className="h-7 w-16 rounded-full border border-line sm:h-8 sm:w-20" />
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1">
                {[0, 1, 2].map((n) => (
                  <div key={n} className="h-12 rounded-lg bg-foreground/5 sm:h-16" />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// A featured card spans the full row, with the preview beside the text on wide screens
function ProjectCard({ project, index, featured, onOpen }: { project: Project; index: number; featured: boolean; onOpen: () => void }) {
  const url = project.product ?? project.live;
  return (
    <button
      onClick={onOpen}
      aria-label={`Open ${project.title}`}
      className={`group flex h-full w-full flex-col rounded-3xl border border-line bg-white/50 p-3 text-left transition duration-300 hover:-translate-y-1 hover:border-foreground/30 hover:bg-white/80 hover:shadow-[0_24px_50px_-24px_rgba(17,17,17,0.35)] ${featured ? "lg:flex-row lg:items-stretch" : ""}`}
    >
      <Cover project={project} className={`aspect-[16/11] rounded-2xl ${featured ? "lg:w-[60%] lg:shrink-0" : ""}`} />
      <div className={`flex flex-1 flex-col px-3 pb-3 pt-5 ${featured ? "lg:justify-center lg:px-9" : ""}`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="label text-muted">0{index + 1}{featured ? " · Featured" : ""}{project.year ? ` · ${project.year}` : ""}</p>
            <h3 className={`mt-2 text-2xl font-semibold tracking-tight ${featured ? "lg:text-5xl" : ""}`}>{project.title}</h3>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line transition duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
        <p className="mt-3 text-muted">{featured ? project.description : project.summary}</p>
        {url && <p className="mt-3 truncate font-mono text-xs text-foreground/70">{new URL(url).host}</p>}
        <ul className={`flex flex-wrap gap-2 pt-6 ${featured ? "" : "mt-auto"}`}>
          {project.tags.map((t) => (
            <li key={t} className="rounded-full bg-foreground/5 px-3 py-1 text-xs font-medium">{t}</li>
          ))}
        </ul>
      </div>
    </button>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <Modal label={project.title} onClose={onClose}>
      <div className="overflow-y-auto">
        <Cover project={project} className="aspect-[16/8] min-h-56" />
        <div className="grid gap-10 p-6 sm:p-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="label text-muted">{project.year ? `${project.year} — ` : ""}{project.role}</p>
            <h3 className="display mt-3 text-4xl sm:text-5xl">{project.title}</h3>
            <p className="mt-6 text-lg leading-relaxed text-muted">{project.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.product && (
                <a
                  href={project.product}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:bg-accent"
                >
                  Visit {new URL(project.product).host} <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition ${
                    project.product ? "border border-foreground/30 hover:bg-foreground hover:text-background" : "bg-foreground text-background hover:bg-accent"
                  }`}
                >
                  {project.product ? new URL(project.live).host : "Visit live site"} <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-foreground/30 px-6 py-3 text-sm font-medium transition hover:bg-foreground hover:text-background"
                >
                  <FaGithub className="h-4 w-4" /> Source
                </a>
              )}
            </div>
          </div>
          <div className="space-y-8">
            <div>
              <p className="label text-muted">Highlights</p>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {project.highlights.map((h) => (
                  <li key={h} className="py-3 text-sm">{h}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label text-muted">Stack</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <li key={t} className="rounded-full bg-foreground/5 px-3 py-1 text-xs font-medium">{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <section id="projects" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading eyebrow={`${String(projects.length).padStart(2, "0")} projects`} title="Selected" accent="work">
        Products I have designed, built and put online. Open any card for the details.
      </SectionHeading>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.slug} className={`h-full ${i === 0 && projects.length % 2 === 1 ? "md:col-span-2" : ""}`}>
            <ProjectCard project={p} index={i} featured={i === 0 && projects.length % 2 === 1} onOpen={() => setActive(p)} />
          </Reveal>
        ))}
      </div>

      <AnimatePresence>{active && <ProjectModal project={active} onClose={close} />}</AnimatePresence>
    </section>
  );
}
