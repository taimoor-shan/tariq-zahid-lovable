import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Writing & Field Notes — Dr. Tariq Zahid" },
      {
        name: "description",
        content:
          "Essays, field notes and educational writing on zoology, biodiversity and the practice of science.",
      },
      { property: "og:title", content: "Writing — Dr. Tariq Zahid" },
      {
        property: "og:description",
        content: "Essays and field notes on zoology, biodiversity and science.",
      },
    ],
  }),
  component: BlogPage,
});

const posts = [
  {
    date: "May 2026",
    category: "Field Notes",
    title: "Notes from the field: a season at Keenjhar",
    excerpt:
      "On the slow craft of long-term monitoring, and what a wintering flock of waterbirds can teach us about patience, climate and care.",
    read: "9 min read",
  },
  {
    date: "March 2026",
    category: "Essay",
    title: "What we owe the unloved species",
    excerpt:
      "Rats, bats and beetles do most of the work of running the world. A case for an ethic of attention that does not stop at the charismatic.",
    read: "12 min read",
  },
  {
    date: "January 2026",
    category: "Teaching",
    title: "How to read a research paper, slowly",
    excerpt:
      "A short guide for graduate students: my own annotated method for working through a difficult paper without losing the forest for the trees.",
    read: "7 min read",
  },
  {
    date: "November 2025",
    category: "Commentary",
    title: "Karachi's hidden mammals — and what their return tells us",
    excerpt:
      "Civets, jackals and porcupines are quietly recolonising the city. A reflection on what urban wildlife asks of urban policy.",
    read: "8 min read",
  },
  {
    date: "September 2025",
    category: "Field Notes",
    title: "Diary of a conference: ISBE 2025, Melbourne",
    excerpt:
      "Five themes from a week of talks on the future of behavioural ecology — from machine learning in the field to decolonising fieldwork.",
    read: "10 min read",
  },
];

function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <div className="container-prose py-20">
      <header className="max-w-3xl">
        <p className="eyebrow">Writing</p>
        <h1 className="mt-4 font-serif text-4xl text-ink md:text-5xl">
          Essays, field notes & educational writing
        </h1>
        <p className="mt-6 text-lg text-ink-soft">
          A working notebook — research insights, lessons from teaching, and
          essays that try to make the science of animals legible to anyone who
          will sit still long enough to read.
        </p>
      </header>

      {/* Featured */}
      <article className="mt-14 grid gap-8 border-y border-border py-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <p className="text-xs uppercase tracking-[0.14em] text-accent">
            Featured · {featured.category}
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
            Continue reading →
          </Link>
        </div>
      </article>

      <ul className="mt-2 divide-y divide-border">
        {rest.map((p) => (
          <li key={p.title} className="grid gap-6 py-10 md:grid-cols-12">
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
              <p className="mt-3 leading-relaxed text-ink-soft">{p.excerpt}</p>
            </div>
          </li>
        ))}
      </ul>

      <section className="mt-20 border border-border bg-secondary/60 p-10">
        <p className="eyebrow">Newsletter</p>
        <h2 className="mt-3 font-serif text-3xl text-ink">
          Occasional letters from the field
        </h2>
        <p className="mt-3 max-w-xl text-ink-soft">
          One short letter every few months, with new writing, field updates,
          and reading recommendations from the world of zoology.
        </p>
        <form className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            placeholder="you@university.edu"
            className="flex-1 rounded-sm border border-border bg-background px-4 py-3 text-sm outline-none focus:border-accent"
          />
          <button
            type="submit"
            className="rounded-sm bg-ink px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper hover:bg-accent"
          >
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
}
