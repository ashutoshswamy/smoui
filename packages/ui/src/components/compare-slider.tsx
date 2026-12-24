import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, animate } from "motion/react";
import { corner, INVERSE, ON_INVERSE } from "./tokens";
import { Icon } from "./icon";

export interface CompareSliderProps {
  before: ReactNode;
  after: ReactNode;
  /** Starting position, 0-100. */
  defaultValue?: number;
  /** Accessible name. */
  label?: string;
  className?: string;
}

/** Before/after reveal. Drag the divider (or press the arrow keys) and the top layer is clipped to follow it on a spring; the handle swells while held. Sweeps once to show it can move. */
export function CompareSlider({ before, after, defaultValue = 50, label = "Compare", className }: CompareSliderProps) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const p = useMotionValue(defaultValue);
  const sp = useSpring(p, { stiffness: 700, damping: 48 });
  const [held, setHeld] = useState(false);
  const [val, setVal] = useState(defaultValue);
  const clip = useTransform(sp, (v) => `inset(0 ${100 - v}% 0 0)`);
  const left = useTransform(sp, (v) => `${v}%`);
  const hinted = useRef(false);

  const set = (v: number) => { const c = Math.max(0, Math.min(100, v)); p.set(c); setVal(c); };
  const at = (e: React.PointerEvent) => { const r = box.current!.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); };

  return (
    <div
      ref={box}
      className={className}
      onPointerEnter={() => { if (hinted.current || reduce) return; hinted.current = true; animate(p, [defaultValue, defaultValue + 12, defaultValue - 12, defaultValue], { duration: 1.1, ease: "easeInOut" }); }}
      style={{ position: "relative", width: "100%", maxWidth: 420, aspectRatio: "4 / 3", borderRadius: corner(24), overflow: "hidden", touchAction: "pan-y", userSelect: "none", cursor: "ew-resize" }}
      onPointerDown={(e) => { box.current!.setPointerCapture(e.pointerId); setHeld(true); at(e); }}
      onPointerMove={(e) => held && at(e)}
      onPointerUp={() => setHeld(false)}
    >
      <div style={{ position: "absolute", inset: 0 }}>{after}</div>
      <motion.div style={{ position: "absolute", inset: 0, clipPath: clip }}>{before}</motion.div>
      <motion.div aria-hidden style={{ position: "absolute", top: 0, bottom: 0, left, width: 3, marginLeft: -1.5, background: INVERSE }}>
        <motion.span animate={{ scale: held ? 1.15 : 1 }} transition={{ type: "spring", stiffness: 520, damping: 16 }} style={{ position: "absolute", top: "50%", left: "50%", marginLeft: -20, marginTop: -20, width: 40, height: 40, borderRadius: 999, background: INVERSE, color: ON_INVERSE, display: "grid", placeItems: "center" }}>
          <Icon name="arrowsRightLeft" size={18} strokeWidth={2} />
        </motion.span>
      </motion.div>
      <div role="slider" tabIndex={0} aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(val)} onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); set(val + 5); } if (e.key === "ArrowLeft") { e.preventDefault(); set(val - 5); } if (e.key === "Home") set(0); if (e.key === "End") set(100); }} style={{ position: "absolute", inset: 0, outlineOffset: -3, borderRadius: corner(24) }} />
    </div>
  );
}
