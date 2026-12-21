// All portfolio content lives here. Pages render from this file only.
// Source: the owner's resume, plus the problem and trade-off narratives she approved.
// Do not add facts or numbers she has not provided or approved.

export type Metric = { value: string; label: string };

export type CaseStudy = {
  slug: string;
  title: string;
  company: string;
  // Company logo, served from public/logos.
  logo: string;
  period: string;
  role: string;
  summary: string;
  headline: Metric;
  tags: string[];
  scope: string;
  responsibilities: string[];
  outcomes: string[];
  impact: Metric[];
  // The situation before the work started, one paragraph per entry.
  problem: string[];
  strategy: string;
  tradeoffs: { title: string; detail: string }[];
};

export type Role = {
  title: string;
  company: string;
  period: string;
  highlights: string[];
  // Slug of the case study this role opens, when it has one.
  caseStudySlug?: string;
};

export const profile = {
  name: "Lara Orrico",
  initials: "LO",
  title: "Product Manager",
  tagline: "Product Manager with a design background, building AI products and self-serve tools.",
  intro:
    "I've worked in startups, scale-ups and big corporates across Milan and Berlin for over 10 years. That mix of backgrounds and domains gives me a holistic, user-centric approach to software and product development.",
  location: "Berlin, Germany",
  availability: "Open to Product Manager roles",
  email: "orricolara@gmail.com",
  linkedin: "https://www.linkedin.com/in/laraorrico",
  resumeUrl: "/Lara-Orrico-Resume.pdf",
  photo: "/lara-orrico.jpg",
};

