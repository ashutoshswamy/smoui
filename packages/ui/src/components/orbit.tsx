import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import type { AnimationPlaybackControls } from "motion/react";
import { FILL2 } from "./tokens";

export interface OrbitRing {
  items: ReactNode[];
  /** Distance from the centre, in px. */
  radius: number;
  /** Seconds per turn. Default 30. */
  duration?: number;
  reverse?: boolean;
}

export interface OrbitProps {
  rings: OrbitRing[];
  /** What sits in the middle. */
  center?: ReactNode;
  /** Size of each orbiting item, in px. */
  itemSize?: number;
  className?: string;
}

function Ring({ ring, itemSize, hover, reduce }: { ring: OrbitRing; itemSize: number; hover: boolean; reduce: boolean | null }) {
  const a = useMotionValue(0);
  const back = useTransform(a, (v) => -v);
  const ctl = useRef<AnimationPlaybackControls | null>(null);
  useEffect(() => {
    if (reduce) return;
    ctl.current = animate(a, ring.reverse ? -360 : 360, { duration: ring.duration ?? 30, ease: "linear", repeat: Infinity });
    return () => ctl.current?.stop();
  }, [a, ring.duration, ring.reverse, reduce]);
  useEffect(() => { if (ctl.current) ctl.current.speed = hover ? 0.12 : 1; }, [hover]);
  const r = ring.radius, n = ring.items.length;
  return (
    <>
      <span aria-hidden style={{ position: "absolute", left: "50%", top: "50%", width: r * 2, height: r * 2, translate: "-50% -50%", borderRadius: 999, background: `radial-gradient(circle, transparent calc(50% - 1px), ${FILL2} calc(50% - 1px), ${FILL2} 50%, transparent 50%)` }} />
      <motion.div style={{ position: "absolute", left: "50%", top: "50%", width: 0, height: 0, rotate: a }}>
        {ring.items.map((it, i) => {
          const ang = (i / n) * 2 * Math.PI;
          return (
            <div key={i} style={{ position: "absolute", left: Math.cos(ang) * r - itemSize / 2, top: Math.sin(ang) * r - itemSize / 2, width: itemSize, height: itemSize }}>
              <motion.div style={{ width: "100%", height: "100%", display: "grid", placeItems: "center", rotate: back }}>{it}</motion.div>
            </div>
          );
        })}
      </motion.div>
    </>
  );
}

/** Items circling a centre on concentric rings, upright as they go. Point at it and the whole system slows so you can read what is passing. */
export function Orbit({ rings, center, itemSize = 44, className }: OrbitProps) {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);
  const size = (Math.max(...rings.map((r) => r.radius)) + itemSize / 2) * 2;
  return (
    <div className={className} onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)} style={{ position: "relative", width: size, height: size, flex: "none" }}>
      {rings.map((r, i) => <Ring key={i} ring={r} itemSize={itemSize} hover={hover} reduce={reduce} />)}
      {center && <div style={{ position: "absolute", left: "50%", top: "50%", translate: "-50% -50%", display: "grid", placeItems: "center" }}>{center}</div>}
    </div>
  );
}
