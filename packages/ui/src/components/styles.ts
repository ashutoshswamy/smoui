// The named styles. Plain data with no React in it, so a server file can import it too (published as "@ashutoshswamy/smoui/styles").

export const STYLE_NAMES = ["soft", "outline", "raised", "round", "sharp"] as const;
export type StyleName = (typeof STYLE_NAMES)[number];

const tint = (pct: number) => `color-mix(in srgb, currentColor ${pct}%, transparent)`;

/** Every variable a style may set. "initial" clears it, so a style nested inside another starts clean. */
const CLEAR = {
  "--smoui-radius": "initial", // multiplies the corners of controls
  "--smoui-radius-panel": "initial", // the same for cards, menus and dialogs
  "--smoui-pill": "initial", // corner of free-standing buttons, chips and tracks
  "--smoui-edge": "initial", // box-shadow on controls and panels, so it takes no layout
  "--smoui-lift": "initial", // box-shadow on solid buttons
  "--smoui-fill-1": "initial",
  "--smoui-fill-2": "initial",
  "--smoui-fill-3": "initial",
};
export type StyleVars = Record<keyof typeof CLEAR, string>;

const SET: Record<StyleName, Partial<StyleVars>> = {
  soft: {},
  outline: {
    "--smoui-radius": "0.75", "--smoui-pill": "9px",
    "--smoui-edge": `inset 0 0 0 1px ${tint(22)}`,
    "--smoui-fill-1": tint(3), "--smoui-fill-2": tint(6), "--smoui-fill-3": tint(13),
  },
  raised: {
    "--smoui-edge": `inset 0 0 0 1px ${tint(7)}, 0 1px 2px rgb(0 0 0 / 0.1), 0 3px 8px -2px rgb(0 0 0 / 0.1)`,
    "--smoui-lift": "inset 0 1px 0 rgb(255 255 255 / 0.18), 0 1px 2px rgb(0 0 0 / 0.24), 0 3px 8px -2px rgb(0 0 0 / 0.2)",
  },
  round: { "--smoui-radius": "1.7", "--smoui-radius-panel": "1.25", "--smoui-pill": "999px" },
  sharp: { "--smoui-radius": "0", "--smoui-pill": "0px" },
};

/** The CSS variables of one style. Spread them on any element, or write them to :root. */
export const styleVars = (name: StyleName): StyleVars => ({ ...CLEAR, ...SET[name] });
