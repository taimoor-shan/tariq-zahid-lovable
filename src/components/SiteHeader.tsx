import { Link } from "@tanstack/react-router";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/research", label: "Research" },
  { to: "/publications", label: "Publications" },
  { to: "/blog", label: "Writing" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="container-prose flex h-16 items-center justify-between">
        <Link to="/" className="group flex items-baseline gap-2">
          <span className="font-serif text-lg font-semibold tracking-tight text-ink">
            Dr. Tariq Zahid
          </span>
          <span className="hidden text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground sm:inline">
            Zoology · Research
          </span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="text-sm text-ink-soft transition-colors hover:text-ink"
              activeProps={{
                className: "text-ink font-semibold",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/contact"
          className="hidden rounded-sm border border-ink px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-paper md:inline-block"
        >
          Collaborate
        </Link>
      </div>
      {/* mobile nav */}
      <nav className="flex gap-5 overflow-x-auto border-t border-border px-6 py-2 md:hidden">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            activeOptions={{ exact: item.to === "/" }}
            className="whitespace-nowrap text-xs text-ink-soft"
            activeProps={{ className: "text-ink font-semibold" }}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
