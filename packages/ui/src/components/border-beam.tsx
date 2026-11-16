import type { ReactNode } from "react";
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT } from "./tokens";

export interface BorderBeamProps {
  children: ReactNode;
  /** Seconds per lap. */
  duration?: number;
  /** Corner radius in px, matching your content. */
  radius?: number;
  /** Line thickness in px. */
  thickness?: number;
  /** Beam length in px. */
  length?: number;
  /** Beam color. Defaults to the accent. */
  color?: string;
  className?: string;
}

const STEPS = 6; // stacked dashes of growing length, all ending at the head: the tail fades without a gradient along the path

/** A light that runs around the edge of whatever it wraps. The beam is a dash on the real outline, so it bends around the rounded corners, keeps an even speed and width, and fades toward its tail. It follows the box when it resizes, and reduced motion parks it still. */
export function BorderBeam({ children, duration = 5, radius = 24, thickness = 2, length = 90, color = ACCENT, className }: BorderBeamProps) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const read = () => setSize((o) => (o && o.w === el.offsetWidth && o.h === el.offsetHeight ? o : { w: el.offsetWidth, h: el.offsetHeight }));
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const rx = size ? Math.max(0, Math.min(radius - thickness / 2, (size.w - thickness) / 2, (size.h - thickness) / 2)) : 0;
  const perimeter = size ? 2 * (size.w + size.h - 4 * rx - 2 * thickness) + 2 * Math.PI * rx : 1;
  const len = Math.min(length / perimeter, 0.9);

  return (
    <div ref={box} className={className} style={{ position: "relative", borderRadius: radius }}>
      {children}
      {size && size.w > 0 && (
        <svg aria-hidden width={size.w} height={size.h} viewBox={`0 0 ${size.w} ${size.h}`} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none", overflow: "visible" }}>
          {Array.from({ length: STEPS }, (_, k) => {
            const l = (len * (k + 1)) / STEPS; // this layer's dash, ending at the head
            return (
              <motion.rect
                key={k}
                x={thickness / 2}
                y={thickness / 2}
                width={size.w - thickness}
                height={size.h - thickness}
                rx={rx}
                fill="none"
                strokeWidth={thickness}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={`${l} ${1 - l}`}
                style={{ stroke: color, opacity: 0.2 }}
                initial={false}
                animate={{ strokeDashoffset: reduce ? l - 0.12 : [l, l - 1] }}
                transition={reduce ? { duration: 0 } : { duration, ease: "linear", repeat: Infinity }}
              />
            );
          })}
        </svg>
      )}
    </div>
  );
}
