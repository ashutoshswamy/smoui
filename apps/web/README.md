# smoui docs

The docs and showcase site for [smoui](../../packages/ui): live previews, copyable code and a props table for every component. Built with Next.js and Tailwind v4.

## Run it

From the repo root:

```sh
npm install
npm run dev     # builds packages/ui, then starts the site
```

The site imports `@ashutoshswamy/smoui` from `packages/ui/dist`. After you change a component, rebuild it with `npm run build:ui`, or run `npm run dev -w packages/ui` in a second terminal to rebuild on save.

```sh
npm run build   # package, then site
```

## Where things live

| Path                   | What it holds                                                     |
| ---------------------- | ----------------------------------------------------------------- |
| `lib/registry.tsx`     | One entry per component: slug, category, description, demo, code, props. Docs pages are built from it. |
| `components/*-demos.tsx` | The live demos the registry points at.                          |
| `lib/shadcn.ts`, `app/r/` | The shadcn registry. Reads component source from `packages/ui/src` at build time and serves `/r/<slug>.json`. |
| `components/docs-shell.tsx` | Header, sidebar and section list around every docs and component page. |
| `app/docs/`            | Introduction, installation and theming.                           |
| `app/components/`      | The gallery and the per-component page (`[slug]`).                |
| `components/copy-button.tsx` | The one copy button used across the site.                   |
| `PRODUCT.md`           | Who the site is for and the design rules it follows.              |

## Add a component page

1. Build the component in `packages/ui/src/components/` and export it from `packages/ui/src/index.ts`.
2. Write a demo in `components/` (add `"use client"` if it uses state).
3. Add an entry to `lib/registry.tsx`. Pick a `category` from the `Category` type. The page, search and gallery card appear on their own.

Demos use no invented metrics, quotes or logos.
