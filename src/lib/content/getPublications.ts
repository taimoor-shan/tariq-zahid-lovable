import type { Publication } from "@/types/content";
import { parseFrontmatter } from "./parseFrontmatter";

// Publications page settings — singleton file
const settingsModules = import.meta.glob("/content/publications.md", {
  eager: true,
  query: "?raw",
}) as Record<string, { default: string }>;

// Publications — folder collection
const pubModules = import.meta.glob("/content/publications-list/*.md", {
  eager: true,
  query: "?raw",
}) as Record<string, { default: string }>;

// Parse the settings file
const pubSettings = (() => {
  const entries = Object.entries(settingsModules);
  if (entries.length === 0) return {};
  return parseFrontmatter(entries[0][1].default).data;
})();

// Parse each publication entry
const allPubs: Publication[] = Object.entries(pubModules)
  .map(([path, mod]) => {
    const { data } = parseFrontmatter(mod.default);
    const filename = path.split("/").pop()?.replace(/\.md$/, "") ?? "";
    return {
      id: (data.id as string) ?? filename,
      slug: (data.slug as string) ?? filename,
      year: parseInt((data.year as string) ?? "0", 10),
      type: (data.type as Publication["type"]) ?? "Article",
      authors: (data.authors as string) ?? "",
      title: (data.title as string) ?? "",
      venue: (data.venue as string) ?? "",
    } as Publication;
  })
  .sort((a, b) => b.year - a.year);

export function getPublications() {
  return {
    eyebrow: (pubSettings.eyebrow as string) ?? "Publications",
    heading: (pubSettings.heading as string) ?? "",
    googleScholarUrl: (pubSettings.googleScholarUrl as string) ?? "",
    orcidUrl: (pubSettings.orcidUrl as string) ?? "",
    googleScholarLabel: (pubSettings.googleScholarLabel as string) ?? "Google Scholar profile",
    orcidLabel: (pubSettings.orcidLabel as string) ?? "ORCID record",
    list: allPubs,
  };
}
