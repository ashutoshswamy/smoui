import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { motion, useTransform } from "motion/react";
import { ACCENT, corner, FILL2, SPRING } from "./tokens";
import { useStretch, useStretchTrack } from "./stretch";

export interface SideNavItem {
  id: string;
  label: string;
  icon?: ReactNode;
}

export interface SideNavProps {
  items: SideNavItem[];
  defaultValue?: string;
  onChange?: (id: string) => void;
  className?: string;
}

/** Vertical nav. A hover pill stretches toward whichever item you point at; a marker stretches to the selected one. */
export function SideNav({ items, defaultValue, onChange, className }: SideNavProps) {
  const [active, setActive] = useState(defaultValue ?? items[0]?.id);
  const [hot, setHot] = useState(false);
  const idx = Math.max(0, items.findIndex((i) => i.id === active));
  const mark = useStretchTrack(idx, "y");
  const hover = useStretch();
  const hH = useTransform([hover.a, hover.b], ([a, b]: number[]) => b - a);
  const els = useRef<(HTMLElement | null)[]>([]);

  const point = (i: number) => {
    const el = els.current[i];
    if (!el) return;
    if (!hot) hover.reset();
    hover.to(el.offsetTop, el.offsetTop + el.offsetHeight);
    setHot(true);
  };

  return (
    <nav
      ref={mark.container}
      className={className}
      aria-label="Sections"
      onPointerLeave={() => { setHot(false); hover.reset(); }}
      style={{ position: "relative", display: "grid", gap: 2, width: 200 }}
    >
      <motion.span aria-hidden initial={false} animate={{ opacity: hot ? 1 : 0 }} transition={{ duration: 0.15 }}
        style={{ position: "absolute", left: 0, right: 0, top: 0, borderRadius: corner(12), background: FILL2, pointerEvents: "none", y: hover.a, height: hH }} />
      <motion.span aria-hidden style={{ ...mark.style, right: "auto", width: 3, borderRadius: 3, background: ACCENT }} />
      {items.map((it, i) => (
        <motion.button
          key={it.id}
          ref={(el) => { els.current[i] = el; mark.item(i)(el); }}
          type="button"
          aria-current={it.id === active ? "page" : undefined}
          onPointerEnter={() => point(i)}
          onFocus={() => point(i)}
          onBlur={() => setHot(false)}
          onClick={() => { setActive(it.id); onChange?.(it.id); }}
          whileTap={{ scale: 0.97 }}
          transition={SPRING.pop}
          style={{ position: "relative", display: "flex", alignItems: "center", gap: 12, height: 44, padding: "0 14px 0 16px", border: 0, borderRadius: corner(12), background: "transparent", color: "inherit", font: "inherit", fontSize: 14, textAlign: "left", cursor: "pointer", opacity: it.id === active ? 1 : 0.65, transition: "opacity .2s" }}
        >
          {it.icon && <span style={{ display: "grid", placeItems: "center", width: 20, height: 20 }}>{it.icon}</span>}
          {it.label}
        </motion.button>
      ))}
    </nav>
  );
}
