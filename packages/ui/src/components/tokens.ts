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
export const FILL1 = fill(5);
export const FILL2 = fill(9);
export const FILL3 = fill(14);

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
/** Text color for content rendered outside the component tree (portals). */
export const INK = "var(--smoui-ink, CanvasText)";

/** Focus ring as a box-shadow, so it follows the radius and takes no layout. */
export const RING = (_on: boolean) => "none"; // focus shows as a fill change, no ring
