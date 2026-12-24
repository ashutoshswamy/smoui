<div align="center">

# smoui

**Animated React components with real craft.**<br />
Spring motion and five named styles that restyle everything at once. 293 components, each with a live preview, copyable code and a props table.

[**Documentation**](https://smoui.ashutoshswamy.in) &nbsp;·&nbsp; [GitHub](https://github.com/ashutoshswamy/smoui) &nbsp;·&nbsp; [Report a bug](https://github.com/ashutoshswamy/smoui/issues)

[![npm version](https://img.shields.io/npm/v/@ashutoshswamy/smoui?color=15140f&label=npm)](https://www.npmjs.com/package/@ashutoshswamy/smoui)
[![license](https://img.shields.io/badge/license-MIT-15140f)](./LICENSE)
[![types](https://img.shields.io/badge/types-included-3178c6)](#typescript)
[![built on](https://img.shields.io/badge/built%20on-motion-30d158)](https://motion.dev)

</div>

<br />

```tsx
import { PhoneInput, ToolCallCard } from "@ashutoshswamy/smoui";

<PhoneInput label="Mobile number" defaultCountry="IN" />;
```

Install, import, use. No provider, no config file.

## Contents

[Why smoui](#why-smoui) · [Install](#install) · [Quick start](#quick-start) · [What is in it](#what-is-in-it) · [Agent components](#agent-components) · [Styles](#styles) · [Theming](#theming) · [Accessibility](#accessibility) · [TypeScript](#typescript) · [Repo layout](#repo-layout) · [Development](#development) · [Adding a component](#adding-a-component) · [Author](#author)

## Why smoui

|                       |                                                                                                            |
| --------------------- | ---------------------------------------------------------------------------------------------------------- |
| **Fewer, crafted**    | Each component has one job and one moment of motion worth watching, not a catalogue of generic effects.    |
| **One style, everywhere** | Pick `soft`, `outline`, `raised`, `round` or `sharp` and buttons, fields, cards and menus all follow.  |
| **Spring motion**     | Shared spring presets (`settle`, `soft`, `pop`, `calm`) keep movement consistent across the whole library. |
| **Themeable**         | A handful of optional `--smoui-*` CSS variables, all with fallbacks. Light and dark follow `currentColor`. |
| **Built for agents**  | Tool calls, approval gates, plans, traces, subagents, terminal output, diffs, memory, citations and cost.  |
| **Typed**             | Every component and prop type is exported.                                                                 |
| **Respects the user** | Every animation honours `prefers-reduced-motion`.                                                          |

## Install

Copy a component's source into your project with the shadcn CLI:

```sh
npx shadcn@latest add https://smoui.ashutoshswamy.in/r/button.json
```

It lands in `components/smoui/` with the helpers it needs, and it is yours to edit. To use short names, add `"@smoui": "https://smoui.ashutoshswamy.in/r/{name}.json"` under `registries` in `components.json`, then run `npx shadcn@latest add @smoui/button`. To match an existing shadcn theme, add `@smoui/theme`.

Or install everything as a package:

```sh
npm install @ashutoshswamy/smoui
```

Needs React 18 or newer. `motion` is installed with the package.

## Quick start

Import a component and render it. Nothing to mount, no stylesheet to load.

```tsx
import { ApprovalGate } from "@ashutoshswamy/smoui";

export function SendEmailStep() {
  return (
    <ApprovalGate
      name="send_email"
      risk="high"
      input={{ to: "mara@northfield.co", subject: "Invoice 2041 is overdue" }}
      onApprove={(input, always) => run(input, always)}
      onDeny={cancel}
    />
  );
}
```

Components are styled inline. Where a component's docs say it uses Tailwind classes, add `smoui` to your Tailwind sources.

## What is in it

| Area               | Examples                                                                             |
| ------------------ | ------------------------------------------------------------------------------------ |
| **Primitives**     | Button, Input, Textarea, Field, Card, Table, Alert, Toaster, ScrollArea, Collapsible |
| **Inputs**         | PhoneInput (with flags), AddressAutocomplete, AmountInput, OtpInput, pickers         |
| **Agents and AI**  | ToolCallCard, ApprovalGate, PlanList, AgentTrace, SubagentPanel, Citation, CostMeter |
| **Cards**          | Profile, product, pricing, booking, ticket and team cards                            |
| **Charts**         | Area, bar, line, donut, radar, heatmap, candlestick, funnel, treemap                 |
| **Data**           | DataTable, KpiGrid, Leaderboard, Kanban, Timeline                                    |
| **Auth**           | Sign-in and sign-up, passkeys, magic link, two-factor, recovery codes                |
| **Finance**        | Credit card, card form, exchange rates, savings goal, transactions                   |
| **Media and text** | Players, waveform scrubber, text reveal, scramble, marquee, typewriter               |

Browse every component with live previews, code and props in the docs site (`apps/web`).

## Agent components

Fifteen components for products that put an AI agent in front of a person.

| Component         | What it does                                                                    |
| ----------------- | ------------------------------------------------------------------------------- |
| `ApprovalGate`    | Asks before a tool runs. Edit the input, approve once or always, or deny.       |
| `PlanList`        | The plan as a live checklist. Drag steps that have not started, or skip them.   |
| `AgentTrace`      | A run as a waterfall of nested spans on one shared timeline.                    |
| `SubagentPanel`   | Child agents side by side, each with a live log tail and a cancel button.       |
| `TerminalOutput`  | Streaming shell output with ANSI colours, folding, copy and the exit code.      |
| `FileDiffCard`    | A proposed file edit. Accept or reject each hunk.                               |
| `MemoryPanel`     | What the agent remembers. Pin, edit in place or forget.                         |
| `AgentStatusPill` | Ready, thinking, using a tool, waiting on you, or failed, in one morphing pill. |
| `RunControls`     | Pause, resume, stop and retry, with elapsed time and step count.                |
| `ErrorRetryCard`  | A failed call with retry, edit and retry, or skip.                              |
| `AgentPicker`     | Choose an agent by purpose, tools and cost.                                     |
| `BranchSwitcher`  | Step through regenerated versions of a reply.                                   |
| `Citation`        | An inline numbered marker with a source hover card.                             |
| `CostMeter`       | Spend against a budget, amber near the cap and red past it.                     |
| `QuestionPrompt`  | A clarifying question with options, free text and skip.                         |

`ToolCallCard`, `ToolSteps`, `ThinkingPanel`, `Sources`, `TokenMeter` and `ChatMessage` complete the set.

## Styles

A style sets corners, edges, fills and shadows for every component at once, so a button always matches the input next to it.

```tsx
import { Button, Input, StyleProvider } from "@ashutoshswamy/smoui";

<StyleProvider name="outline">
  <Input placeholder="name@company.com" />
  <Button>Subscribe</Button>
</StyleProvider>;
```

| Style     | Look                                                  |
| --------- | ----------------------------------------------------- |
| `soft`    | Flat tinted fills, 12px corners. The default.         |
| `outline` | A hairline edge, paler fills, tighter corners.        |
| `raised`  | Soft fills with a small shadow.                       |
| `round`   | Full pills for controls, wide corners for panels.     |
| `sharp`   | Square corners.                                       |

Using the shadcn CLI? `npx shadcn@latest add https://smoui.ashutoshswamy.in/r/style-outline.json` writes the same values to your `:root`.

## Theming

Components use flat `currentColor` fills. Set any of these on `:root` to match your site. All are optional and all have fallbacks.

| Variable                                 | Used for                               |
| ---------------------------------------- | -------------------------------------- |
| `--smoui-accent` / `--smoui-on-accent`   | Highlights, active states, bars        |
| `--smoui-surface`                        | Opaque menus, popovers and hover cards |
| `--smoui-inverse` / `--smoui-on-inverse` | Tooltips, primary buttons              |
| `--smoui-positive` / `--smoui-negative`  | Success and error colours              |
| `--smoui-warning`                        | Budgets near their cap, risk labels    |
| `--smoui-ink`                            | Text inside portals                    |
| `--smoui-ring`                           | The gap colour behind stacked avatars  |
| `--smoui-knob`                           | Slider and dial knobs                  |

```css
:root {
  --smoui-accent: #4c8dff;
  --smoui-positive: #1f9d55;
}
```

## Accessibility

- Every animation honours `prefers-reduced-motion` and drops to near-instant.
- Controls are real `button`, `input` and `a` elements with accessible names. Live state changes are announced through `aria-live`.
- Keyboard works everywhere: arrow keys in pickers and listboxes, `Escape` closes overlays, `Enter` confirms.
- Focus is shown as a change of fill, not an outline ring. Keep a visible focus style on controls around smoui components if your audience relies on keyboard focus.

## TypeScript

Types ship with the package. Component props are exported alongside each component.

```ts
import type {
  ApprovalGateProps,
  PlanStep,
  TraceSpan,
} from "@ashutoshswamy/smoui";
```

## Repo layout

This is an npm workspaces monorepo.

| Path                         | Purpose                                       |
| ---------------------------- | --------------------------------------------- |
| [`packages/ui`](packages/ui) | The `smoui` package                           |
| [`apps/web`](apps/web)       | Docs and showcase site (Next.js, Tailwind v4) |

## Development

```sh
npm install
npm run dev        # build the package, then start the site
npm run build:ui   # package only
npm run build      # package, then site
```

The site imports `smoui` from `packages/ui/dist`. After you edit a component, rebuild it with `npm run build:ui`, or run `npm run dev -w packages/ui` in a second terminal to rebuild on save.

## Adding a component

1. Write `packages/ui/src/components/<name>.tsx`. Export it and its prop types from `packages/ui/src/index.ts`.
2. Add a demo under `apps/web/components/` and an entry in `apps/web/lib/registry.tsx` (slug, category, description, demo, code, props). The docs page and the shadcn registry file (`/r/<slug>.json`) are built from that entry.

House rules:

- Use the shared tokens so every style reaches your component: `FILL1`-`FILL3` for tints, `corner(n)` for radii, `EDGE` on tinted controls and panels, `LIFT` on solid buttons. On an element with `layout` or `layoutId`, take the radius from `useCorner()`. No hardcoded borders or shadows.
- Spring presets come from `components/tokens.ts`.
- Heroicons only.
- Every animation honours `prefers-reduced-motion`.
- Demos use no invented metrics, quotes or logos.

## Author

Built and maintained by **Ashutosh Swamy**.

[Portfolio](https://ashutoshswamy.in) &nbsp;·&nbsp; [GitHub](https://github.com/ashutoshswamy) &nbsp;·&nbsp; [LinkedIn](https://www.linkedin.com/in/ashutoshswamy) &nbsp;·&nbsp; [X](https://x.com/ashutoshswamy_)

## License

[MIT](./LICENSE) © 2026 Ashutosh Swamy
