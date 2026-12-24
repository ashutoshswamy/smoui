import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, SPRING } from "./tokens";

export interface ImageTrailProps {
  /** What gets dropped along the pointer's path, in turn. Images, tiles, anything. */
  items: ReactNode[];
  /** Width and height of each dropped item, px. */
  size?: number;
  /** Distance the pointer travels before the next one drops, px. */
  gap?: number;
  /** How many stay on screen at once. */
  max?: number;
  /** Content shown under the trail. */
  children?: ReactNode;
  height?: number | string;
  className?: string;
}

interface Drop { id: number; x: number; y: number; i: number; tilt: number }

/** Moving the pointer across the area drops items along its path. Each pops in tilted, holds a moment, then shrinks away, and only a few live at once. It ignores touch and stays quiet under reduced motion. */
export function ImageTrail({ items, size = 96, gap = 70, max = 7, children, height = 320, className }: ImageTrailProps) {
  const reduce = useReducedMotion();
  const [drops, setDrops] = useState<Drop[]>([]);
  const last = useRef<{ x: number; y: number } | null>(null);
  const n = useRef(0);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse" || !items.length) return;
    const r = e.currentTarget.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const p = last.current;
    if (p && Math.hypot(x - p.x, y - p.y) < gap) return;
    last.current = { x, y };
    const id = n.current++;
    setDrops((d) => [...d.slice(-(max - 1)), { id, x, y, i: id % items.length, tilt: ((id * 7) % 13) - 6 }]);
    setTimeout(() => setDrops((d) => d.filter((q) => q.id !== id)), 900);
  };

  return (
    <div onPointerMove={move} onPointerLeave={() => { last.current = null; }} className={className} style={{ position: "relative", height, overflow: "hidden", borderRadius: corner(24), display: "grid", placeItems: "center" }}>
      {children}
      <AnimatePresence>
        {drops.map((d) => (
          <motion.div
            key={d.id}
            aria-hidden
            initial={{ scale: 0.4, opacity: 0, rotate: d.tilt * 2 }}
            animate={{ scale: 1, opacity: 1, rotate: d.tilt }}
            exit={{ scale: 0.6, opacity: 0, transition: { duration: 0.35 } }}
            transition={SPRING.pop}
            style={{ position: "absolute", left: d.x - size / 2, top: d.y - size / 2, width: size, height: size, borderRadius: corner(16), overflow: "hidden", pointerEvents: "none" }}
          >
            {items[d.i]}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
