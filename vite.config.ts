import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";

export default defineConfig(async ({ command }) => {
  const plugins = [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      importProtection: {
        behavior: "error" as const,
        client: {
          files: ["**/server/**"],
          specifiers: ["server-only"],
        },
      },
      // Route TanStack Start's bundled SSR entry to src/server.ts (our SSR error wrapper).
      server: { entry: "server" },
    }),
    viteReact(),
  ];

  // Nitro deploy adapter — only during builds. Platform auto-detection picks
  // the right preset: Vercel (VERCEL=1), Cloudflare Pages, Netlify, etc.
  if (command === "build") {
    const { nitro } = await import("nitro/vite");
    plugins.push(
      nitro({
        // Default preset when running locally (`vite build` without VERCEL=1).
        // On Vercel's CI, the `vercel` preset wins automatically via env detection.
        defaultPreset: "cloudflare-module",
      }),
    );
  }

  return {
    plugins,
    resolve: {
      alias: { "@": `${process.cwd()}/src` },
      // Prevent duplicate instances of React and TanStack packages in SSR builds.
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    server: {
      host: "::",
      port: 8080,
      // macOS file-watching stability — prevents premature reloads while files
      // are still being written (e.g. by editors, codegen, git checkout).
      watch: {
        awaitWriteFinish: {
          stabilityThreshold: 1000,
          pollInterval: 100,
        },
      },
    },
  };
});
