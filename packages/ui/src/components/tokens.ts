// Shared design tokens. Internal: not exported from the package.

/** Spring presets (stiffness, damping). Bouncy ones are for transforms only. */
export const SPRING = {
  follow: { type: "spring", stiffness: 900, damping: 50 }, // held by the pointer: no overshoot, no lag
  settle: { type: "spring", stiffness: 280, damping: 22 }, // landing on a value: one small overshoot
  soft: { type: "spring", stiffness: 260, damping: 24 }, // large moves: panels, sheets
  lead: { type: "spring", stiffness: 620, damping: 36 }, // stretch: edge facing the move
  trail: { type: "spring", stiffness: 190, damping: 19 }, // stretch: edge that lags
  pop: { type: "spring", stiffness: 520, damping: 16 }, // icon or number pop
  fade: { type: "spring", stiffness: 420, damping: 32 }, // opacity and small slides
  calm: { type: "spring", stiffness: 260, damping: 34 }, // overdamped: safe for anything that must not overshoot
} as const;

/** Spring on the move, tween on opacity and blur (a spring would overshoot into negative blur). */
export const FADE_BLUR = {
  default: SPRING.fade,
  opacity: { duration: 0.2 },
  filter: { duration: 0.2 },
} as const;

/** Flat fills, no strokes. Built from currentColor so they follow the text color. */
export const fill = (pct: number) => `color-mix(in srgb, currentColor ${pct}%, transparent)`;
export const FILL1 = `var(--smoui-fill-1, ${fill(5)})`;
export const FILL2 = `var(--smoui-fill-2, ${fill(9)})`;
export const FILL3 = `var(--smoui-fill-3, ${fill(14)})`;

/** Corner radius that follows the current style (see styles.ts). 99 and up means a pill. On an element with layout or layoutId use useCorner instead. */
export const corner = (n: number) =>
  n >= 99 ? "var(--smoui-pill, 12px)" : `calc(${n}px * ${n > 16 ? "var(--smoui-radius-panel, var(--smoui-radius, 1))" : "var(--smoui-radius, 1)"})`;
/** Box-shadows the current style adds: EDGE to tinted controls and panels, LIFT to solid buttons. None by default. */
export const EDGE = "var(--smoui-edge, none)";
export const LIFT = "var(--smoui-lift, none)";

/** Theme hooks with fallbacks. Set these on :root to match your site. */
export const ACCENT = "var(--smoui-accent, currentColor)";
/** Opaque raised surface for menus and popovers (no stroke, so it must differ from the page). */
export const SURFACE = "var(--smoui-surface, color-mix(in srgb, Canvas 90%, CanvasText))";
export const INVERSE = "var(--smoui-inverse, CanvasText)";
export const ON_INVERSE = "var(--smoui-on-inverse, Canvas)";
export const ON_ACCENT = "var(--smoui-on-accent, Canvas)";
export const POSITIVE = "var(--smoui-positive, #1f9d55)";
export const ON_POSITIVE = "var(--smoui-on-positive, #071b0d)";
export const NEGATIVE = "var(--smoui-negative, #e5484d)";
export const WARNING = "var(--smoui-warning, #d9930d)";
/** Accent at a given strength, for charts that need several tones of one color. */
export const tone = (pct: number) => `color-mix(in srgb, ${ACCENT} ${pct}%, transparent)`;
export const HEART = "var(--smoui-heart, #ff4d6d)";
/** Free-standing object fill (island, goo bubbles): opaque, distinct from the page. */
export const OBJECT = "var(--smoui-object, color-mix(in srgb, CanvasText 14%, Canvas))";
/** Typeface for code, keys and hex values. */
export const MONO = "var(--smoui-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace)";
/** Text color for content rendered outside the component tree (portals). */
export const INK = "var(--smoui-ink, CanvasText)";

/** Box-shadow for fields. Focus shows as a fill change, so this is the style's edge whether focused or not. */
export const RING = (_on: boolean) => EDGE;
