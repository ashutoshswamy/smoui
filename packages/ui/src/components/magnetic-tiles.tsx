import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, type MotionValue } from "motion/react";
import { corner, FILL2, INVERSE, LIFT, ON_INVERSE, SPRING, SURFACE } from "./tokens";
import { useCorner } from "./style-provider";

export interface MagneticTile {
  id: string;
  label: string;
  icon: ReactNode;
  /** Shown when the tile opens into a card. */
  detail?: string;
}

export interface MagneticTilesProps {
  tiles: MagneticTile[];
  columns?: number;
  /** Px a tile moves toward the cursor. */
  pull?: number;
  /** Degrees of 3D tilt. */
  tilt?: number;
  /** Called with the open tile's id, or null when it closes. */
  onOpenChange?: (id: string | null) => void;
  className?: string;
}

const POS = { stiffness: 300, damping: 22 };
const OPEN = { type: "spring", stiffness: 300, damping: 24 } as const;
interface Mv { x: MotionValue<number>; y: MotionValue<number>; rx: MotionValue<number>; ry: MotionValue<number> }

function Tile({ t, open, onOpen, reg, i, spring }: { t: MagneticTile; open: boolean; onOpen: () => void; reg: (i: number, el: HTMLElement | null, mv: Mv) => void; i: number; spring: object }) {
  const cornerOf = useCorner();
  const x = useSpring(useMotionValue(0), POS), y = useSpring(useMotionValue(0), POS);
  const rx = useSpring(useMotionValue(0), POS), ry = useSpring(useMotionValue(0), POS);
  return (
    <motion.button
      ref={(el) => reg(i, el, { x, y, rx, ry })}
      type="button"
      aria-haspopup="dialog"
      aria-expanded={open}
      onClick={onOpen}
      whileTap={{ scale: 0.95 }}
      style={{ x, y, rotateX: rx, rotateY: ry, position: "relative", aspectRatio: "1", border: 0, background: "transparent", color: "inherit", cursor: "pointer", padding: 0, opacity: open ? 0 : 1 }}
      aria-label={t.label}
    >
      {!open && <motion.span layoutId={`tile-bg-${t.id}`} transition={spring} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(22), background: FILL2 }} />}
      <span style={{ position: "relative", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
        {!open && <motion.span layoutId={`tile-icon-${t.id}`} transition={spring} style={{ display: "grid", placeItems: "center" }}>{t.icon}</motion.span>}
        <span style={{ fontSize: 13, fontWeight: 500 }}>{t.label}</span>
      </span>
    </motion.button>
  );
}

/** A grid of tiles that lean toward the cursor in 3D. Click one and it opens into a card on a shared-layout spring. */
export function MagneticTiles({ tiles, columns = 3, pull = 12, tilt = 12, onOpenChange, className }: MagneticTilesProps) {
  const cornerOf = useCorner();
  const reduce = useReducedMotion();
  const spring = reduce ? ({ duration: 0 } as const) : OPEN;
  const grid = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLElement | null)[]>([]);
  const mvs = useRef<Mv[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const cur = tiles.find((t) => t.id === open);
  const opener = useRef<HTMLElement | null>(null);

  const show = (id: string | null, from?: number) => {
    if (id !== null && from !== undefined) opener.current = els.current[from];
    setOpen(id);
    onOpenChange?.(id);
  };
  // While a tile is open the grid behind it must not take focus or clicks; when it closes, focus returns to the tile.
  useEffect(() => {
    const g = grid.current;
    if (!g) return;
    if (open) g.setAttribute("inert", "");
    else { g.removeAttribute("inert"); opener.current?.focus({ preventScroll: true }); }
  }, [open]);

  const reg = (i: number, el: HTMLElement | null, mv: Mv) => { els.current[i] = el; mvs.current[i] = mv; };
  const move = (e: React.PointerEvent) => {
    if (reduce || open) return;
    const box = e.currentTarget.getBoundingClientRect();
    els.current.forEach((el, i) => {
      if (!el) return;
      // Layout position (offset*), not getBoundingClientRect: the tile's own pull and tilt would shift the rect and feed back into the pull.
      const w = el.offsetWidth, h = el.offsetHeight;
      const dx = e.clientX - (box.left + el.offsetLeft + w / 2), dy = e.clientY - (box.top + el.offsetTop + h / 2);
      const r = { width: w, height: h };
      const d = Math.hypot(dx, dy), reach = r.width * 1.1;
      const k = Math.max(0, 1 - d / reach);
      const m = mvs.current[i];
      m.x.set((dx / (d || 1)) * pull * k);
      m.y.set((dy / (d || 1)) * pull * k);
      m.ry.set((dx / (r.width / 2)) * tilt * k);
      m.rx.set((-dy / (r.height / 2)) * tilt * k);
    });
  };
  const rest = () => mvs.current.forEach((m) => { m.x.set(0); m.y.set(0); m.rx.set(0); m.ry.set(0); });

  return (
    <div className={className} style={{ position: "relative", width: "100%", maxWidth: 340, perspective: 700 }} onPointerMove={move} onPointerLeave={rest}>
      <div ref={grid} style={{ display: "grid", gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: 10 }}>
        {tiles.map((t, i) => <Tile key={t.id} t={t} i={i} open={open === t.id} spring={spring} onOpen={() => { rest(); show(t.id, i); }} reg={reg} />)}
      </div>
      <AnimatePresence>
        {cur && (
          <motion.div
            key={cur.id}
            role="dialog"
            aria-label={cur.label}
            initial={false}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            onKeyDown={(e) => e.key === "Escape" && show(null)}
            style={{ position: "absolute", inset: 0, zIndex: 5, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 22, borderRadius: corner(26), background: SURFACE }}
          >
            <motion.span layoutId={`tile-bg-${cur.id}`} transition={spring} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(26), background: FILL2 }} />
            <div style={{ position: "relative" }}>
              <motion.span layoutId={`tile-icon-${cur.id}`} transition={spring} style={{ display: "inline-grid" }}>{cur.icon}</motion.span>
              <motion.h3 initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={reduce ? { duration: 0 } : { delay: 0.12, ...SPRING.soft }} style={{ margin: "12px 0 0", fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em" }}>{cur.label}</motion.h3>
              {cur.detail && <motion.p initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 0.7, y: 0 }} transition={reduce ? { duration: 0 } : { delay: 0.18, ...SPRING.soft }} style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.5 }}>{cur.detail}</motion.p>}
            </div>
            <motion.button type="button" autoFocus whileTap={{ scale: 0.94 }} transition={SPRING.pop} onClick={() => show(null)} style={{ position: "relative", alignSelf: "flex-start", border: 0, borderRadius: corner(999), padding: "9px 16px", fontSize: 13, fontWeight: 600, background: INVERSE, boxShadow: LIFT, color: ON_INVERSE, cursor: "pointer" }}>Close</motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
