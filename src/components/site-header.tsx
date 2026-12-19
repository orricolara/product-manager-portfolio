import { Link } from "@tanstack/react-router";
import { profile } from "@/data/portfolio";

const links = [
  { hash: "work", label: "Case studies" },
  { hash: "experience", label: "Experience" },
  { hash: "skills", label: "Skills" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 sm:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-sm bg-primary font-mono text-xs font-semibold text-primary-foreground">
            {profile.initials}
          </span>
          <span className="truncate font-display text-sm font-medium tracking-tight">
            {profile.name}
          </span>
        </Link>
        <nav className="flex items-center gap-1 font-mono text-xs sm:gap-2">
          {links.map((link) => (
            <Link
              key={link.hash}
              to="/"
              hash={link.hash}
              className="hidden rounded-sm px-3 py-2 text-muted-foreground transition-colors hover:text-foreground sm:block"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/"
            hash="contact"
            className="rounded-sm border border-primary/40 px-3 py-2 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
