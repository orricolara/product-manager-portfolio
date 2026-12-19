// All portfolio content lives here. Pages render from this file only.
// Source: the owner's resume. Do not add facts or numbers that are not in it.
import resume from "@/assets/resume.asset.json";

export type Metric = { value: string; label: string };

export type CaseStudy = {
  slug: string;
  title: string;
  company: string;
  period: string;
  role: string;
  summary: string;
  headline: Metric;
  tags: string[];
  scope: string;
  responsibilities: string[];
  outcomes: string[];
  impact: Metric[];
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
  resumeUrl: resume.url,
};

export const headlineMetrics: Metric[] = [
  { value: "10+", label: "years across startups, scale-ups and corporates" },
  { value: "80%", label: "forecasting and planning automation reached at Just Eat Takeaway" },
  { value: "100%", label: "of SMEs onboarded self-serve at Urban Sports Club" },
  { value: "7", label: "European countries served by my courier tools" },
];

// Newest first.
export const caseStudies: CaseStudy[] = [
  {
    slug: "ai-productivity-freelance",
    title: "Improving B2B sign-up and conversion funnels with AI",
    company: "Freelance @ Malt",
    period: "May 2026 – Present",
    role: "Product Manager, AI Productivity",
    summary:
      "I help B2B companies improve their sign-up and conversion funnels by auditing workflows, spotting gaps and integrating AI.",
    headline: { value: "AI", label: "agentic funnel analysis" },
    tags: ["AI", "B2B", "Conversion"],
    scope:
      "Freelance work with B2B companies on their sign-up and conversion funnels, from the first audit to measuring the effect of each change.",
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
      { value: "B2B", label: "sign-up and conversion funnels" },
      { value: "Agentic", label: "drop-off analysis workflows" },
      { value: "Before / after", label: "KPI tracking on every change" },
    ],
  },
  {
    slug: "courier-scheduling",
    title: "Automating courier forecasting and shift planning in 7 countries",
    company: "Just Eat Takeaway",
    period: "Feb 2024 – Apr 2026",
    role: "Product Manager, Courier Scheduling",
    summary:
      "I owned three internal tools for courier logistics and operations, covering the journey from demand forecasting to shift planning.",
    headline: { value: "80%", label: "automation rate reached" },
    tags: ["Logistics", "Internal tools", "Automation"],
    scope:
      "Three internal tools for courier logistics and operations: the Forecasting Tool, the Shift Planning Tool and the City Configurator. Together they cover the journey from demand forecasting to shift planning in 7 European countries.",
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
      { value: "7", label: "European countries" },
    ],
  },
  {
    slug: "ai-3d-configurators",
    title: "Taking an LLM-based furniture configurator from zero to paying pilots",
    company: "Salsita Software",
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
  },
  {
    slug: "automated-sales-tool",
    title: "Building a self-serve sales tool that onboarded 100% of SMEs",
    company: "Urban Sports Club",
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
  },
];

export const experience: Role[] = [
  {
    title: "Product Manager, AI Productivity",
    company: "Freelance @ Malt",
    caseStudySlug: "ai-productivity-freelance",
    period: "May 2026 – Present",
    highlights: [
      "Help B2B companies improve sign-up and conversion funnels by auditing workflows, spotting gaps and integrating AI",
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
      "Owned three internal tools for courier logistics and operations in 7 European countries",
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
