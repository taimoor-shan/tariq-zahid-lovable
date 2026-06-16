import type { Award } from "@/types/content";
import { parseFrontmatter } from "./parseFrontmatter";

const settingsModules = import.meta.glob("/content/awards.md", {
  eager: true, query: "?raw",
}) as Record<string, { default: string }>;

const awardModules = import.meta.glob("/content/awards-list/*.md", {
  eager: true, query: "?raw",
}) as Record<string, { default: string }>;

const awardsSettings = (() => {
  const entries = Object.entries(settingsModules);
  if (entries.length === 0) return {};
  return parseFrontmatter(entries[0][1].default).data;
})();

const awardList: Award[] = Object.entries(awardModules)
  .map(([path, mod]) => {
    const { data } = parseFrontmatter(mod.default);
    const filename = path.split("/").pop()?.replace(/\.md$/, "") ?? "";
    return {
      id: (data.id as string) ?? filename,
      slug: (data.slug as string) ?? filename,
      text: (data.text as string) ?? "",
    } as Award;
  });

export function getAwards() {
  return {
    selectedRecognitionsEyebrow: (awardsSettings.eyebrow as string) ?? "Selected Recognitions",
    membershipsEyebrow: (awardsSettings.membershipsEyebrow as string) ?? "",
    list: awardList,
    memberships: [] as Award[],
  };
}
