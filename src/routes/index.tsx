import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Download, Mail, Linkedin } from "lucide-react";
import { caseStudies, experience, profile, sideProject, skillGroups } from "@/data/portfolio";

const title = `${profile.name} — ${profile.title}`;
const description =
  "Product Manager in Berlin with a design background. Case studies, roles and impact across AI products, logistics tools and B2B self-serve funnels.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
      <span className="text-primary">{index}</span>
      <span className="h-px w-8 bg-border" />
      <span>{children}</span>
    </div>
  );
}

function Index() {
  return (
    <main>
      <section className="bg-grid border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14">
          <img
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width={640}
            height={640}
            className="size-28 rounded-md border border-border object-cover sm:size-36 lg:col-start-2 lg:row-start-1 lg:mt-12 lg:size-64 xl:size-72"
          />
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              {profile.location} · {profile.availability}
            </p>
            <h1 className="mt-6 max-w-4xl font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-[3.5rem] xl:text-7xl">
              {profile.tagline}
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.intro}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/"
                hash="work"
                className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                See case studies
                <ArrowUpRight className="size-4" />
              </Link>
              <Link
                to="/"
                hash="contact"
                className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
              >
                Get in touch
              </Link>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
              >
                <Download className="size-4" />
                Download CV
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-20 border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <SectionLabel index="01">Case studies</SectionLabel>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-medium tracking-tight sm:text-4xl">
            Selected work, with the role I played and what changed.
          </h2>
          <div className="mt-12 grid gap-4">
            {caseStudies.map((study, i) => (
              <Link
                key={study.slug}
                to="/work/$slug"
                params={{ slug: study.slug }}
                target="_blank"
                rel="noreferrer"
                className="group grid gap-6 rounded-md border border-border bg-card p-6 transition-colors hover:border-primary/60 sm:p-8 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-10"
              >
                <div className="flex items-center gap-4 lg:flex-col lg:gap-3">
                  <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white">
                    <img
                      src={study.logo}
                      alt={`${study.company} logo`}
                      className="size-full object-contain"
                      loading="lazy"
                    />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs text-muted-foreground">
                    {study.company} · {study.role} · {study.period}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-medium tracking-tight transition-colors group-hover:text-primary sm:text-2xl">
                    {study.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {study.summary}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {study.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-sm border border-border px-2 py-1 font-mono text-[11px] text-muted-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-end justify-between gap-6 border-t border-border pt-5 lg:block lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 lg:text-right">
                  <div>
                    <p className="font-mono text-3xl font-medium text-primary sm:text-4xl">
                      {study.headline.value}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">{study.headline.label}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors group-hover:text-primary lg:mt-6">
                    Read case study
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-20 border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <SectionLabel index="02">Experience</SectionLabel>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-medium tracking-tight sm:text-4xl">
            Where I've worked and what I was responsible for.
          </h2>
          <ol className="mt-12 divide-y divide-border border-y border-border">
            {experience.map((role) => {
              const layout = "grid gap-4 py-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10";
              const content = (
                <>
                  <div className="font-mono text-xs text-muted-foreground">
                    <p className="text-foreground">{role.period}</p>
                    {role.caseStudySlug ? (
                      <p className="mt-3 inline-flex items-center gap-1 transition-colors group-hover:text-primary">
                        Read case study
                        <ArrowUpRight className="size-3.5" />
                      </p>
                    ) : null}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-medium tracking-tight transition-colors group-hover:text-primary">
                      {role.title} <span className="text-muted-foreground">· {role.company}</span>
                    </h3>
                    <ul className="mt-4 space-y-2 text-sm">
                      {role.highlights.map((item) => (
                        <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                          <span className="mt-2 size-1.5 rounded-full bg-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              );
              return (
                <li key={`${role.company}-${role.title}`}>
                  {role.caseStudySlug ? (
                    <Link
                      to="/work/$slug"
                      params={{ slug: role.caseStudySlug }}
                      target="_blank"
                      rel="noreferrer"
                      className={`group -mx-4 rounded-md px-4 transition-colors hover:bg-card ${layout}`}
                    >
                      {content}
                    </Link>
                  ) : (
                    <div className={layout}>{content}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section id="skills" className="scroll-mt-20 border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <SectionLabel index="03">Skills</SectionLabel>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-medium tracking-tight sm:text-4xl">
            Skills and languages.
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group) => (
              <div key={group.name} className="bg-card p-6">
                <h3 className="font-mono text-xs uppercase tracking-widest text-primary">
                  {group.name}
                </h3>
                <ul className="mt-5 space-y-2 text-sm">
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-4 rounded-md border border-border bg-card p-6 sm:p-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
            <div className="font-mono text-xs text-muted-foreground">
              <p className="uppercase tracking-widest text-primary">Side project</p>
              <p className="mt-3">{sideProject.period}</p>
            </div>
            <div className="min-w-0">
              <h3 className="font-display text-xl font-medium tracking-tight">
                {sideProject.name}{" "}
                <span className="text-muted-foreground">· {sideProject.kind}</span>
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {sideProject.description}
              </p>
              <a
                href={sideProject.url}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-primary hover:underline"
              >
                {sideProject.linkLabel}
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 bg-grid">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionLabel index="04">Contact</SectionLabel>
          <h2 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
            Hiring a Product Manager? Let's talk.
          </h2>
          <p className="mt-6 max-w-xl text-muted-foreground">
            {profile.availability}. Based in {profile.location}.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Mail className="size-4" />
              {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
            >
              <Linkedin className="size-4" />
              LinkedIn
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
            >
              <Download className="size-4" />
              Download CV
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
