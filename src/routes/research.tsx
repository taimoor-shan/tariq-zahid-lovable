import { createFileRoute } from "@tanstack/react-router";
import research1 from "@/assets/research-1.jpg";
import research2 from "@/assets/research-2.jpg";
import research3 from "@/assets/research-3.jpg";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research & Projects — Dr. Tariq Zahid" },
      {
        name: "description",
        content:
          "Research interests, ongoing projects and fieldwork of Dr. Tariq Zahid — behavioural ecology, biodiversity and conservation in South Asia.",
      },
      { property: "og:title", content: "Research & Projects — Dr. Tariq Zahid" },
      {
        property: "og:description",
        content:
          "Behavioural ecology, biodiversity and conservation projects across South Asia.",
      },
      { property: "og:image", content: "/og-research.jpg" },
    ],
  }),
  component: ResearchPage,
});

const interests = [
  {
    title: "Behavioural ecology",
    body: "Foraging strategies, social structure and cognition in small mammals and insects, studied through long-term field observation and experimental design.",
  },
  {
    title: "Biodiversity & systematics",
    body: "Documenting cryptic species, integrating morphology with molecular markers to revise regional taxonomies in poorly-studied groups.",
  },
  {
    title: "Conservation biology",
    body: "Community-based approaches to protecting wetlands, mangroves and pollinator habitats under climate stress.",
  },
  {
    title: "Science education",
    body: "Designing inquiry-based curricula in field biology, and training early-career researchers in ethical, rigorous methodology.",
  },
];

const projects = [
  {
    status: "Active",
    year: "2024 — 2027",
    title: "Urban mammals of the Indus delta",
    body: "A four-year camera-trap and genetic survey of rodents and small carnivores across a gradient from primary forest to dense urban Karachi.",
    image: research3,
    funders: "HEC Pakistan · Royal Society",
  },
  {
    status: "Active",
    year: "2023 — 2026",
    title: "Reef fish behaviour at Astola Island",
    body: "Quantifying how warming sea temperatures alter foraging guilds and territoriality in coral-associated fishes off the Balochistan coast.",
    image: research2,
    funders: "WWF–Pakistan",
  },
  {
    status: "Recent",
    year: "2020 — 2023",
    title: "Pollinator atlas of the Margalla Hills",
    body: "First systematic survey of native bee and butterfly diversity in the Margalla foothills, with an open-access species occurrence dataset.",
    image: research1,
    funders: "Pakistan Science Foundation",
  },
];

function ResearchPage() {
  return (
    <div>
      <section className="container-prose pt-20">
        <p className="eyebrow">Research</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl text-ink md:text-5xl">
          Long-term, place-based science on the animals of South Asia.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ink-soft">
          My lab works at the intersection of behaviour, ecology and conservation —
          combining patient field observation with molecular tools to ask how
          animals are adapting (or failing to adapt) to a rapidly changing region.
        </p>
      </section>

      <section className="container-prose mt-16">
        <h2 className="font-serif text-2xl text-ink">Research interests</h2>
        <div className="mt-8 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2">
          {interests.map((i, idx) => (
            <div key={i.title} className="bg-card p-8">
              <p className="font-serif text-sm text-accent">
                0{idx + 1}
              </p>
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
          <h2 className="font-serif text-3xl text-ink">Ongoing & recent projects</h2>
        </div>

        <div className="mt-12 space-y-16">
          {projects.map((p, idx) => (
            <article
              key={p.title}
              className={`grid items-center gap-10 md:grid-cols-12 ${
                idx % 2 === 1 ? "md:[&>figure]:order-2" : ""
              }`}
            >
              <figure className="md:col-span-6">
                <img
                  src={p.image}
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
          <p className="eyebrow">Collaborations</p>
          <h2 className="mt-3 font-serif text-3xl text-ink">
            Open to collaboration & graduate supervision
          </h2>
          <p className="mt-4 max-w-2xl text-ink-soft">
            I welcome inquiries from prospective MPhil and PhD students, visiting
            researchers, and field partners working on biodiversity, behaviour
            and conservation in South Asia or comparable systems.
          </p>
        </div>
      </section>
    </div>
  );
}
