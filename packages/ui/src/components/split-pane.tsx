import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { corner, FILL3, SPRING } from "./tokens";

export interface SplitPaneProps {
  first: ReactNode;
  second: ReactNode;
  /** Share of the space the first pane starts with, 0 to 1. */
  defaultSize?: number;
  /** Smallest and largest share the first pane can take. */
  min?: number;
  max?: number;
  direction?: "horizontal" | "vertical";
  /** Accessible name for the divider. */
  label?: string;
  /** Give it a width and height (vertical splits need a real height). */
  className?: string;
}

const GAP = 14;

/** Two panes with a draggable divider. The grip swells while held, arrow keys nudge, Home and End jump to the limits, and a double click springs back to the start. */
export function SplitPane({ first, second, defaultSize = 0.5, min = 0.2, max = 0.8, direction = "horizontal", label = "Resize panes", className }: SplitPaneProps) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const p = useMotionValue(defaultSize);
  const [now, setNow] = useState(defaultSize);
  const [held, setHeld] = useState(false);
  const h = direction === "horizontal";
  const clamp = (v: number) => Math.min(max, Math.max(min, v));
  const set = (v: number) => { p.set(clamp(v)); setNow(clamp(v)); };
  const tracks = useTransform(p, (v) => `minmax(0, ${v}fr) ${GAP}px minmax(0, ${1 - v}fr)`);

  const move = (e: React.PointerEvent) => {
    if (!held || !box.current) return;
    const r = box.current.getBoundingClientRect();
    const span = (h ? r.width : r.height) - GAP;
    set(((h ? e.clientX - r.left : e.clientY - r.top) - GAP / 2) / span);
  };
  const to = (v: number) => {
    const c = clamp(v);
    setNow(c);
    if (reduce) p.set(c); else animate(p, c, SPRING.soft);
  };

  return (
    <motion.div ref={box} className={className} style={{ display: "grid", [h ? "gridTemplateColumns" : "gridTemplateRows"]: tracks, minHeight: 0 }}>
      <div style={{ minWidth: 0, minHeight: 0, overflow: "auto" }}>{first}</div>
      <div
        role="separator"
        aria-orientation={h ? "vertical" : "horizontal"}
        aria-label={label}
        aria-valuenow={Math.round(now * 100)}
        aria-valuemin={Math.round(min * 100)}
        aria-valuemax={Math.round(max * 100)}
        tabIndex={0}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setHeld(true); }}
        onPointerMove={move}
        onPointerUp={() => setHeld(false)}
        onPointerCancel={() => setHeld(false)}
        onDoubleClick={() => to(defaultSize)}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 0.1 : 0.02;
          const dec = h ? "ArrowLeft" : "ArrowUp", inc = h ? "ArrowRight" : "ArrowDown";
          if (e.key === dec) { e.preventDefault(); to(now - step); }
          else if (e.key === inc) { e.preventDefault(); to(now + step); }
          else if (e.key === "Home") { e.preventDefault(); to(min); }
          else if (e.key === "End") { e.preventDefault(); to(max); }
        }}
        style={{ display: "grid", placeItems: "center", cursor: h ? "col-resize" : "row-resize", touchAction: "none", outline: "none", userSelect: "none" }}
      >
        <motion.span
          aria-hidden
          animate={{ [h ? "height" : "width"]: held ? 48 : 32, scale: held ? 1.15 : 1 }}
          whileHover={{ scale: 1.15 }}
          transition={reduce ? { duration: 0 } : SPRING.pop}
          style={{ [h ? "width" : "height"]: 4, borderRadius: corner(999), background: "currentColor", opacity: held ? 0.5 : 0.22 }}
        />
      </div>
      <div style={{ minWidth: 0, minHeight: 0, overflow: "auto" }}>{second}</div>
    </motion.div>
  );
}
