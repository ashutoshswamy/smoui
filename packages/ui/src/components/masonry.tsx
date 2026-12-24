import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { MeshArt } from "./avatar";
import { hash, PALETTES } from "./mesh";
import { corner, EDGE, INVERSE, ON_INVERSE, SPRING, SURFACE } from "./tokens";

export interface MasonryItem {
  id: string;
  title: string;
  /** Height divided by width. 1 is square, 1.4 is tall. */
  ratio: number;
  /** Photo URL. Without one a mesh is drawn from the title. */
  src?: string;
  /** Small line over the tile, e.g. a tag. */
  tag?: string;
}

export interface MasonryProps {
  items: MasonryItem[];
  /** Fixed column count. Omit to fit as many as `minWidth` allows. */
  columns?: number;
  /** Narrowest column in px when `columns` is omitted. */
  minWidth?: number;
  gap?: number;
  /** Stretch each column's tiles a little so every column ends on the same line. Default true. */
  flush?: boolean;
  className?: string;
}

const MAX_STRETCH = 1.35; // past this a column is left ragged rather than distorting its tiles

/** Tiles of different heights packed into the shortest column, with every column ending on the same line. They rise in one after another, lift when you point at them, and every tile glides to its new place when the column count changes, because all tiles live in one layer instead of being re-parented. */
export function Masonry({ items, columns, minWidth = 160, gap = 10, flush = true, className }: MasonryProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reduce = useReducedMotion();
  const [W, setW] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const m = () => setW(el.clientWidth);
    m();
    const ro = new ResizeObserver(m);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const n = Math.max(1, columns ?? Math.floor((W + gap) / (minWidth + gap)));
  const cw = Math.max(0, (W - gap * (n - 1)) / n);
  const prev = useRef({ n, W });
  const resizing = W !== prev.current.W && n === prev.current.n; // a drag-resize should track instantly, a new column count should glide
  useEffect(() => { prev.current = { n, W }; });

  // greedy pack by real height, then stretch columns to meet
  const cols = Array.from({ length: n }, () => ({ sum: 0, list: [] as MasonryItem[] }));
  items.forEach((it) => {
    const c = cols.reduce((a, b) => (cw * a.sum + gap * a.list.length <= cw * b.sum + gap * b.list.length ? a : b));
    c.sum += it.ratio;
    c.list.push(it);
  });
  const natural = cols.map((c) => cw * c.sum + gap * Math.max(0, c.list.length - 1));
  const H = Math.max(0, ...natural);
  const place = new Map<string, { x: number; y: number; w: number; h: number }>();
  cols.forEach((c, ci) => {
    const f = flush && c.sum > 0 ? Math.min(MAX_STRETCH, (H - gap * Math.max(0, c.list.length - 1)) / (cw * c.sum)) : 1;
    let y = 0;
    c.list.forEach((it) => {
      const h = cw * it.ratio * f;
      place.set(it.id, { x: ci * (cw + gap), y, w: cw, h });
      y += h + gap;
    });
  });
  const order = new Map(items.map((it, i) => [it.id, i]));
  const bottom = Math.max(0, ...cols.map((c, ci) => (c.list.length ? natural[ci] : 0)));
  const height = flush ? H : bottom;


  return (
    <div ref={ref} className={className} role="list" style={{ position: "relative", width: "100%", height: W ? height : 0 }}>
      {W > 0 && items.map((it, i) => {
        const p = place.get(it.id)!;
        const pal = (hash(it.title) + i * 3) % PALETTES; // neighbours rarely share a palette
        return (
          <motion.figure
            key={it.id}
            role="listitem"
            initial={{ x: p.x, y: p.y }}
            animate={{ x: p.x, y: p.y }}
            transition={reduce || resizing ? { duration: 0 } : SPRING.soft}
            style={{ position: "absolute", left: 0, top: 0, width: p.w, height: p.h, margin: 0 }}
          >
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: inView || reduce ? 1 : 0, y: inView || reduce ? 0 : 28, scale: inView || reduce ? 1 : 0.96 }}
              whileHover={reduce ? undefined : { y: -4 }}
              transition={{ default: { ...SPRING.settle, delay: inView ? (order.get(it.id) ?? 0) * 0.05 : 0 }, opacity: { duration: 0.3 } }}
              style={{ position: "relative", width: "100%", height: "100%", borderRadius: corner(18), overflow: "hidden" }}
            >
              {it.src
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={it.src} alt={it.title} draggable={false} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                : <MeshArt palette={pal} seed={it.title} />}
              <figcaption style={{ position: "absolute", left: 10, bottom: 10, right: 10, display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
                <span style={{ padding: "4px 10px", borderRadius: corner(999), background: SURFACE, boxShadow: EDGE, fontSize: 12.5, fontWeight: 600 }}>{it.title}</span>
                {it.tag && <span style={{ padding: "4px 9px", borderRadius: corner(999), background: INVERSE, color: ON_INVERSE, fontSize: 11.5, fontWeight: 600 }}>{it.tag}</span>}
              </figcaption>
            </motion.div>
          </motion.figure>
        );
      })}
    </div>
  );
}
