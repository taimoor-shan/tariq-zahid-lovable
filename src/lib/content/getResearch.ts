import type { ResearchInterest } from "@/types/content";
import { parseFrontmatter } from "./parseFrontmatter";

const settingsModules = import.meta.glob("/content/research.md", {
  eager: true, query: "?raw",
}) as Record<string, { default: string }>;

const interestModules = import.meta.glob("/content/research-interests/*.md", {
  eager: true, query: "?raw",
}) as Record<string, { default: string }>;

const researchSettings = (() => {
  const entries = Object.entries(settingsModules);
  if (entries.length === 0) return {};
  return parseFrontmatter(entries[0][1].default).data;
})();

const interests: ResearchInterest[] = Object.entries(interestModules)
  .map(([path, mod]) => {
    const { data } = parseFrontmatter(mod.default);
    const filename = path.split("/").pop()?.replace(/\.md$/, "") ?? "";
    return {
      id: (data.id as string) ?? filename,
      slug: (data.slug as string) ?? filename,
      title: (data.title as string) ?? "",
      body: (data.body as string) ?? "",
    } as ResearchInterest;
  });

export function getResearch() {
  return {
    eyebrow: (researchSettings.eyebrow as string) ?? "Research",
    heading: (researchSettings.heading as string) ?? "",
    intro: (researchSettings.intro as string) ?? "",
    interestsHeading: (researchSettings.interestsHeading as string) ?? "Research interests",
    interests,
    collaboration: {
      eyebrow: (researchSettings.collaborationEyebrow as string) ?? "Collaborations",
      heading: (researchSettings.collaborationHeading as string) ?? "",
      body: (researchSettings.collaborationBody as string) ?? "",
    },
  };
}
