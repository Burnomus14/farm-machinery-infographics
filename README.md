# Agricultural Engineering Teaching Infographics

An educational portfolio of tractor engine, clutch, transmission, and final drive infographics.

## GitHub Pages deployment

This repository is configured to publish as a GitHub Pages project site at:

<https://burnomus14.github.io/farm-machinery-infographics/>

The workflow in `.github/workflows/deploy.yml` builds and deploys the site when changes are pushed to `main`. In the repository's **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**. The first deployment starts when the workflow runs.

The site is statically generated at build time. M-Pesa checkout needs a secure server and is unavailable on GitHub Pages; the Support page points visitors to Contact instead.

To build locally, install Bun, then run:

```sh
bun install --frozen-lockfile
bun run build
```
