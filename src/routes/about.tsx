import { createFileRoute } from "@tanstack/react-router";
import { getProfile } from "@/lib/content/getProfile";
import { getAwards } from "@/lib/content/getAwards";
import { getSiteConfig, getSEO } from "@/lib/content/getSiteConfig";

const profile = getProfile();
const awardsData = getAwards();
const { sections } = getSiteConfig();
const seo = getSEO();

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: seo.pages.about.title },
      { name: "description", content: seo.pages.about.description },
      { property: "og:title", content: seo.pages.about.ogTitle },
      { property: "og:description", content: seo.pages.about.ogDescription },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="container-prose py-20">
      <header className="max-w-3xl">
        <p className="eyebrow">{profile.about.eyebrow}</p>
        <h1 className="mt-4 font-serif text-4xl text-ink md:text-5xl">
          {profile.about.heading}
        </h1>
      </header>

      <div className="mt-14 grid gap-16 md:grid-cols-12">
        <article className="prose-academic space-y-5 text-[1.05rem] leading-relaxed text-ink-soft md:col-span-7">
          {profile.about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </article>

        <aside className="md:col-span-5 md:border-l md:border-border md:pl-10">
          <section>
            <p className="eyebrow">
              {awardsData.selectedRecognitionsEyebrow}
            </p>
            <ul className="mt-4 space-y-3 text-sm text-ink-soft">
              {awardsData.list.map((a) => (
                <li key={a.id} className="flex gap-3">
                  <span className="mt-2 h-px w-4 flex-shrink-0 bg-accent" />
                  <span>{a.text}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="mt-10">
            <p className="eyebrow">{awardsData.membershipsEyebrow}</p>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              {awardsData.memberships.map((m) => (
                <li key={m.id}>· {m.text}</li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      <section className="mt-24">
        <span className="rule-divider" />
        <h2 className="mt-4 font-serif text-3xl text-ink">
          {sections.appointmentsHeading}
        </h2>
        <ol className="mt-10 border-t border-border">
          {profile.timeline.map((t) => (
            <li
              key={t.year + t.title}
              className="grid grid-cols-1 gap-2 border-b border-border py-6 md:grid-cols-12 md:gap-8"
            >
              <span className="text-xs uppercase tracking-[0.14em] text-muted-foreground md:col-span-3">
                {t.year}
              </span>
              <span className="font-serif text-lg text-ink md:col-span-5">
                {t.title}
              </span>
              <span className="text-sm text-ink-soft md:col-span-4">
                {t.place}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
