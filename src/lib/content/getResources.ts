import type { Resource } from "@/types/content";
import { parseFrontmatter } from "./parseFrontmatter";

const settingsModules = import.meta.glob("/content/resources.md", {
  eager: true, query: "?raw",
}) as Record<string, { default: string }>;

const resourceModules = import.meta.glob("/content/resources-list/*.md", {
  eager: true, query: "?raw",
}) as Record<string, { default: string }>;

const resourcesSettings = (() => {
  const entries = Object.entries(settingsModules);
  if (entries.length === 0) return {};
  return parseFrontmatter(entries[0][1].default).data;
})();

const resourceList: Resource[] = Object.entries(resourceModules)
  .map(([path, mod]) => {
    const { data } = parseFrontmatter(mod.default);
    const filename = path.split("/").pop()?.replace(/\.md$/, "") ?? "";
    return {
      id: (data.id as string) ?? filename,
      slug: (data.slug as string) ?? filename,
      title: (data.title as string) ?? "",
      body: (data.body as string) ?? "",
    } as Resource;
  });

export function getResources() {
  return {
    heading: (resourcesSettings.heading as string) ?? "Resources & Downloads",
    list: resourceList,
  };
}
