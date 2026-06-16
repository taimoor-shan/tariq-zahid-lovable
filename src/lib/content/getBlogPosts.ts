import type { BlogPost } from "@/types/content";
import { parseFrontmatter } from "./parseFrontmatter";

// Blog page settings — singleton file
const settingsModules = import.meta.glob("/content/blog.md", {
  eager: true,
  query: "?raw",
}) as Record<string, { default: string }>;

// Blog posts — folder collection
const postModules = import.meta.glob("/content/blog-posts/*.md", {
  eager: true,
  query: "?raw",
}) as Record<string, { default: string }>;

// Parse the singleton settings file
const blogSettings = (() => {
  const entries = Object.entries(settingsModules);
  if (entries.length === 0) return {};
  return parseFrontmatter(entries[0][1].default).data;
})();

// Parse each post, derive id from filename, sort by ISO date descending
const allPosts: BlogPost[] = Object.entries(postModules)
  .map(([path, mod]) => {
    const { data } = parseFrontmatter(mod.default);
    const filename = path.split("/").pop()?.replace(/\.md$/, "") ?? "";
    return {
      id: (data.id as string) ?? filename,
      slug: (data.slug as string) ?? filename,
      date: (data.dateDisplay as string) ?? (data.date as string) ?? "",
      category: (data.category as string) ?? "",
      title: (data.title as string) ?? "",
      excerpt: (data.excerpt as string) ?? "",
      read: (data.read as string) ?? "",
    } as BlogPost;
  })
  .sort((a, b) => {
    const dateA = a.date ? new Date(a.date).getTime() : 0;
    const dateB = b.date ? new Date(b.date).getTime() : 0;
    return dateB - dateA || b.date.localeCompare(a.date);
  });

export function getBlogPosts() {
  return {
    eyebrow: (blogSettings.eyebrow as string) ?? "Writing",
    heading: (blogSettings.heading as string) ?? "",
    intro: (blogSettings.intro as string) ?? "",
    posts: allPosts,
    newsletter: (blogSettings.newsletter as Record<string, string>) ?? {
      eyebrow: "Newsletter",
      heading: "Occasional letters from the field",
      body: "One short letter every few months, with new writing, field updates, and reading recommendations from the world of zoology.",
      inputPlaceholder: "you@university.edu",
    },
  };
}
