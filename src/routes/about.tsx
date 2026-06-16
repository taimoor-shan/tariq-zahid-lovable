import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Dr. Tariq Zahid" },
      {
        name: "description",
        content:
          "Biography, academic appointments, education and recognitions of Dr. Tariq Zahid, Professor of Zoology.",
      },
      { property: "og:title", content: "About — Dr. Tariq Zahid" },
      {
        property: "og:description",
        content:
          "Biography, appointments and academic recognitions of Dr. Tariq Zahid.",
      },
    ],
  }),
  component: AboutPage,
});

const timeline: Array<{ year: string; title: string; place: string }> = [
  { year: "2018 — present", title: "Professor of Zoology", place: "University of Karachi" },
  { year: "2012 — 2018", title: "Associate Professor, Animal Ecology", place: "Quaid-i-Azam University" },
  { year: "2008 — 2012", title: "Postdoctoral Fellow, Behavioural Ecology", place: "University of Oxford" },
  { year: "2008", title: "PhD, Zoology", place: "University of Cambridge" },
  { year: "2003", title: "MSc, Wildlife Biology", place: "University of the Punjab" },
];

const awards = [
  "Pakistan Academy of Sciences Gold Medal in Biological Sciences (2024)",
  "WWF–Pakistan Conservation Research Award (2021)",
  "Royal Society Commonwealth Visiting Fellowship (2016)",
  "Higher Education Commission Best Teacher Award (2019)",
];

const memberships = [
  "Fellow, Pakistan Academy of Sciences",
  "Member, International Society for Behavioural Ecology",
  "IUCN SSC — Small Mammal Specialist Group",
  "Editorial Board, Journal of Asian Zoology",
];

function AboutPage() {
  return (
    <div className="container-prose py-20">
      <header className="max-w-3xl">
        <p className="eyebrow">Biography</p>
        <h1 className="mt-4 font-serif text-4xl text-ink md:text-5xl">
          A career spent listening to animals — and to the places that hold them.
        </h1>
      </header>

      <div className="mt-14 grid gap-16 md:grid-cols-12">
        <article className="prose-academic space-y-5 text-[1.05rem] leading-relaxed text-ink-soft md:col-span-7">
          <p>
            Dr. Tariq Zahid is a Pakistani zoologist whose work bridges classical
            field natural history with modern molecular and behavioural methods.
            Over two decades he has studied small mammals, freshwater fishes and
            insect pollinators across the deserts, wetlands and coastal forests
            of South Asia, training a generation of students to ask careful
            questions of the living world.
          </p>
          <p>
            His current research focuses on how rapid urbanisation and climate
            variability are reshaping animal communities — and on the
            community-based conservation strategies that can respond to those
            changes. He collaborates regularly with the WWF, the Zoological
            Survey of Pakistan, and partner laboratories in the United Kingdom,
            Germany and India.
          </p>
          <p>
            Alongside his research, Dr. Zahid is a committed teacher and
            science communicator. He lectures on animal behaviour, evolutionary
            biology and field methods, and writes for a general audience about
            biodiversity, fieldwork and the everyday wonders of the natural
            world.
          </p>
        </article>

        <aside className="md:col-span-5 md:border-l md:border-border md:pl-10">
          <section>
            <p className="eyebrow">Selected Recognitions</p>
            <ul className="mt-4 space-y-3 text-sm text-ink-soft">
              {awards.map((a) => (
                <li key={a} className="flex gap-3">
                  <span className="mt-2 h-px w-4 flex-shrink-0 bg-accent" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="mt-10">
            <p className="eyebrow">Memberships</p>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              {memberships.map((m) => (
                <li key={m}>· {m}</li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      <section className="mt-24">
        <span className="rule-divider" />
        <h2 className="mt-4 font-serif text-3xl text-ink">Appointments & Education</h2>
        <ol className="mt-10 border-t border-border">
          {timeline.map((t) => (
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
              <span className="text-sm text-ink-soft md:col-span-4">{t.place}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
