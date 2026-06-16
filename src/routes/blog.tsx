import { createFileRoute, Link } from "@tanstack/react-router";
import { getBlogPosts } from "@/lib/content/getBlogPosts";
import { getNavigation } from "@/lib/content/getNavigation";
import { getSEO } from "@/lib/content/getSiteConfig";

const blogData = getBlogPosts();
const { labels } = getNavigation();
const seo = getSEO();

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: seo.pages.blog.title },
      { name: "description", content: seo.pages.blog.description },
      { property: "og:title", content: seo.pages.blog.ogTitle },
      { property: "og:description", content: seo.pages.blog.ogDescription },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const [featured, ...rest] = blogData.posts;

  return (
    <div className="container-prose py-20">
      <header className="max-w-3xl">
        <p className="eyebrow">{blogData.eyebrow}</p>
        <h1 className="mt-4 font-serif text-4xl text-ink md:text-5xl">
          {blogData.heading}
        </h1>
        <p className="mt-6 text-lg text-ink-soft">{blogData.intro}</p>
      </header>

      {/* Featured */}
      <article className="mt-14 grid gap-8 border-y border-border py-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <p className="text-xs uppercase tracking-[0.14em] text-accent">
            {labels.featured} · {featured.category}
          </p>
          <p className="mt-3 text-sm text-muted-foreground">{featured.date}</p>
          <p className="text-sm text-muted-foreground">{featured.read}</p>
        </div>
        <div className="md:col-span-9">
          <h2 className="font-serif text-3xl text-ink md:text-4xl">
            <Link to="/blog" className="hover:text-accent">
              {featured.title}
            </Link>
          </h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-ink-soft">
            {featured.excerpt}
          </p>
          <Link
            to="/blog"
            className="mt-5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:underline"
          >
            {labels.continueReading}
          </Link>
        </div>
      </article>

      <ul className="mt-2 divide-y divide-border">
        {rest.map((p) => (
          <li key={p.id} className="grid gap-6 py-10 md:grid-cols-12">
            <div className="md:col-span-3">
              <p className="text-xs uppercase tracking-[0.14em] text-accent">
                {p.category}
              </p>
              <p className="mt-3 text-sm text-muted-foreground">{p.date}</p>
              <p className="text-sm text-muted-foreground">{p.read}</p>
            </div>
            <div className="md:col-span-9">
              <h3 className="font-serif text-2xl text-ink">
                <Link to="/blog" className="hover:text-accent">
                  {p.title}
                </Link>
              </h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                {p.excerpt}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <section className="mt-20 border border-border bg-secondary/60 p-10">
        <p className="eyebrow">{blogData.newsletter.eyebrow}</p>
        <h2 className="mt-3 font-serif text-3xl text-ink">
          {blogData.newsletter.heading}
        </h2>
        <p className="mt-3 max-w-xl text-ink-soft">
          {blogData.newsletter.body}
        </p>
        <form className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            placeholder={blogData.newsletter.inputPlaceholder}
            className="flex-1 rounded-sm border border-border bg-background px-4 py-3 text-sm outline-none focus:border-accent"
          />
          <button
            type="submit"
            className="rounded-sm bg-ink px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper hover:bg-accent"
          >
            {labels.subscribe}
          </button>
        </form>
      </section>
    </div>
  );
}