// Newest first.
export const caseStudies: CaseStudy[] = [
  {
    slug: "ai-productivity-freelance",
    title: "Improving sign-up and conversion funnels with AI",
    company: "Freelance @ Malt",
    logo: "/logos/malt.png",
    period: "May 2026 – Present",
    role: "Product Manager, AI Productivity",
    summary:
      "I help solo entrepreneurs and early-stage startups improve their sign-up and conversion funnels by auditing workflows, spotting gaps and integrating AI.",
    headline: { value: "AI", label: "agentic funnel analysis" },
    tags: ["AI", "Startups", "Conversion"],
    scope:
      "Freelance work with solo entrepreneurs and early-stage startups on their sign-up and conversion funnels, from the first audit to measuring the effect of each change.",
    responsibilities: [
      "Audit workflows, spot gaps and integrate AI where it helps",
      "Build agentic workflows that analyse drop-off, with human-in-the-loop review and approval",
      "Set up tracking and KPI dashboards for conversion, activation, drop-off and guardrails",
    ],
    outcomes: [
      "Every change is measured before and after against conversion, activation, drop-off and guardrail KPIs",
      "Drop-off analysis runs through agentic workflows, with a person reviewing and approving the results",
    ],
    impact: [
      { value: "Startups", label: "and solo entrepreneurs: sign-up and conversion funnels" },
      { value: "Agentic", label: "drop-off analysis workflows" },
      { value: "Before / after", label: "KPI tracking on every change" },
    ],
    problem: [
      "Onboarding funnels at early-stage startups frequently suffer from silent drop-offs due to complex qualification forms, mismatched buyer expectations and fragmented analytics.",
      "Traditional funnel audits require weeks of manual data pulling, session replay reviews and guesswork, by which time market dynamics and user behaviour have already shifted.",
    ],
    strategy:
      "Rather than relying on sporadic manual audits or black-box automated scripts, I built semi-autonomous agentic workflows that continuously inspect user friction points.",
    tradeoffs: [
      {
        title: "Human-in-the-loop validation",
        detail:
          "Instead of letting agents push untested live UI tweaks, workflows surface synthesised drop-off hypotheses with recommended variants for human review and sign-off.",
      },
      {
        title: "Rigorous pre/post measurement",
        detail:
          "Every AI-driven intervention is paired with baseline and post-launch KPI tracking (activation, drop-off, guardrails), so each change is backed by data rather than deploying AI for its own sake.",
      },
      {
        title: "Low-overhead tooling (n8n and LLM APIs)",
        detail:
          "Prioritised lightweight, embeddable agentic pipelines that integrate directly into existing client stacks without requiring heavy infrastructure migrations.",
      },
    ],
  },
  {
    slug: "courier-scheduling",
    title: "Automating courier forecasting and shift planning in 14 countries",
    company: "Just Eat Takeaway",
    logo: "/logos/just-eat-takeaway.png",
    period: "Feb 2024 – Apr 2026",
    role: "Product Manager, Courier Scheduling",
    summary:
      "I owned three internal tools for courier logistics and operations, covering the journey from demand forecasting to shift planning.",
    headline: { value: "80%", label: "automation rate reached" },
    tags: ["Logistics", "Internal tools", "Automation"],
    scope:
      "Three internal tools for courier logistics and operations: the Forecasting Tool, the Shift Planning Tool and the City Configurator. Together they cover the journey from demand forecasting to shift planning in 14 European countries.",
    responsibilities: [
      "Owned the Forecasting Tool, the Shift Planning Tool and the City Configurator",
      "Accountable for over- and understaffing, idle time and courier utilisation KPIs",
      "Partnered with Courier HR to turn country-specific compliance rules into product logic",
      "Worked with integration teams to connect the tools to Salesforce and the absence system",
    ],
    outcomes: [
      "Improved the forecasting and planning automation rate to reach the 80% target",
      "Increased courier utilisation by one extra delivery per shift",
    ],
    impact: [
      { value: "80%", label: "forecasting and planning automation, target reached" },
      { value: "+1", label: "delivery per courier shift" },
      { value: "14", label: "European countries" },
    ],
    problem: [
      "Operating across 14 European markets meant managing thousands of couriers under wildly differing country-specific labour laws, union agreements and localised demand patterns.",
      "Shift planners and city operations managers were spending hundreds of manual hours every week reconciling spreadsheets, absence data and static forecasts. This manual process led to frequent overstaffing during quiet windows (driving up idle labour costs) and understaffing during peak demand spikes (hurting delivery times and customer satisfaction).",
    ],
    strategy:
      "Rather than attempting to build one monolithic automated scheduler for all 14 countries, I decoupled the operational suite into three specialised tools: Forecasting, Shift Planning and the City Configurator.",
    tradeoffs: [
      {
        title: "Configuration over hardcoding",
        detail:
          "Instead of building custom logic per country, we built the City Configurator with Courier HR. This empowered local operations teams to maintain their own compliance guardrails and absence rules across all 14 markets without requiring continuous engineering releases.",
      },
      {
        title: "Human-in-the-loop vs. full black-box automation",
        detail:
          "Total automation met initial resistance from seasoned city dispatchers. We intentionally designed the tools to present automated shift suggestions with transparent confidence scoring and manual override options, establishing dispatcher trust before locking in automated bulk scheduling.",
      },
      {
        title: "Deep systems integration first",
        detail:
          "Prioritised bi-directional synchronisation with Salesforce and internal absence systems early, ensuring automation was fuelled by clean, real-time worker availability.",
      },
    ],
  },
  {
    slug: "fixed-shifts",
    title: "Fixed Shifts: making courier schedules predictable",
    company: "Just Eat Takeaway",
    logo: "/logos/just-eat-takeaway.png",
    period: "2024 – 2026",
    role: "Product Manager, Courier Scheduling",
    summary:
      "I built fixed shifts into our planning tool with Courier HR, moving most of the courier fleet onto stable, compliant schedules.",
    headline: { value: "70–75%", label: "of couriers on fixed shifts, up from 20%" },
    tags: ["Logistics", "Compliance", "Rollout"],
    scope:
      "Fixed Shifts, offered to couriers as a contract option. Courier HR and Ops owned the contract offer, recruiting, hiring and day-to-day operations. I owned the product side in the Shift Planning Tool, working with Courier HR, Ops and integration teams.",
    responsibilities: [
      "Built fixed-shift templates in the Shift Planning Tool",
      "Designed recurring patterns that enforce labour rules, such as a maximum of 2 Sundays a month",
      "Integrated with Salesforce so contract data sets each courier's fixed shifts",
      "Owned the rollout, the onboarding flow and training for HR and Ops",
    ],
    outcomes: [
      "Couriers on fixed shifts grew from 20% to 70–75% globally",
      "Together with forecasting automation, courier utilisation rose by one extra delivery per shift",
      "Over- and understaffing went down",
    ],
    impact: [
      { value: "20% → 70–75%", label: "couriers on fixed shifts, globally" },
      { value: "+1", label: "delivery per shift, together with forecasting automation" },
      { value: "Max 2", label: "Sundays a month, enforced automatically by the tool" },
    ],
    problem: [
      "Couriers submitted new availability every week, and the shift plan was built mainly on it. The result was recurring over- and understaffing against forecast demand, and high no-show rates.",
      "With each courier hour costing roughly €16–18 fully loaded (an estimate for Germany), small staffing errors added up across cities.",
    ],
    strategy:
      "Rather than changing only the tool, we changed the employee process first: Fixed Shifts became a contract option, and I built it into the Shift Planning Tool as recurring templates with labour rules checked automatically. We piloted in Germany, then rolled out to mid-size markets where impact was measurable, then to the remaining countries once results held up.",
    tradeoffs: [
      {
        title: "Courier flexibility vs. planning predictability",
        detail:
          "Couriers value choosing when they work, week by week; the business needs stable coverage that matches forecast demand. We made fixed shifts optional but incentivised at the hiring stage, so new couriers chose them and existing couriers kept their flexibility.",
      },
      {
        title: "Compliance as product logic",
        detail:
          "Labour rules were built into the shift patterns instead of being left to manual checks. A shift that would break a rule, such as a courier's 3rd Sunday in a month, is blocked until a planner reassigns it.",
      },
      {
        title: "Phase by measurability",
        detail:
          "We started with a pilot in Germany to validate the shift logic, compliance patterns and HR process end to end, then moved to mid-size markets with enough order volume to measure impact before the wider rollout.",
      },
    ],
  },
  {
    slug: "ai-3d-configurators",
    title: "Taking an LLM-based furniture configurator from zero to paying pilots",
    company: "Salsita Software",
    logo: "/logos/salsita.png",
    period: "Nov 2022 – Nov 2023",
    role: "Product Manager, AI-powered 3D Configurators",
    summary:
      "I led 0-to-1 product work on LLM-based Conversational Configurators for high-end furniture e-commerce.",
    headline: { value: "3", label: "paying B2B pilot clients" },
    tags: ["AI", "0→1", "E-commerce"],
    scope:
      "LLM-based Conversational Configurators for high-end furniture e-commerce, serving both end users and manufacturers of complex, highly customised products.",
    responsibilities: [
      "Led the 0-to-1 product work",
      "Set the product vision, strategy, OKRs and roadmap with the CEO",
      "Led a team of 1 product designer, 2 front-end and 3 back-end developers",
    ],
    outcomes: [
      "Shipped an MVP",
      "Ran pilots with 3 paying B2B clients in France, the US and Germany",
    ],
    impact: [
      { value: "0→1", label: "from vision to shipped MVP" },
      { value: "3", label: "paying B2B pilot clients" },
      { value: "3", label: "markets: France, the US and Germany" },
    ],
    problem: [
      "High-end furniture e-commerce involves highly complex, customisable products (materials, dimensions, modular configurations) with millions of possible SKU permutations.",
      "Traditional 3D configurators relied on rigid, click-heavy parametric menus that overwhelmed buyers, resulting in high funnel abandonment. On the manufacturer side, maintaining rule engines for complex custom catalogues required heavy manual engineering for every new product line.",
    ],
    strategy:
      "As the 0-to-1 PM partnering directly with the CEO, I led the concept from initial vision to paying B2B pilots in France, Germany and the US.",
    tradeoffs: [
      {
        title: "Conversational guidance vs. raw form fillers",
        detail:
          "Introduced an LLM-driven natural language assistant that translates loose customer intent (“I need a modular sofa for a narrow apartment with pet-friendly fabric”) into valid 3D parametric constraints.",
      },
      {
        title: "Strict guardrails over hallucinatory freedom",
        detail:
          "Furniture manufacturers cannot sell non-producible configurations. We constrained the LLM to only query validated design rules and catalogue APIs, completely eliminating invalid permutations.",
      },
      {
        title: "Targeting high-value pilot markets early",
        detail:
          "Focused discovery and pilot recruitment on bespoke manufacturers in three distinct markets (France, the US and Germany) to validate cross-border willingness to pay before scaling product complexity.",
      },
    ],
  },
  {
    slug: "automated-sales-tool",
    title: "Building a self-serve sales tool that onboarded 100% of SMEs",
    company: "Urban Sports Club",
    logo: "/logos/urban-sports-club.svg",
    period: "Oct 2021 – Nov 2022",
    role: "Product Manager, Automated Sales Tool & B2B Corporate Offers Configurators",
    summary:
      "I built the Automated Sales Tool from scratch, enabling self-serve onboarding on the company sign-up funnel for B2B Corporate Offers.",
    headline: { value: "100%", label: "of SMEs onboarded self-serve" },
    tags: ["B2B", "Self-serve", "Sign-up funnel"],
    scope:
      "The Automated Sales Tool (AST) and the B2B Corporate Offers Configurators: self-serve onboarding on the company sign-up funnel for B2B Corporate Offers.",
    responsibilities: [
      "Built the Automated Sales Tool from scratch",
      "Ran usability tests with the sales team",
      "Collaborated with Sales and Marketing",
    ],
    outcomes: [
      "100% of SMEs (0–50 employees) onboarded through the AST without any sales interaction",
      "Sales agents were freed to focus on larger companies",
    ],
    impact: [
      { value: "100%", label: "of SMEs onboarded through the AST" },
      { value: "0", label: "sales interactions needed for SMEs" },
      { value: "0–50", label: "employees: the company size served self-serve" },
    ],
    problem: [
      "Urban Sports Club's B2B corporate fitness programme was experiencing explosive inbound interest, but every inbound lead, from a 10-person startup to a 5,000-person enterprise, required high-touch intervention from the internal sales team.",
      "Sales reps were overwhelmed answering basic tier questions, custom-quoting small contracts and chasing paperwork for small companies (0–50 employees). This created massive lead backlogs, slow time-to-onboard for willing buyers, and distracted senior account executives from closing high-margin enterprise accounts.",
    ],
    strategy:
      "To eliminate the bottleneck, I set out to build the Automated Sales Tool (AST) from zero to one, transforming a lengthy sales cycle into a frictionless, self-serve sign-up and configuration funnel.",
    tradeoffs: [
      {
        title: "Ruthless segmentation (0–50 vs. enterprise)",
        detail:
          "Accepted that high-touch custom negotiations belong to enterprise deals, while standardising pricing tiers and contract terms exclusively for SMEs to allow 100% autonomous checkout.",
      },
      {
        title: "Co-designing with Sales, not in isolation",
        detail:
          "Shadowed sales reps and ran weekly usability tests with the team to identify their most repetitive objection-handling scripts, translating those answers directly into interactive UI configurators.",
      },
      {
        title: "Simplicity over flexibility",
        detail:
          "Resisted requests for endless custom discount configurations, launching an MVP focused on rapid checkout and automated contract generation.",
      },
    ],
  },
];

