import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getAdjacentCaseStudies, getCaseStudy, profile } from "@/data/portfolio";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const study = getCaseStudy(params.slug);
    if (!study) throw notFound();
    return { study };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: `Case study — ${profile.name}` }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.study.title} — ${profile.name}`;
    const description = loaderData.study.summary;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CaseStudyPage,
  notFoundComponent: CaseStudyNotFound,
  errorComponent: CaseStudyError,
});

function CaseStudyNotFound() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-28 sm:px-8">
      <h1 className="font-display text-3xl font-medium tracking-tight">Case study not found</h1>
      <p className="mt-3 text-muted-foreground">This case study doesn't exist or has moved.</p>
      <Link to="/" hash="work" className="mt-8 inline-flex items-center gap-2 text-primary">
        <ArrowLeft className="size-4" />
        All case studies
      </Link>
    </main>
  );
}

function CaseStudyError() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-28 sm:px-8">
      <h1 className="font-display text-3xl font-medium tracking-tight">
        This case study didn't load
      </h1>
      <Link to="/" hash="work" className="mt-8 inline-flex items-center gap-2 text-primary">
        <ArrowLeft className="size-4" />
        All case studies
      </Link>
    </main>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-border py-10 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
      <h2 className="font-mono text-xs uppercase tracking-widest text-primary">{label}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function CaseStudyPage() {
  const { study } = Route.useLoaderData();
  const adjacent = getAdjacentCaseStudies(study.slug);

  return (
    <main>
      <header className="bg-grid border-b border-border">
        <div className="mx-auto max-w-5xl px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16">
          <Link
            to="/"
            hash="work"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-3.5" />
            All case studies
          </Link>
          <p className="mt-10 font-mono text-xs uppercase tracking-widest text-primary">
            {study.company} · {study.period}
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl">
            {study.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {study.summary}
          </p>
          <dl className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3">
            {study.impact.map((metric) => (
              <div key={metric.label} className="bg-card p-6">
                <dd className="font-mono text-3xl font-medium text-primary">{metric.value}</dd>
                <dt className="mt-2 text-sm text-muted-foreground">{metric.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-6 sm:px-8">
        <Block label="The problem">
          <div className="max-w-2xl space-y-4 leading-relaxed">
            {study.problem.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Block>

        <Block label="My role">
          <p className="font-display text-xl font-medium tracking-tight">{study.role}</p>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed">
            {study.responsibilities.map((item) => (
              <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                <span className="mt-2 size-1.5 rounded-full bg-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block label="Scope">
          <p className="max-w-2xl leading-relaxed text-muted-foreground">{study.scope}</p>
        </Block>

        <Block label="Strategy & trade-offs">
          <p className="max-w-2xl text-lg leading-relaxed">{study.strategy}</p>
          <ol className="mt-8 grid gap-px overflow-hidden rounded-md border border-border bg-border">
            {study.tradeoffs.map((tradeoff, index) => (
              <li
                key={tradeoff.title}
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 bg-card p-6"
              >
                <span className="font-mono text-sm text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-medium tracking-tight">
                    {tradeoff.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {tradeoff.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Block>

        <Block label="Impact">
          <ul className="space-y-4">
            {study.outcomes.map((item) => (
              <li
                key={item}
                className="max-w-2xl border-l-2 border-primary pl-5 text-lg leading-relaxed"
              >
                {item}
              </li>
            ))}
          </ul>
        </Block>
      </div>

      {adjacent ? (
        <nav aria-label="Case studies" className="border-t border-border">
          <div className="mx-auto grid max-w-5xl gap-px bg-border sm:grid-cols-2">
            <Link
              to="/work/$slug"
              params={{ slug: adjacent.previous.slug }}
              className="group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 bg-background px-5 py-10 sm:px-8 sm:py-12"
            >
              <ArrowLeft className="size-6 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Previous · {adjacent.previous.company}
                </p>
                <p className="mt-3 font-display text-lg font-medium tracking-tight transition-colors group-hover:text-primary sm:text-xl">
                  {adjacent.previous.title}
                </p>
              </div>
            </Link>
            <Link
              to="/work/$slug"
              params={{ slug: adjacent.next.slug }}
              className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-5 bg-background px-5 py-10 sm:px-8 sm:py-12 sm:text-right"
            >
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Next · {adjacent.next.company}
                </p>
                <p className="mt-3 font-display text-lg font-medium tracking-tight transition-colors group-hover:text-primary sm:text-xl">
                  {adjacent.next.title}
                </p>
              </div>
              <ArrowRight className="size-6 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
            </Link>
          </div>
        </nav>
      ) : null}
    </main>
  );
}
