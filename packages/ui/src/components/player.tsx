import { useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SPRING } from "./tokens";

/** Shared bits for the media components. Internal: not exported from the package. */
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const fmt = (s: number) => { const n = Math.max(0, Math.floor(s)); return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`; };

function Slot({ c, dir }: { c: string; dir: 1 | -1 }) {
  return (
    <span style={{ position: "relative", display: "inline-flex", alignItems: "center", overflow: "hidden", height: "1.25em", lineHeight: "1.25em" }}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={c} initial={{ y: dir > 0 ? "90%" : "-90%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: dir > 0 ? "-90%" : "90%", opacity: 0 }} transition={SPRING.fade} style={{ display: "block", lineHeight: "1.25em" }}>{c}</motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Any short string whose characters roll up (dir 1) or down (-1) when they change, each keyed by its place from the right. Decorative: pair it with a real label. */
export function RollText({ text, dir }: { text: string; dir: 1 | -1 }) {
  const chars = text.split("").reverse();
  return (
    <span aria-hidden style={{ display: "inline-flex", flexDirection: "row-reverse", alignItems: "center", fontVariantNumeric: "tabular-nums" }}>
      {chars.map((c, i) => (/[\d]/.test(c) ? <Slot key={i} c={c} dir={dir} /> : <span key={i} style={{ display: "inline-flex", alignItems: "center", height: "1.25em", lineHeight: "1.25em", whiteSpace: "pre" }}>{c}</span>))}
    </span>
  );
}

/** m:ss whose digits roll up when time moves forward and down when it moves back. Decorative: pair it with a real label. */
export function RollTime({ seconds, dir }: { seconds: number; dir: 1 | -1 }) {
  const chars = fmt(seconds).split("").reverse(); // slots counted from the right so seconds keep their identity
  return (
    <span aria-hidden style={{ display: "inline-flex", flexDirection: "row-reverse", alignItems: "center", fontVariantNumeric: "tabular-nums" }}>
      {chars.map((c, i) => (c === ":" ? <span key="colon" style={{ display: "inline-block", height: "1.25em", lineHeight: "1.25em" }}>:</span> : <Slot key={i} c={c} dir={dir} />))}
    </span>
  );
}

/** Transport glyphs: solid, so they read at 20px. */
export function Glyph({ k, size = 20 }: { k: "play" | "pause" | "prev" | "next"; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
      {k === "play" && <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />}
      {k === "pause" && <><rect x="6" y="5" width="4.5" height="14" rx="1.2" /><rect x="13.5" y="5" width="4.5" height="14" rx="1.2" /></>}
      {k === "prev" && <><rect x="5" y="5" width="2.5" height="14" rx="1" /><path d="M19 6.2v11.6a.8.8 0 0 1-1.25.66l-8.4-5.8a.8.8 0 0 1 0-1.32l8.4-5.8A.8.8 0 0 1 19 6.2Z" /></>}
      {k === "next" && <><rect x="16.5" y="5" width="2.5" height="14" rx="1" /><path d="M5 6.2v11.6a.8.8 0 0 0 1.25.66l8.4-5.8a.8.8 0 0 0 0-1.32l-8.4-5.8A.8.8 0 0 0 5 6.2Z" /></>}
    </svg>
  );
}

/** Tracks the direction of change between renders: 1 forward, -1 back. */
export function useDirection(v: number): 1 | -1 {
  const prev = useRef(v);
  const dir = useRef<1 | -1>(1);
  if (v !== prev.current) { dir.current = v > prev.current ? 1 : -1; prev.current = v; }
  return dir.current;
}
