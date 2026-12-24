<div align="center">

# smoui

**Animated React components with real craft.**<br />
Spring motion and five named styles that restyle everything at once. 293 components, built on [motion](https://motion.dev).

[![npm version](https://img.shields.io/npm/v/@ashutoshswamy/smoui?color=15140f&label=npm)](https://www.npmjs.com/package/@ashutoshswamy/smoui)
[![types](https://img.shields.io/badge/types-included-3178c6)](#typescript)
[![license](https://img.shields.io/badge/license-MIT-15140f)](./LICENSE)

[**Documentation**](https://smoui.ashutoshswamy.in) &nbsp;·&nbsp; [GitHub](https://github.com/ashutoshswamy/smoui) &nbsp;·&nbsp; [Report a bug](https://github.com/ashutoshswamy/smoui/issues)

</div>

<br />

```sh
npm install @ashutoshswamy/smoui
```

```tsx
import { PhoneInput, ApprovalGate } from "@ashutoshswamy/smoui";

<PhoneInput label="Mobile number" defaultCountry="IN" />;
```

No provider, no config file, no stylesheet. Needs React 18 or newer; `motion` is installed with the package.

## What is in it

| Area               | Examples                                                                             |
| ------------------ | ------------------------------------------------------------------------------------ |
| **Inputs**         | PhoneInput (with flags), AddressAutocomplete, AmountInput, OtpInput, pickers          |
| **Agents and AI**  | ToolCallCard, ApprovalGate, PlanList, AgentTrace, SubagentPanel, Citation, CostMeter  |
| **Cards**          | Profile, product, pricing, booking, ticket and team cards                             |
| **Charts**         | Area, bar, line, donut, radar, heatmap, candlestick, funnel, treemap                  |
| **Data**           | DataTable, KpiGrid, Leaderboard, Kanban, Timeline                                     |
| **Auth**           | Sign-in and sign-up, passkeys, magic link, two-factor, recovery codes                 |
| **Finance**        | Credit card, card form, exchange rates, savings goal, transactions                    |
| **Media and text** | Players, waveform scrubber, text reveal, scramble, marquee, typewriter                |

Live previews, code and props for every component are in the [docs site](https://smoui.ashutoshswamy.in).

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

Components use flat `currentColor` fills. Set any of these on `:root`. All are optional and all have fallbacks.

| Variable                                  | Used for                                       |
| ----------------------------------------- | ---------------------------------------------- |
| `--smoui-accent` / `--smoui-on-accent`    | Highlights, active states, bars                |
| `--smoui-surface`                         | Opaque menus, popovers and hover cards         |
| `--smoui-inverse` / `--smoui-on-inverse`  | Tooltips, primary buttons                      |
| `--smoui-positive` / `--smoui-negative`   | Success and error colours                      |
| `--smoui-warning`                         | Budgets near their cap, risk labels            |
| `--smoui-ink`                             | Text inside portals                            |
| `--smoui-mono`                            | Typeface for code, keys and hex values         |
| `--smoui-ring`                            | The gap colour behind stacked avatars          |
| `--smoui-knob`                            | Slider and dial knobs                          |

Components are styled inline. Where a component's docs say it uses Tailwind classes, add `smoui` to your Tailwind sources.

## Accessibility

Every animation honours `prefers-reduced-motion`. Controls are real elements with accessible names, and live changes are announced with `aria-live`. Focus is shown as a change of fill, not an outline ring, so keep a visible focus style on the controls around smoui components if your audience relies on keyboard focus.

## TypeScript

Types ship with the package. Component props are exported with each component.

```ts
import type { ApprovalGateProps, PlanStep, TraceSpan } from "@ashutoshswamy/smoui";
```

## License

[MIT](./LICENSE) © 2026 Ashutosh Swamy
