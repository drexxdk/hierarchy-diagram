# Smart Tree Workspace

This repository is now split into a package-first workspace:

- `packages/hierarchy-diagram`: the reusable `smart-tree` package
- `apps/demo`: the Next.js demo app that exercises the package in development

## Commands

Run the demo app:

```bash
yarn dev
```

Validate the workspace:

```bash
yarn lint
yarn build
yarn test
```

`yarn build` now builds the `smart-tree` package into `packages/hierarchy-diagram/dist` before building the demo app.

## Package Docs

The package-specific API and usage guide now live in `packages/hierarchy-diagram/README.md`.
