import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";

const links = [
  { href: "/#projects", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
];

const socials = [
  { href: profile.socials.linkedin, label: "LinkedIn", external: true },
  { href: `mailto:${profile.email}`, label: "Email", external: false },
];

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-7xl px-4 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-8 border-t border-line py-10">
        <div>
          <p className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" /> {profile.name}
          </p>
          <p className="mt-2 text-sm text-muted">{profile.role} · {profile.location}</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-sm text-muted transition hover:text-accent">{l.label}</Link>
            </li>
          ))}
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} {...(s.external ? { target: "_blank", rel: "noreferrer" } : {})} className="text-sm text-muted transition hover:text-accent">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-line py-6">
        <p className="text-sm text-muted">© 2026 {profile.name}</p>
        <a href="#" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent">
          Back to top <ArrowUp className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
