// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    // This is a GitHub project site, so all assets are served beneath the repo name.
    base: "/farm-machinery-infographics/",
  },
  // Generate a Pages-ready static artifact through Nitro, which owns this app's build output.
  nitro: {
    preset: "github_pages",
  },
  tanstackStart: {
    router: {
      basepath: "/farm-machinery-infographics",
    },
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Nitro's GitHub Pages preset handles static generation for this Lovable setup.
    prerender: {
      enabled: false,
    },
  },
});
