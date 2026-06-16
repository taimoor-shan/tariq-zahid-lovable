import type { Project } from "@/types/content";
import { parseFrontmatter } from "./parseFrontmatter";

const settingsModules = import.meta.glob("/content/projects.md", {
  eager: true, query: "?raw",
}) as Record<string, { default: string }>;

const projectModules = import.meta.glob("/content/projects-list/*.md", {
  eager: true, query: "?raw",
}) as Record<string, { default: string }>;

const projectsSettings = (() => {
  const entries = Object.entries(settingsModules);
  if (entries.length === 0) return {};
  return parseFrontmatter(entries[0][1].default).data;
})();

const projectList: Project[] = Object.entries(projectModules)
  .map(([path, mod]) => {
    const { data } = parseFrontmatter(mod.default);
    const filename = path.split("/").pop()?.replace(/\.md$/, "") ?? "";
    return {
      id: (data.id as string) ?? filename,
      slug: (data.slug as string) ?? filename,
      status: (data.status as "Active" | "Recent") ?? "Recent",
      year: (data.year as string) ?? "",
      title: (data.title as string) ?? "",
      body: (data.body as string) ?? "",
      funders: (data.funders as string) ?? "",
    } as Project;
  });

export function getProjects() {
  return {
    heading: (projectsSettings.heading as string) ?? "Funded research projects",
    list: projectList,
  };
}
