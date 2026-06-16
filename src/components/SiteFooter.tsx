import { Link } from "@tanstack/react-router";
import { getNavigation } from "@/lib/content/getNavigation";
import { getSiteConfig } from "@/lib/content/getSiteConfig";
import { getContact } from "@/lib/content/getContact";

export function SiteFooter() {
  const { footerNav, footerSectionLabels } = getNavigation();
  const { footer } = getSiteConfig();
  const { profiles } = getContact();

  return (
    <footer className="mt-24 border-t border-border bg-secondary/50">
      <div className="container-prose grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow">{footerSectionLabels.correspondence}</p>
          <h3 className="mt-3 font-serif text-2xl text-ink">
            {footer.department}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {footer.address[0]}<br />
            {footer.address[1]}<br />
            {footer.officeHours}
          </p>
        </div>

        <div className="md:col-span-4">
          <p className="eyebrow">{footerSectionLabels.navigation}</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {footerNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow">{footerSectionLabels.profiles}</p>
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
          <p>
            {footer.copyrightTemplate.replace(
              "{year}",
              String(new Date().getFullYear())
            )}
          </p>
          <p className="font-serif italic">{footer.quote}</p>
        </div>
      </div>
    </footer>
  );
}
