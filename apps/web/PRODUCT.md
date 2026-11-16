# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Designer-developers: people who care about craft, building landing pages and portfolios in React/Next, who want distinctive, art-directed motion that does not look like every other library.

## Product Purpose
smoui is an npm package of animated React components (built on `motion`, styled with Tailwind) plus a showcase site with live previews, install commands, usage code and props tables. Success: a designer-developer finds a component, sees it move, copies it in minutes.

## Positioning
Fewer, art-directed components with real craft, not a catalogue of generic effects.

## Capabilities and Constraints
- React 18+, `motion` peer dependency, Tailwind classes.
- npm workspaces monorepo: `packages/ui` (package `@ashutoshswamy/smoui`), `apps/web` (Next.js 15, Tailwind v4).
- Every component must honor `prefers-reduced-motion`.
- Existing: see packages/ui/src/index.ts. Design rules: flat fills, no strokes or shadows, spring presets in components/tokens.ts, theme via --smoui-* CSS vars.
- Docs pages come from `apps/web/lib/registry.tsx`.

## Evidence on Hand
No testimonials, users, or benchmarks exist yet. Do not fabricate any.

## Icons
Heroicons only (site: `@heroicons/react`; library: inline paths in `packages/ui/src/components/icons.ts`). No other icon sets.

## Product Principles
1. Craft over catalogue: each component earns its place.
2. Motion must communicate something.
3. Accessible by default (reduced motion).
4. Copy-in speed: install, import, done.
