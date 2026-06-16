import { createFileRoute, Link } from "@tanstack/react-router";
import portrait from "@/assets/portrait.jpg";
import research1 from "@/assets/research-1.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dr. Tariq Zahid — Zoologist, Researcher & Educator" },
      {
        name: "description",
        content:
          "Academic home of Dr. Tariq Zahid — zoologist studying biodiversity, animal behaviour and conservation across South Asia.",
      },
      { property: "og:title", content: "Dr. Tariq Zahid — Zoologist & Researcher" },
      {
        property: "og:description",
        content:
          "Research, publications, fieldwork and writing on zoology and biodiversity.",
      },
    ],
  }),
  component: HomePage,
});

const stats = [
  { value: "60+", label: "Peer-reviewed papers" },
  { value: "18", label: "Years of teaching" },
  { value: "12", label: "Active research projects" },
  { value: "9", label: "Countries of fieldwork" },
];

const highlights = [
  {
    eyebrow: "Current Research",
    title: "Behavioural ecology of urban-adapted mammals",
    body: "How landscape fragmentation reshapes foraging, sociality and population genetics in small mammals across the Indus delta corridor.",
    to: "/research" as const,
  },
  {
    eyebrow: "Latest Paper",
    title: "Cryptic diversity in Sindh's freshwater fauna",
    body: "A multi-year survey combining morphometrics and molecular markers — published in the Journal of Asian Zoology, 2025.",
    to: "/publications" as const,
  },
  {
    eyebrow: "Writing",
    title: "Notes from the field: a season at Keenjhar",
    body: "An essay on the slow craft of long-term ecological monitoring and what it teaches about a changing climate.",
    to: "/blog" as const,
  },
];

function HomePage() {
  return (
    <div>
      {/* HERO — split screen */}
      <section className="border-b border-border">
        <div className="container-prose grid gap-12 py-16 md:grid-cols-12 md:gap-16 md:py-24 lg:py-28">
          <div className="md:col-span-7 md:pr-6">
            <p className="eyebrow">Zoologist · Educator · Field Researcher</p>
            <h1 className="mt-6 font-serif text-[2.5rem] leading-[1.05] text-ink sm:text-5xl md:text-[3.75rem]">
              The study of animals is the
              <span className="italic text-accent"> long quiet work </span>
              of paying attention.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
              I am <strong className="text-ink">Dr. Tariq Zahid</strong>, Professor of
              Zoology and field ecologist. My research investigates animal behaviour,
              biodiversity and conservation in the rapidly changing landscapes of
              South Asia — and how science can be made legible to the people who live
              alongside it.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/research"
                className="rounded-sm bg-ink px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent"
              >
                Explore Research
              </Link>
              <Link
                to="/publications"
                className="rounded-sm border border-ink px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Publications
              </Link>
            </div>

            <dl className="mt-14 grid max-w-xl grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-8 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-serif text-3xl text-ink">{s.value}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-[0.12em] text-muted-foreground">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="md:col-span-5">
            <figure className="relative">
              <div className="absolute -left-3 -top-3 hidden h-full w-full border border-accent/40 md:block" />
              <img
                src={portrait}
                alt="Portrait of Dr. Tariq Zahid in his university library"
                width={896}
                height={1152}
                className="relative aspect-[4/5] w-full object-cover grayscale-[0.15]"
              />
              <figcaption className="mt-3 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                Karachi · Spring 2026
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="container-prose py-20">
        <div className="flex items-end justify-between gap-6">
          <div>
            <span className="rule-divider" />
            <h2 className="mt-4 font-serif text-3xl text-ink md:text-4xl">
              In the lab & in the field
            </h2>
          </div>
          <Link
            to="/research"
            className="hidden text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:underline md:inline"
          >
            View all →
          </Link>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {highlights.map((h) => (
            <article key={h.title} className="bg-card p-8">
              <p className="eyebrow">{h.eyebrow}</p>
              <h3 className="mt-4 font-serif text-xl leading-snug text-ink">
                {h.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{h.body}</p>
              <Link
                to={h.to}
                className="mt-5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:underline"
              >
                Read more →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* FIELD STRIP */}
      <section className="relative">
        <img
          src={research1}
          alt="Blue morpho butterfly resting on a fern leaf"
          width={1280}
          height={896}
          loading="lazy"
          className="h-[420px] w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/55" />
        <div className="container-prose relative -mt-[300px] mb-20 grid grid-cols-1 items-end gap-10 md:grid-cols-12 md:-mt-[260px]">
          <blockquote className="md:col-span-8">
            <p className="font-serif text-2xl italic leading-snug text-paper md:text-3xl">
              “Every species is a long answer to a question the planet asked
              millions of years ago. Our work is to learn to read those answers
              — patiently, and in time to act.”
            </p>
            <footer className="mt-5 text-xs uppercase tracking-[0.18em] text-paper/80">
              — From the inaugural lecture, 2023
            </footer>
          </blockquote>
        </div>
      </section>
    </div>
  );
}
