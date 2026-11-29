# Raje Abhilash — Portfolio

A side-scrolling portfolio world built with React, Vite, Three.js, and Lucide. Five horizontally
navigable zones combine a continuous 3D environment, interactive project cards, resume-backed career
highlights, and layered project-detail modals. The WebGL world is lazy-loaded; a CSS environment
remains available when WebGL is unavailable. Project previews and system-flow diagrams are local
illustrations and do not call a backend.

## Requirements

- Node.js 22 or later
- npm

## Run locally

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Explore the portfolio

- Use the top navigation or the lower progress controls to jump between zones.
- Scroll vertically/horizontally, swipe left or right, or use the arrow keys / A and D to move
  through the world.
- Scroll or drag horizontally across the project deck, then open a project card for its details.
- Press Escape to close an open project modal.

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
In repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The
site uses the root path, as expected for `rajeabhilash.github.io`.

Pull requests run formatting, lint, tests, dependency audit, and the production build. Dependabot
checks npm and GitHub Actions updates weekly; CodeQL scans JavaScript/TypeScript. See
[CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md) for project policies.
