import { profile } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span>
          {profile.name} · {profile.title}
        </span>
        <span>
          {profile.location} · {profile.availability}
        </span>
      </div>
    </footer>
  );
}
