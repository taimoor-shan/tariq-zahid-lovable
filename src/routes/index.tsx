import { createFileRoute, Link } from "@tanstack/react-router";
import portrait from "@/assets/portrait.jpg";
import research1 from "@/assets/research-1.jpg";
import { getProfile } from "@/lib/content/getProfile";
import { getNavigation } from "@/lib/content/getNavigation";
import { getSiteConfig, getSEO } from "@/lib/content/getSiteConfig";

const profile = getProfile();
const { labels } = getNavigation();
const { sections } = getSiteConfig();
const seo = getSEO();

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: seo.pages.home.title },
      { name: "description", content: seo.pages.home.description },
      { property: "og:title", content: seo.pages.home.ogTitle },
      { property: "og:description", content: seo.pages.home.ogDescription },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const highlightIdx = profile.hero.title.indexOf(profile.hero.titleHighlight);
  const showHighlight = highlightIdx !== -1;

  return (
    <div>
      {/* HERO — split screen */}
      <section className="border-b border-border">
        <div className="container-prose grid gap-12 py-16 md:grid-cols-12 md:gap-16 md:py-24 lg:py-28">
          <div className="md:col-span-7 md:pr-6">
            <p className="eyebrow">{profile.hero.eyebrow}</p>
            <h1 className="mt-6 font-serif text-[2.5rem] leading-[1.05] text-ink sm:text-5xl md:text-[3.75rem]">
              {showHighlight ? (
                <>
                  {profile.hero.title.slice(0, highlightIdx)}
                  <span className="italic text-accent">
                    {" "}
                    {profile.hero.titleHighlight}{" "}
                  </span>
                  {profile.hero.title.slice(
                    highlightIdx + profile.hero.titleHighlight.length
                  )}
                </>
              ) : (
                profile.hero.title
              )}
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
              I am <strong className="text-ink">{profile.name}</strong>,{" "}
              {profile.hero.bio}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/research"
                className="rounded-sm bg-ink px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent"
              >
                {labels.exploreResearch}
              </Link>
              <Link
                to="/publications"
                className="rounded-sm border border-ink px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                {labels.publications}
              </Link>
            </div>

            <dl className="mt-14 grid max-w-xl grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-8 sm:grid-cols-4">
              {profile.stats.map((s) => (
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
                alt={profile.portrait.alt}
                width={896}
                height={1152}
                className="relative aspect-[4/5] w-full object-cover grayscale-[0.15]"
              />
              <figcaption className="mt-3 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {profile.portrait.caption}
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
              {sections.highlightsHeading}
            </h2>
          </div>
          <Link
            to="/research"
            className="hidden text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:underline md:inline"
          >
            {labels.viewAll}
          </Link>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {profile.highlights.map((h) => (
            <article key={h.title} className="bg-card p-8">
              <p className="eyebrow">{h.eyebrow}</p>
              <h3 className="mt-4 font-serif text-xl leading-snug text-ink">
                {h.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {h.body}
              </p>
              <Link
                to={h.to}
                className="mt-5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:underline"
              >
                {labels.readMore}
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* FIELD STRIP */}
      <section className="relative">
        <img
          src={research1}
          alt={profile.fieldImageAlt}
          width={1280}
          height={896}
          loading="lazy"
          className="h-[420px] w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/55" />
        <div className="container-prose relative -mt-[300px] mb-20 grid grid-cols-1 items-end gap-10 md:grid-cols-12 md:-mt-[260px]">
          <blockquote className="md:col-span-8">
            <p className="font-serif text-2xl italic leading-snug text-paper md:text-3xl">
              {profile.quote.text}
            </p>
            <footer className="mt-5 text-xs uppercase tracking-[0.18em] text-paper/80">
              {profile.quote.attribution}
            </footer>
          </blockquote>
        </div>
      </section>
    </div>
  );
}
