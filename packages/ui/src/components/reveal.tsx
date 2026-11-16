import type { ReactNode } from "react";
import { Children, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export interface RevealProps {
  children: ReactNode;
  /** How content arrives. `rise` travels in from a side, `clip` wipes it open like a mask, `scale` grows it from slightly smaller. */
  effect?: "rise" | "clip" | "scale";
  /** Which edge rise comes from, or which way clip wipes. */
  direction?: "up" | "down" | "left" | "right" | "none";
  /** Seconds between children that arrive in the same moment. Children that scroll in later start fresh, with no leftover delay. */
  stagger?: number;
  /** Travel distance in px for `rise`. */
  distance?: number;
  /** Start soft and sharpen (rise and scale). Turn off for large or text-heavy blocks, where blur is costly to paint. */
  blur?: boolean;
  /** Seconds before the first child. */
  delay?: number;
  /** Longest total delay any child can wait, so long lists never feel slow. */
  maxDelay?: number;
  /** Share of a child that must be visible before it reveals. */
  amount?: number;
  /** IntersectionObserver rootMargin. The default waits until a child is a little inside the viewport, so reveals are seen, not caught on the edge. */
  margin?: string;
  /** Replay every time a child re-enters the viewport. */
  repeat?: boolean;
  className?: string;
}

const AXIS = { up: [0, 1], down: [0, -1], left: [1, 0], right: [-1, 0], none: [0, 0] } as const;
const WIPE = { up: "inset(100% 0% 0% 0%)", down: "inset(0% 0% 100% 0%)", left: "inset(0% 0% 0% 100%)", right: "inset(0% 100% 0% 0%)", none: "inset(0% 0% 0% 0%)" } as const;
const EASE = [0.16, 1, 0.3, 1] as const;

/** Content arrives as it scrolls into view: rising, wiping open or growing, one child after another. Children arriving together are staggered; ones that arrive later start fresh. Visible without scripting and with reduced motion. */
export function Reveal({ children, effect = "rise", direction = "up", stagger = 0.08, distance = 24, blur = true, delay = 0, maxDelay = 0.6, amount = 0.25, margin = "0px 0px -8% 0px", repeat = false, className }: RevealProps) {
  const reduce = useReducedMotion();
  const items = Children.toArray(children);
  const nodes = useRef<(HTMLDivElement | null)[]>([]);
  // index -> delay it was revealed with; absent means hidden
  const [vis, setVis] = useState<Record<number, number>>({});
  const [dx, dy] = AXIS[direction];
  const soft = blur ? "blur(6px)" : "blur(0px)";

  const hidden =
    effect === "clip" ? { clipPath: WIPE[direction], opacity: direction === "none" ? 0 : 1 }
    : effect === "scale" ? { opacity: 0, scale: 0.92, filter: soft }
    : { opacity: 0, x: dx * distance, y: dy * distance, filter: soft };
  const shown =
    effect === "clip" ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
    : effect === "scale" ? { opacity: 1, scale: 1, filter: "blur(0px)" }
    : { opacity: 1, x: 0, y: 0, filter: "blur(0px)" };
  // Once settled, drop filter and clip-path entirely: a lingering blur(0px) keeps the child on its own layer, and a clip would crop shadows and focus rings.
  const settled: Record<string, string> = effect === "clip" ? { clipPath: "none" } : { filter: "none" };

  useEffect(() => {
    if (reduce) return;
    const io = new IntersectionObserver(
      (entries) => {
        const idx = (e: IntersectionObserverEntry) => Number((e.target as HTMLElement).dataset.i);
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => idx(a) - idx(b));
        const out = entries.filter((e) => !e.isIntersecting);
        setVis((prev) => {
          const next = { ...prev };
          hit.forEach((e, n) => { if (next[idx(e)] === undefined) next[idx(e)] = Math.min(delay + n * stagger, maxDelay); });
          if (repeat) out.forEach((e) => delete next[idx(e)]);
          return next;
        });
        if (!repeat) hit.forEach((e) => io.unobserve(e.target));
      },
      { threshold: amount, rootMargin: margin },
    );
    nodes.current.slice(0, items.length).forEach((n) => n && io.observe(n));
    return () => io.disconnect();
  }, [reduce, items.length, stagger, delay, maxDelay, amount, margin, repeat]);

  return (
    <div className={className}>
      {/* Content is hidden until script runs; without script it must still be readable. */}
      <noscript><style>{".smoui-reveal{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}"}</style></noscript>
      {items.map((c, i) => (
        // The observed wrapper is never clipped: Chrome reports a target that is fully clipped by its own clip-path as not intersecting, so observing the animated element would leave `clip` hidden forever.
        <div key={i} ref={(n) => { nodes.current[i] = n; }} data-i={i}>
        <motion.div
          className="smoui-reveal"
          initial={reduce ? false : "out"}
          animate={reduce || vis[i] !== undefined ? "in" : "out"}
          custom={vis[i] ?? 0}
          variants={{
            out: { ...hidden, transition: { duration: 0.25 } },
            in: (d: number) => ({ ...shown, transition: { duration: effect === "clip" ? 0.9 : 0.7, ease: EASE, delay: d }, transitionEnd: settled }),
          }}
        >
          {c}
        </motion.div>
        </div>
      ))}
    </div>
  );
}
