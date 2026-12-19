import { describe, expect, it } from "vitest";

import { caseStudies, experience, getAdjacentCaseStudies, getCaseStudy } from "@/data/portfolio";

describe("Case study navigation", () => {
  it("opens an existing case study from every experience that links to one", () => {
    const linked = experience.filter((role) => role.caseStudySlug);

    expect(linked.map((role) => role.company)).toEqual([
      "Freelance @ Malt",
      "Just Eat Takeaway",
      "Salsita Software",
      "Urban Sports Club",
    ]);
    for (const role of linked) {
      expect(getCaseStudy(role.caseStudySlug ?? "")?.company).toBe(role.company);
    }
  });

  it("walks through every case study with the next arrow and loops back", () => {
    const first = caseStudies[0]?.slug ?? "";
    const visited: string[] = [];
    let current = first;
    do {
      visited.push(current);
      current = getAdjacentCaseStudies(current)?.next.slug ?? "";
    } while (current !== first && visited.length <= caseStudies.length);

    expect(visited).toEqual(caseStudies.map((study) => study.slug));
  });

  it("goes back to where it came from with the previous arrow", () => {
    for (const study of caseStudies) {
      const next = getAdjacentCaseStudies(study.slug)?.next.slug ?? "";
      expect(getAdjacentCaseStudies(next)?.previous.slug).toBe(study.slug);
    }
  });
});
