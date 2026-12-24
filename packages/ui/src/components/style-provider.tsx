import type { CSSProperties, ReactNode } from "react";
import { createContext, useContext, useSyncExternalStore } from "react";
import { styleVars, type StyleName, type StyleVars } from "./styles";

/** The nearest StyleProvider's style, or null when there is none. Context reaches into portals, which CSS inheritance does not. Internal. */
export const StyleContext = createContext<StyleName | null>(null);

export interface StyleProviderProps {
  /** The look every smoui component inside takes on. */
  name: StyleName;
  children: ReactNode;
}

/** Gives every smoui component inside it one named style: buttons, fields, cards and menus change together. Adds no box of its own, and can be nested. */
export function StyleProvider({ name, children }: StyleProviderProps) {
  return <StyleContext.Provider value={name}><div style={{ display: "contents", ...styleVars(name) } as CSSProperties}>{children}</div></StyleContext.Provider>;
}

type Scale = readonly [control: number, panel: number, pill: number];
const num = (v: string, or: number) => { const n = parseFloat(v); return Number.isNaN(n) ? or : n; };
const scale = (get: (k: keyof StyleVars) => string): Scale => {
  const control = num(get("--smoui-radius"), 1);
  return [control, num(get("--smoui-radius-panel"), control), num(get("--smoui-pill"), 12)];
};

const watchRoot = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true });
  return () => mo.disconnect();
};
const readRoot = () => { const css = getComputedStyle(document.documentElement); return scale((k) => css.getPropertyValue(k)).join(); };

/**
 * corner() as a plain number, for elements with layout or layoutId: motion can only keep corners from stretching mid-move when it is given px.
 * ponytail: sees a StyleProvider or variables on :root. Variables set by hand on some other element reach everything except these moving pieces.
 */
export function useCorner() {
  const name = useContext(StyleContext);
  const root = useSyncExternalStore(watchRoot, readRoot, () => "1,1,12");
  const vars = name && styleVars(name);
  const [control, panel, pill] = vars ? scale((k) => vars[k]) : root.split(",").map(Number);
  return (n: number) => (n >= 99 ? pill : n * (n > 16 ? panel : control));
}
