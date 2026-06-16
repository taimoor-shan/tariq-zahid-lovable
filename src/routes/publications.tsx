import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/publications")({
  head: () => ({
    meta: [
      { title: "Publications — Dr. Tariq Zahid" },
      {
        name: "description",
        content:
          "Selected peer-reviewed publications, book chapters and reports by Dr. Tariq Zahid.",
      },
      { property: "og:title", content: "Publications — Dr. Tariq Zahid" },
      {
        property: "og:description",
        content:
          "Selected peer-reviewed papers, book chapters and reports.",
      },
    ],
  }),
  component: PublicationsPage,
});

type Pub = {
  year: number;
  type: "Article" | "Chapter" | "Report" | "Review";
  authors: string;
  title: string;
  venue: string;
  link?: string;
};

const publications: Pub[] = [
  {
    year: 2025,
    type: "Article",
    authors: "Zahid, T., Iqbal, S., & Khan, R.",
    title:
      "Cryptic diversity in Sindh's freshwater fishes: an integrative taxonomic revision",
    venue: "Journal of Asian Zoology, 47(3), 211–238",
  },
  {
    year: 2025,
    type: "Review",
    authors: "Zahid, T.",
    title:
      "Urban small mammals of South Asia: a synthesis of two decades of evidence",
    venue: "Mammal Review, 55(2), 145–170",
  },
  {
    year: 2024,
    type: "Article",
    authors: "Aslam, N., Zahid, T., et al.",
    title:
      "Foraging plasticity in Indian flying foxes under expanding artificial light",
    venue: "Behavioral Ecology, 35(6), 1014–1024",
  },
  {
    year: 2023,
    type: "Chapter",
    authors: "Zahid, T., & Mehmood, A.",
    title:
      "Community-based conservation in the Indus wetlands",
    venue: "in: Conservation in South Asia (Cambridge University Press)",
  },
  {
    year: 2023,
    type: "Article",
    authors: "Zahid, T., Naz, F., & Hussain, M.",
    title:
      "Pollinator decline along an urbanisation gradient in northern Pakistan",
    venue: "Insect Conservation and Diversity, 16(4), 489–502",
  },
  {
    year: 2022,
    type: "Report",
    authors: "Zahid, T. (lead author)",
    title:
      "Status of mammalian biodiversity in the Indus Eco-region",
    venue: "WWF–Pakistan Technical Report",
  },
  {
    year: 2021,
    type: "Article",
    authors: "Zahid, T., & Cheema, S.",
    title:
      "Acoustic niche partitioning in a tropical bat assemblage",
    venue: "Journal of Mammalogy, 102(2), 432–445",
  },
  {
    year: 2020,
    type: "Article",
    authors: "Zahid, T., et al.",
    title:
      "Range expansion of the Asian palm civet in urban Karachi",
    venue: "Urban Ecosystems, 23(5), 1077–1088",
  },
];

const grouped = publications.reduce<Record<number, Pub[]>>((acc, p) => {
  (acc[p.year] ||= []).push(p);
  return acc;
}, {});
const years = Object.keys(grouped).map(Number).sort((a, b) => b - a);

function PublicationsPage() {
  return (
    <div className="container-prose py-20">
      <header className="max-w-3xl">
        <p className="eyebrow">Publications</p>
        <h1 className="mt-4 font-serif text-4xl text-ink md:text-5xl">
          Peer-reviewed work, chapters & reports
        </h1>
        <p className="mt-6 text-lg text-ink-soft">
          A selection from over sixty publications. For a complete and continually
          updated list, please see my{" "}
          <a
            href="https://scholar.google.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
          >
            Google Scholar profile
          </a>{" "}
          or{" "}
          <a
            href="https://orcid.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
          >
            ORCID record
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
                    <p className="mt-1 text-sm italic text-ink-soft">{p.venue}</p>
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
