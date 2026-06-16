import { Link } from "@tanstack/react-router";

const profiles = [
  { label: "Google Scholar", href: "https://scholar.google.com/" },
  { label: "ORCID", href: "https://orcid.org/" },
  { label: "ResearchGate", href: "https://www.researchgate.net/" },
  { label: "Email", href: "mailto:tariq.zahid@example.edu" },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/50">
      <div className="container-prose grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow">Correspondence</p>
          <h3 className="mt-3 font-serif text-2xl text-ink">
            Department of Zoology
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Faculty of Biological Sciences<br />
            University of Karachi, Pakistan<br />
            Office Hours: Tue & Thu, 14:00–16:00
          </p>
        </div>

        <div className="md:col-span-4">
          <p className="eyebrow">Navigation</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            <li><Link to="/about" className="hover:text-accent">Biography & CV</Link></li>
            <li><Link to="/research" className="hover:text-accent">Research & Projects</Link></li>
            <li><Link to="/publications" className="hover:text-accent">Publications</Link></li>
            <li><Link to="/blog" className="hover:text-accent">Writing & Field Notes</Link></li>
            <li><Link to="/contact" className="hover:text-accent">Contact</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow">Profiles</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {profiles.map((p) => (
              <li key={p.label}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent"
                >
                  {p.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-prose flex flex-col items-start justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Tariq Zahid. All rights reserved.</p>
          <p className="font-serif italic">“To study an animal is to read a page of the world.”</p>
        </div>
      </div>
    </footer>
  );
}