export const experience: Role[] = [
  {
    title: "Product Manager, AI Productivity",
    company: "Freelance @ Malt",
    caseStudySlug: "ai-productivity-freelance",
    period: "May 2026 – Present",
    highlights: [
      "Help solo entrepreneurs and early-stage startups improve sign-up and conversion funnels by auditing workflows, spotting gaps and integrating AI",
      "Build agentic workflows that analyse drop-off, with human-in-the-loop review and approval",
      "Set up tracking and KPI dashboards for conversion, activation, drop-off and guardrails, before and after each change",
    ],
  },
  {
    title: "Product Manager, Courier Scheduling",
    company: "Just Eat Takeaway",
    caseStudySlug: "courier-scheduling",
    period: "Feb 2024 – Apr 2026",
    highlights: [
      "Owned three internal tools for courier logistics and operations in 14 European countries",
      "Reached the 80% forecasting and planning automation target",
      "Increased courier utilisation by one extra delivery per shift",
    ],
  },
  {
    title: "Product Manager, AI-powered 3D Configurators",
    company: "Salsita Software",
    caseStudySlug: "ai-3d-configurators",
    period: "Nov 2022 – Nov 2023",
    highlights: [
      "Led 0-to-1 product work on LLM-based Conversational Configurators for high-end furniture e-commerce",
      "Set the product vision, strategy, OKRs and roadmap with the CEO",
      "Shipped an MVP and ran pilots with 3 paying B2B clients in France, the US and Germany",
    ],
  },
  {
    title: "Product Manager, Automated Sales Tool & B2B Corporate Offers Configurators",
    company: "Urban Sports Club",
    caseStudySlug: "automated-sales-tool",
    period: "Oct 2021 – Nov 2022",
    highlights: [
      "Built the Automated Sales Tool from scratch for self-serve B2B onboarding",
      "100% of SMEs (0–50 employees) onboarded without any sales interaction",
    ],
  },
  {
    title: "Founding Product Designer",
    company: "Matchbase",
    period: "May 2021 – Nov 2021",
    highlights: [
      "First Product Designer: built the Design System and UX foundations from scratch",
      "Designed the iOS and Android apps, and drove UX research and A/B tests (Firebase)",
    ],
  },
  {
    title: "Product Designer",
    company: "ShareTheMeal",
    period: "Aug 2017 – May 2021",
    highlights: [
      "Progressed from Brand Designer to UX/UI and Product Designer",
      "Designed the iOS and Android apps, including the in-app donation payment flow",
    ],
  },
];

