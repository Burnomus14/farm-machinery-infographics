## Goal

Merge the Farm Machinery & Power teaching portfolio (currently at `id-preview--68aaaf9e...lovable.app`) into this project as a second, independent section, with a landing chooser that lets visitors pick either portfolio.

## Blocker — action needed from you

I can only see the other project's public preview text, not its source code, components, or 3D/image assets. To pull real code I need it in this workspace.

Please do this first:
1. Open the Farm Machinery project → project name (top-left) → Settings → Project → General → **Transfer workspace** → move it into the same workspace as this project.
2. Come back here and @-mention it in chat (type `@` and pick it) so I get cross-project read access.
3. Reply "ready" and I'll start the merge.

Until that's done I cannot faithfully carry over its routes, components, 3D scenes, animations, quiz logic, or images — recreating from a preview screenshot would be a different site.

## Merge plan (executed after transfer)

### 1. New landing chooser
- Replace the current `/` (Agri-Engineering hero) with a full-screen chooser at `/`:
  - Two large glass cards: **Agricultural Engineering Infographics** and **Farm Machinery & Power**.
  - Each card links into its section's own home.
- Move current home content to `/infographics` (Infographics section home).
- Farm Machinery section home lives at `/farm-machinery`.

### 2. Two independent sections
Each section keeps its own header nav, hero, and pages. `SiteLayout` becomes section-aware: it reads the current URL prefix and renders the matching nav + a small "Switch section" control back to `/`.

- **Infographics section** (existing, unchanged content):
  - `/infographics`, `/tractor-engine`, `/clutch-system`, `/transmission-system`, `/final-drive`, `/gallery`, `/about`
- **Farm Machinery section** (ported from the other project):
  - `/farm-machinery` (hero + stats + module grid)
  - `/farm-machinery/four-stroke`
  - `/farm-machinery/two-stroke`
  - `/farm-machinery/hydraulic-system`
  - `/farm-machinery/farm-implements`
  - `/farm-machinery/engine-systems` (index + `cooling-system`, `fuel-system`, `transmission` children)
  - `/farm-machinery/quiz`
  - `/farm-machinery/videos`
  - The Farm Machinery `/tractor-engine` page will be nested at `/farm-machinery/tractor-engine` to avoid clashing with the existing route.
- **Shared across both**: `/dedication`, `/support`, `/contact`, floating Buy‑me‑a‑coffee button, footer.

### 3. Porting the Farm Machinery code
Once the project is in the workspace, I'll:
- Copy its `src/routes/*`, related `src/components/*`, `src/lib/*`, and `src/assets/*` under a namespaced folder (`src/farm-machinery/`) and rewrite route file paths + `createFileRoute` strings to the `/farm-machinery/...` prefix.
- Install any missing dependencies it uses (e.g. `three`, `@react-three/fiber`, `@react-three/drei`, animation/quiz libs) via `bun add`.
- Reconcile design tokens: keep this project's Poppins + green/dark-gray palette as the shared shell; the Farm Machinery section retains its own accent styling inside its pages.
- Give each new route its own `head()` metadata (title, description, og:title, og:description); add og:image only at leaf routes where a hero image exists.

### 4. Navigation & polish
- Section-aware top nav (Infographics links vs Farm Machinery links) driven by the URL prefix.
- Persistent "Switch section" button in the header linking back to `/`.
- Update Dedication page cross-links so it's reachable from either section.
- Smooth page transitions preserved via existing framer-motion setup.

### 5. Out of scope
- No changes to backend/M-Pesa logic.
- No new payment providers.
- No design overhaul of existing Infographics pages beyond the nav wrapper.

## What I need from you now

Confirm the transfer + @-mention, or tell me to proceed by rebuilding the Farm Machinery section from scratch using the preview as a reference (lower fidelity — 3D scenes and original assets will be substituted).