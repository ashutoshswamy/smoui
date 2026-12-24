import type { ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { corner, FILL1, SPRING } from "./tokens";
import { MeshArt } from "./avatar";

export interface BentoItem {
  id: string;
  title: string;
  description?: string;
  /** Columns and rows this tile spans. */
  span?: { cols?: 1 | 2 | 3; rows?: 1 | 2 };
  /** Put the tile on grainy mesh (0-7) instead of a flat fill. */
  palette?: number;
  /** Content shown in the tile, e.g. a chart or an icon. */
  children?: ReactNode;
}

export interface BentoGridProps {
  items: BentoItem[];
  columns?: number;
  /** Height of one row in px. */
  row?: number;
  className?: string;
}

function Tile({ it, i, row }: { it: BentoItem; i: number; row: number }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 180, damping: 17 }), y = useSpring(my, { stiffness: 180, damping: 17 });
  const on = useSpring(0, { stiffness: 260, damping: 30 });
  const glow = useMotionTemplate`radial-gradient(180px circle at ${x}px ${y}px, color-mix(in srgb, currentColor 14%, transparent), transparent 80%)`;
  const mesh = it.palette !== undefined;
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 20, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      whileHover={reduce ? undefined : { y: -3 }}
      transition={{ ...SPRING.settle, delay: i * 0.06 }}
      onPointerEnter={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set(e.clientX - r.left); my.set(e.clientY - r.top); x.jump(mx.get()); y.jump(my.get()); on.set(1); }}
      onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set(e.clientX - r.left); my.set(e.clientY - r.top); }}
      onPointerLeave={() => on.set(0)}
      style={{ position: "relative", overflow: "hidden", borderRadius: corner(26), background: mesh ? "transparent" : FILL1, gridColumn: `span ${it.span?.cols ?? 1}`, gridRow: `span ${it.span?.rows ?? 1}`, minHeight: row, padding: 20, display: "flex", flexDirection: "column", justifyContent: "space-between", color: mesh ? "#0b0d12" : "inherit" }}
    >
      {mesh && <div aria-hidden style={{ position: "absolute", inset: 0 }}><MeshArt palette={it.palette} seed={it.id} /></div>}
      {!mesh && <motion.span aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none", background: glow, opacity: on }} />}
      <div style={{ position: "relative", flex: 1, display: "grid", placeItems: "center", minHeight: 0 }}>{it.children}</div>
      <div style={{ position: "relative" }}>
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, letterSpacing: "-0.01em" }}>{it.title}</h3>
        {it.description && <p style={{ margin: "3px 0 0", fontSize: 13, lineHeight: 1.45, opacity: 0.7 }}>{it.description}</p>}
      </div>
    </motion.article>
  );
}

/** A bento layout of mixed-size tiles. They rise in as a stagger, lift on hover, and flat tiles carry a soft light that trails the cursor. */
export function BentoGrid({ items, columns = 3, row = 150, className }: BentoGridProps) {
  return (
    <div className={className} style={{ display: "grid", gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gridAutoRows: `minmax(${row}px, auto)`, gap: 12, width: "100%" }}>
      {items.map((it, i) => <Tile key={it.id} it={it} i={i} row={row} />)}
    </div>
  );
}