export const skillGroups: { name: string; skills: string[] }[] = [
  {
    name: "Product",
    skills: ["Vision and strategy", "OKRs and roadmaps", "0-to-1 products", "KPI ownership"],
  },
  {
    name: "AI & tools",
    skills: ["Agentic workflows", "AI prototyping", "n8n", "LLM-based products"],
  },
  {
    name: "Design & research",
    skills: ["Design systems", "UX research", "Usability testing", "A/B tests"],
  },
  {
    name: "Languages",
    skills: ["Italian (native)", "English (fluent)", "French (fluent)", "German (basic)"],
  },
];

export const sideProject = {
  name: "The Product Zine",
  kind: "Substack online publication",
  period: "Nov 2022 – Present",
  description:
    "Curating and illustrating an educational newsletter: best practices, case studies and interviews on Product, UX and Tech.",
  url: "https://laraorrico.substack.com/",
  linkLabel: "laraorrico.substack.com",
};

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

// The case studies before and after this one, looping at both ends.
export function getAdjacentCaseStudies(
  slug: string,
): { previous: CaseStudy; next: CaseStudy } | undefined {
  const index = caseStudies.findIndex((study) => study.slug === slug);
  const total = caseStudies.length;
  if (index === -1 || total < 2) return undefined;
  const previous = caseStudies[(index - 1 + total) % total];
  const next = caseStudies[(index + 1) % total];
  if (!previous || !next) return undefined;
  return { previous, next };
}
