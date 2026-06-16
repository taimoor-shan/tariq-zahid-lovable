import { createFileRoute } from "@tanstack/react-router";
import research1 from "@/assets/research-1.jpg";
import research2 from "@/assets/research-2.jpg";
import research3 from "@/assets/research-3.jpg";
import { getResearch } from "@/lib/content/getResearch";
import { getProjects } from "@/lib/content/getProjects";
import { getSiteConfig, getSEO } from "@/lib/content/getSiteConfig";

const researchData = getResearch();
const projectsData = getProjects();
const { sections: _sections } = getSiteConfig();
const seo = getSEO();

// Map project slugs to image imports — asset imports stay in the route file
const projectImages: Record<string, string> = {
  "pollinator-atlas-margalla-hills": research1,
  "reef-fish-behaviour-astola": research2,
  "urban-mammals-indus-delta": research3,
};

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: seo.pages.research.title },
      { name: "description", content: seo.pages.research.description },
      { property: "og:title", content: seo.pages.research.ogTitle },
      {
        property: "og:description",
        content: seo.pages.research.ogDescription,
      },
      { property: "og:image", content: seo.pages.research.ogImage },
    ],
  }),
  component: ResearchPage,
});

function ResearchPage() {
  return (
    <div>
      <section className="container-prose pt-20">
        <p className="eyebrow">{researchData.eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl text-ink md:text-5xl">
          {researchData.heading}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ink-soft">
          {researchData.intro}
        </p>
      </section>

      <section className="container-prose mt-16">
        <h2 className="font-serif text-2xl text-ink">
          {researchData.interestsHeading}
        </h2>
        <div className="mt-8 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2">
          {researchData.interests.map((i, idx) => (
            <div key={i.id} className="bg-card p-8">
              <p className="font-serif text-sm text-accent">0{idx + 1}</p>
              <h3 className="mt-2 font-serif text-xl text-ink">{i.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {i.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-prose mt-24">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-3xl text-ink">
            {projectsData.heading}
          </h2>
        </div>

        <div className="mt-12 space-y-16">
          {projectsData.list.map((p, idx) => (
            <article
              key={p.id}
              className={`grid items-center gap-10 md:grid-cols-12 ${
                idx % 2 === 1 ? "md:[&>figure]:order-2" : ""
              }`}
            >
              <figure className="md:col-span-6">
                <img
                  src={projectImages[p.slug]}
                  alt={p.title}
                  width={1280}
                  height={896}
                  loading="lazy"
                  className="aspect-[5/4] w-full object-cover"
                />
              </figure>
              <div className="md:col-span-6">
                <div className="flex items-center gap-3">
                  <span className="rounded-sm bg-ink px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-paper">
                    {p.status}
                  </span>
                  <span className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    {p.year}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl text-ink md:text-3xl">
                  {p.title}
                </h3>
                <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-soft">
                  {p.body}
                </p>
                <p className="mt-5 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  Funded by: <span className="text-ink">{p.funders}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container-prose mt-24">
        <div className="border border-border bg-secondary/60 p-10 md:p-14">
          <p className="eyebrow">
            {researchData.collaboration.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl text-ink">
            {researchData.collaboration.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-ink-soft">
            {researchData.collaboration.body}
          </p>
        </div>
      </section>
    </div>
  );
}
