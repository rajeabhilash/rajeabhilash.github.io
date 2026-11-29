# Contributing

## Development setup

Use Node.js 22 or later. Run `npm ci` to install the lockfile-pinned dependencies, then `npm run dev`
to start the local Vite server.

## Pull requests

1. Create a focused branch from `main`.
2. Keep changes scoped, accessible, responsive, and consistent with the existing design.
3. Update documentation when behavior or setup changes.
4. Run all quality checks below and include their results in the pull request.
5. Never commit credentials, private data, generated `dist/` output, or `node_modules/`.

```sh
npm run format:check
npm run lint
npm test
npm audit --audit-level=high
npm run build
```

Pull requests to `main` must pass the **Quality checks** workflow before deployment. Reviewers should
confirm user-facing behavior, accessibility, responsive layouts, and any security-sensitive changes.

## Repository protection

Repository administrators should protect `main` in GitHub settings: require pull requests and the
**Quality checks** status, block force-pushes and branch deletion, and require conversation
resolution. Require an approval when a second reviewer is available. Enable secret scanning and
push protection in repository security settings where available; those controls cannot be enforced
by files in this repository.
