# Raje Abhilash — Portfolio

A responsive AI and full-stack engineering portfolio built with React, Vite, Tailwind CSS, Three.js,
and Lucide. The hero uses a lazily loaded 3D visual with a static fallback for reduced-motion and
WebGL-unavailable browsers. The renderer is a separate production chunk (~132 KB gzip), so it does
not inflate the initial app bundle. Project interactions are local demos and do not call a backend.

## Requirements

- Node.js 22 or later
- npm

## Run locally

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Quality checks

Run these before opening a pull request:

```sh
npm run format:check
npm run lint
npm test
npm audit --audit-level=high
npm run build
```

`npm run preview` serves the production build locally after `npm run build`.

## GitHub Pages

The site is built into `dist/` and deployed from the `main` branch after all quality checks pass.
In repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.
The site uses the root path, as expected for `rajeabhilash.github.io`.

Pull requests run formatting, lint, tests, dependency audit, and the production build. Dependabot
checks npm and GitHub Actions updates weekly; CodeQL scans JavaScript/TypeScript. See
[CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md) for project policies.
