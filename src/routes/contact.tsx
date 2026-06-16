import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Dr. Tariq Zahid" },
      {
        name: "description",
        content:
          "Get in touch with Dr. Tariq Zahid — for academic collaboration, graduate supervision, speaking and media inquiries.",
      },
      { property: "og:title", content: "Contact — Dr. Tariq Zahid" },
      {
        property: "og:description",
        content: "Academic collaboration, supervision, speaking and media.",
      },
    ],
  }),
  component: ContactPage,
});

const channels = [
  {
    label: "Academic email",
    value: "tariq.zahid@example.edu",
    href: "mailto:tariq.zahid@example.edu",
  },
  { label: "Office", value: "Room 312, Faculty of Biological Sciences, University of Karachi" },
  { label: "Office hours", value: "Tuesday & Thursday · 14:00 – 16:00 PKT" },
];

const profiles = [
  { label: "Google Scholar", href: "https://scholar.google.com/" },
  { label: "ORCID", href: "https://orcid.org/" },
  { label: "ResearchGate", href: "https://www.researchgate.net/" },
  { label: "University profile", href: "#" },
];

const resources = [
  {
    title: "Field methods primer",
    body: "An open course pack for undergraduate field biology — protocols, datasheets and ethical guidance.",
  },
  {
    title: "Reading lists",
    body: "Curated reading lists in behavioural ecology, conservation biology and South Asian natural history.",
  },
  {
    title: "Open datasets",
    body: "Species occurrence and acoustic monitoring data from completed projects, shared under CC BY 4.0.",
  },
];

function ContactPage() {
  return (
    <div className="container-prose py-20">
      <header className="max-w-3xl">
        <p className="eyebrow">Contact & Resources</p>
        <h1 className="mt-4 font-serif text-4xl text-ink md:text-5xl">
          Get in touch — or take something with you.
        </h1>
        <p className="mt-6 text-lg text-ink-soft">
          For research collaboration, graduate supervision, conference invitations
          or media inquiries, please write — I read every message and reply within
          a working week.
        </p>
      </header>

      <div className="mt-14 grid gap-12 md:grid-cols-12">
        <section className="md:col-span-7">
          <form className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name">
                <input
                  type="text"
                  required
                  className="w-full rounded-sm border border-border bg-card px-4 py-3 text-sm outline-none focus:border-accent"
                />
              </Field>
              <Field label="Affiliation">
                <input
                  type="text"
                  className="w-full rounded-sm border border-border bg-card px-4 py-3 text-sm outline-none focus:border-accent"
                />
              </Field>
            </div>
            <Field label="Email">
              <input
                type="email"
                required
                className="w-full rounded-sm border border-border bg-card px-4 py-3 text-sm outline-none focus:border-accent"
              />
            </Field>
            <Field label="Subject">
              <select className="w-full rounded-sm border border-border bg-card px-4 py-3 text-sm outline-none focus:border-accent">
                <option>Research collaboration</option>
                <option>Graduate supervision</option>
                <option>Speaking / conference invitation</option>
                <option>Media or press</option>
                <option>Other</option>
              </select>
            </Field>
            <Field label="Message">
              <textarea
                rows={6}
                required
                className="w-full resize-none rounded-sm border border-border bg-card px-4 py-3 text-sm outline-none focus:border-accent"
              />
            </Field>
            <div>
              <button
                type="submit"
                className="rounded-sm bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper hover:bg-accent"
              >
                Send message
              </button>
            </div>
          </form>
        </section>

        <aside className="space-y-10 md:col-span-5 md:border-l md:border-border md:pl-10">
          <section>
            <p className="eyebrow">Direct channels</p>
            <dl className="mt-4 space-y-4 text-sm">
              {channels.map((c) => (
                <div key={c.label}>
                  <dt className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
                    {c.label}
                  </dt>
                  <dd className="mt-1 text-ink">
                    {c.href ? (
                      <a href={c.href} className="hover:text-accent">
                        {c.value}
                      </a>
                    ) : (
                      c.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <p className="eyebrow">Academic profiles</p>
            <ul className="mt-4 space-y-2 text-sm">
              {profiles.map((p) => (
                <li key={p.label}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink hover:text-accent"
                  >
                    {p.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      <section className="mt-24">
        <span className="rule-divider" />
        <h2 className="mt-4 font-serif text-3xl text-ink">Useful resources</h2>
        <div className="mt-10 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {resources.map((r) => (
            <div key={r.title} className="bg-card p-8">
              <h3 className="font-serif text-lg text-ink">{r.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {r.body}
              </p>
              <a
                href="#"
                className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:underline"
              >
                Browse →
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
        {label}
      </span>
      <span className="mt-2 block">{children}</span>
    </label>
  );
}
