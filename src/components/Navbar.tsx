import Link from "next/link";
import { profile } from "@/data/portfolio";
import { ResumeButton } from "./ResumeButton";

const links = [
  { href: "/#projects", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-background/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-base font-semibold tracking-tight">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          {profile.name}
        </Link>

        <ul className="hidden items-center md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="rounded-full px-4 py-2 text-sm text-muted transition hover:bg-foreground/5 hover:text-foreground">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ResumeButton variant="outline" className="!px-4 !py-2">
            Resume
          </ResumeButton>
          <Link
            href="/contact"
            className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition hover:bg-accent sm:px-5"
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
