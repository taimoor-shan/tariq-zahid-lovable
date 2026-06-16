import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { useEffect, useRef } from "react";

// ---------------------------------------------------------------------------
// The /admin route serves a standalone HTML page that loads the Decap CMS
// SPA.  Decap CMS v3's CMS.init({ config }) expects a JavaScript **object**,
// not a YAML string.  Because TanStack Start's dev server shadows the entire
// /admin/* path, the CMS cannot fetch /admin/config.yml (it would 404).  We
// work around this by reading the YAML config from disk, parsing it to a JS
// object, and embedding it as JSON in the HTML.
//
// In production (Cloudflare Workers) node:fs is unavailable; the route falls
// back to auto-init and the platform serves /admin/config.yml as a static
// file, so the CMS fetches it normally.
// ---------------------------------------------------------------------------

function buildAdminHtml(configJson: string | null): string {
  // When we have the parsed config, embed it as a JS object and use manual
  // init to prevent Decap CMS from trying to fetch /admin/config.yml (which
  // would 404 in the TanStack dev server).
  if (configJson !== null) {
    return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Content Manager</title>
</head>
<body>
  <script>
    // Must be set BEFORE the CMS script loads so auto-init is skipped.
    window.CMS_MANUAL_INIT = true;
  </script>
  <script src="https://unpkg.com/decap-cms@^3/dist/decap-cms.js"></script>
  <script>
    // Pass the config as a JS object (what Decap CMS init() expects).
    var __conf = ${configJson};
    window.CMS.init({ config: __conf });
  </script>
</body>
</html>`;
  }

  // Fallback — no config available.  Let Decap CMS auto-init, which will
  // try to fetch /admin/config.yml.  This works on platforms that serve
  // public/admin/config.yml as a static file (Cloudflare Workers, etc.).
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Content Manager</title>
</head>
<body>
  <script src="https://unpkg.com/decap-cms@^3/dist/decap-cms.js"></script>
</body>
</html>`;
}

export const Route = createFileRoute("/admin")({
  server: {
    handlers: {
      GET: async () => {
        let configJson: string | null = null;

        try {
          // Read the YAML config from disk (local dev only — Node.js / Bun).
          const { readFileSync } = await import("node:fs");
          const { join } = await import("node:path");
          const { parse: parseYaml } = await import("yaml");

          const configYaml = readFileSync(
            join(process.cwd(), "public", "admin", "config.yml"),
            "utf-8",
          );

          // Parse YAML → JS object, then serialize as JSON for embedding.
          const configObject = parseYaml(configYaml);
          configJson = JSON.stringify(configObject);
        } catch {
          // Non-Node runtime (e.g. Cloudflare Workers) or parse failure.
          // Fall back to auto-init — the platform serves the static file
          // at /admin/config.yml, so Decap CMS can fetch it normally.
        }

        const html = buildAdminHtml(configJson);
        return new Response(html, {
          headers: { "Content-Type": "text/html; charset=utf-8" },
        });
      },
    },
  },
  // Client-side fallback — when navigating via the SPA router we force a
  // full-page reload so the standalone HTML shell is used instead of
  // rendering inside the TanStack app layout (header / footer).
  component: AdminPage,
});

function AdminPage() {
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    // If the standalone admin page has already been SSR'd the Decap CMS
    // script is already in the DOM — nothing to do.
    if (document.querySelector("script[src*='decap-cms']")) return;

    // Client-side navigation → force a full page load.
    window.location.reload();
  }, []);

  return null;
}
