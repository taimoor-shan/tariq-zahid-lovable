import { createFileRoute } from "@tanstack/react-router";
import { getContact } from "@/lib/content/getContact";
import { getResources } from "@/lib/content/getResources";
import { getNavigation } from "@/lib/content/getNavigation";
import { getSEO } from "@/lib/content/getSiteConfig";

const contactData = getContact();
const resourcesData = getResources();
const { labels } = getNavigation();
const seo = getSEO();

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: seo.pages.contact.title },
      { name: "description", content: seo.pages.contact.description },
      { property: "og:title", content: seo.pages.contact.ogTitle },
      {
        property: "og:description",
        content: seo.pages.contact.ogDescription,
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="container-prose py-20">
      <header className="max-w-3xl">
        <p className="eyebrow">{contactData.eyebrow}</p>
        <h1 className="mt-4 font-serif text-4xl text-ink md:text-5xl">
          {contactData.heading}
        </h1>
        <p className="mt-6 text-lg text-ink-soft">{contactData.intro}</p>
      </header>

      <div className="mt-14 grid gap-12 md:grid-cols-12">
        <section className="md:col-span-7">
          <form className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              {contactData.form.fields.slice(0, 2).map((f) => (
                <Field key={f.name} label={f.label}>
                  <input
                    type={f.type}
                    required={f.required}
                    className="w-full rounded-sm border border-border bg-card px-4 py-3 text-sm outline-none focus:border-accent"
                  />
                </Field>
              ))}
            </div>
            {contactData.form.fields.slice(2).map((f) => {
              if (f.type === "textarea") {
                return (
                  <Field key={f.name} label={f.label}>
                    <textarea
                      rows={6}
                      required={f.required}
                      className="w-full resize-none rounded-sm border border-border bg-card px-4 py-3 text-sm outline-none focus:border-accent"
                    />
                  </Field>
                );
              }
              if (f.type === "select") {
                return (
                  <Field key={f.name} label={f.label}>
                    <select className="w-full rounded-sm border border-border bg-card px-4 py-3 text-sm outline-none focus:border-accent">
                      {contactData.form.subjectOptions.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </Field>
                );
              }
              return (
                <Field key={f.name} label={f.label}>
                  <input
                    type={f.type}
                    required={f.required}
                    className="w-full rounded-sm border border-border bg-card px-4 py-3 text-sm outline-none focus:border-accent"
                  />
                </Field>
              );
            })}
            <div>
              <button
                type="submit"
                className="rounded-sm bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper hover:bg-accent"
              >
                {labels.sendMessage}
              </button>
            </div>
          </form>
        </section>

        <aside className="space-y-10 md:col-span-5 md:border-l md:border-border md:pl-10">
          <section>
            <p className="eyebrow">{contactData.directChannelsEyebrow}</p>
            <dl className="mt-4 space-y-4 text-sm">
              {contactData.channels.map((c) => (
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
            <p className="eyebrow">{contactData.academicProfilesEyebrow}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {contactData.profiles.map((p) => (
                <li key={p.id}>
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
        <h2 className="mt-4 font-serif text-3xl text-ink">
          {resourcesData.heading}
        </h2>
        <div className="mt-10 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {resourcesData.list.map((r) => (
            <div key={r.id} className="bg-card p-8">
              <h3 className="font-serif text-lg text-ink">{r.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {r.body}
              </p>
              <a
                href="#"
                className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:underline"
              >
                {labels.browse}
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
        {label}
      </span>
      <span className="mt-2 block">{children}</span>
    </label>
  );
}
