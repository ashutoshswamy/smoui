import type { ReactNode } from "react";
import { useEffect, useId, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, type MotionValue } from "motion/react";
import { INVERSE, ON_INVERSE, SPRING } from "./tokens";
import { Paths } from "./icon";
import { ICONS } from "./icons";

export interface GooMenuItem {
  label: string;
  icon: ReactNode;
  onSelect?: () => void;
}

export interface GooMenuProps {
  items: GooMenuItem[];
  /** Distance of the bubbles from the button, px. */
  radius?: number;
  /** Goo strength: higher fuses bubbles from further away. */
  goo?: number;
  className?: string;
}

const OUT = { type: "spring", stiffness: 230, damping: 15 } as const;
const IN = { type: "spring", stiffness: 520, damping: 34 } as const;
const SIZE = 56;

function useBubble(open: boolean, tx: number, ty: number, i: number, n: number, reduce: boolean | null) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const s = useMotionValue(0.4);
  useEffect(() => {
    const t = reduce ? { duration: 0 } : open ? OUT : IN;
    const delay = reduce ? 0 : open ? i * 0.045 : (n - 1 - i) * 0.02;
    const c = [animate(x, open ? tx : 0, { ...t, delay }), animate(y, open ? ty : 0, { ...t, delay }), animate(s, open ? 1 : 0.4, { ...SPRING.pop, delay })];
    return () => c.forEach((k) => k.stop());
  }, [open, tx, ty, i, n, reduce, x, y, s]);
  return { x, y, s };
}

function Bubble({ item, open, i, n, radius, onDone, layer }: { item: GooMenuItem; open: boolean; i: number; n: number; radius: number; onDone: () => void; layer: "goo" | "icon" }) {
  const reduce = useReducedMotion();
  const a = (n === 1 ? 270 : 200 + (i * 140) / (n - 1)) * (Math.PI / 180);
  const m = useBubble(open, Math.cos(a) * radius, Math.sin(a) * radius, i, n, reduce);
  const base = { position: "absolute", left: 0, top: 0, width: SIZE, height: SIZE, x: m.x as MotionValue<number>, y: m.y, scale: m.s } as const;
  return layer === "goo" ? (
    <motion.span aria-hidden style={{ ...base, borderRadius: 999, background: INVERSE }} />
  ) : (
    <motion.button
      type="button"
      tabIndex={open ? 0 : -1}
      aria-label={item.label}
      title={item.label}
      onClick={() => { item.onSelect?.(); onDone(); }}
      whileTap={{ scale: 0.9 }}
      style={{ ...base, display: "grid", placeItems: "center", border: 0, borderRadius: 999, background: "transparent", color: ON_INVERSE, cursor: "pointer", pointerEvents: open ? "auto" : "none", opacity: open ? 1 : 0, transition: "opacity .15s" }}
    >
      {item.icon}
    </motion.button>
  );
}

/** A plus button that throws its items out in an arc as liquid bubbles that fuse back into it on close. */
export function GooMenu({ items, radius = 104, goo = 10, className }: GooMenuProps) {
  const [open, setOpen] = useState(false);
  const id = useId().replace(/:/g, "");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", down); document.removeEventListener("keydown", key); };
  }, [open]);

  return (
    <div ref={root} className={className} role="group" aria-label="Quick actions" style={{ position: "relative", width: SIZE, height: SIZE }}>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <defs>
          <filter id={`goo-${id}`} x="-300%" y="-300%" width="700%" height="700%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation={goo} result="b" />
            <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
          </filter>
        </defs>
      </svg>
      <div aria-hidden style={{ position: "absolute", inset: 0, filter: `url(#goo-${id})` }}>
        {items.map((it, i) => <Bubble key={it.label} item={it} open={open} i={i} n={items.length} radius={radius} onDone={() => setOpen(false)} layer="goo" />)}
        <span style={{ position: "absolute", inset: 0, borderRadius: 999, background: INVERSE }} />
      </div>
      {items.map((it, i) => <Bubble key={it.label} item={it} open={open} i={i} n={items.length} radius={radius} onDone={() => setOpen(false)} layer="icon" />)}
      <motion.button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        whileTap={{ scale: 0.92 }}
        animate={{ rotate: open ? 135 : 0 }}
        transition={SPRING.pop}
        style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", border: 0, borderRadius: 999, background: "transparent", color: ON_INVERSE, cursor: "pointer" }}
      >
        <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><Paths name="plus" /></svg>
      </motion.button>
    </div>
  );
}
