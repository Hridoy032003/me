import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

// Shared header for every home page section: eyebrow, title and a short intro
export function SectionHeading({ eyebrow, title, accent, children }: { eyebrow: string; title: string; accent: string; children?: ReactNode }) {
  return (
    <Reveal className="grid gap-6 border-t border-line pt-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
      <div>
        <p className="label inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {eyebrow}
        </p>
        <h2 className="display mt-5 text-[clamp(2.5rem,5.8vw,4.75rem)]">
          {title} <span className="serif text-accent">{accent}</span>
        </h2>
      </div>
      {children && <div className="max-w-md text-lg leading-snug text-muted lg:justify-self-end">{children}</div>}
    </Reveal>
  );
}
