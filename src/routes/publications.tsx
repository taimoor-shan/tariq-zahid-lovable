import { createFileRoute } from "@tanstack/react-router";
import { getPublications } from "@/lib/content/getPublications";
import { getSEO } from "@/lib/content/getSiteConfig";

const pubData = getPublications();
const seo = getSEO();

// Grouping logic stays in the component — it's behavior, not content
const grouped = pubData.list.reduce<Record<number, typeof pubData.list>>(
  (acc, p) => {
    (acc[p.year] ||= []).push(p);
    return acc;
  },
  {}
);
const years = Object.keys(grouped)
  .map(Number)
  .sort((a, b) => b - a);

export const Route = createFileRoute("/publications")({
  head: () => ({
    meta: [
      { title: seo.pages.publications.title },
      { name: "description", content: seo.pages.publications.description },
      { property: "og:title", content: seo.pages.publications.ogTitle },
      {
        property: "og:description",
        content: seo.pages.publications.ogDescription,
      },
    ],
  }),
  component: PublicationsPage,
});

function PublicationsPage() {
  return (
    <div className="container-prose py-20">
      <header className="max-w-3xl">
        <p className="eyebrow">{pubData.eyebrow}</p>
        <h1 className="mt-4 font-serif text-4xl text-ink md:text-5xl">
          {pubData.heading}
        </h1>
        <p className="mt-6 text-lg text-ink-soft">
          A selection from over sixty publications. For a complete and
          continually updated list, please see my{" "}
          <a
            href={pubData.googleScholarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
          >
            {pubData.googleScholarLabel}
          </a>{" "}
          or{" "}
          <a
            href={pubData.orcidUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
          >
            {pubData.orcidLabel}
          </a>
          .
        </p>
      </header>

      <div className="mt-16 space-y-16">
        {years.map((year) => (
          <section key={year}>
            <div className="flex items-baseline gap-6 border-b border-border pb-3">
              <h2 className="font-serif text-3xl text-ink">{year}</h2>
              <span className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {grouped[year].length} entries
              </span>
            </div>
            <ul className="mt-6 divide-y divide-border">
              {grouped[year].map((p, i) => (
                <li
                  key={i}
                  className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:gap-8"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent md:col-span-2">
                    {p.type}
                  </span>
                  <div className="md:col-span-10">
                    <p className="text-sm text-muted-foreground">{p.authors}</p>
                    <h3 className="mt-1 font-serif text-lg text-ink">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-sm italic text-ink-soft">
                      {p.venue}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
