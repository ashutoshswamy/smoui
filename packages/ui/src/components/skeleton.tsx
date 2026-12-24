import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { corner, FILL2, fill } from "./tokens";

export interface SkeletonProps {
  /** `text` draws `lines` lines (the last one shorter), `circle` is round, `rect` is a block. */
  variant?: "text" | "circle" | "rect";
  width?: number | string;
  height?: number | string;
  /** Corner radius in px for `rect`. Follows the current style when left out. */
  radius?: number;
  /** Number of lines for `text`. */
  lines?: number;
  className?: string;
}

function Bar({ style }: { style: CSSProperties }) {
  const reduce = useReducedMotion();
  return (
    <span aria-hidden style={{ position: "relative", display: "block", overflow: "hidden", background: FILL2, ...style }}>
      {!reduce && (
        <motion.span
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut", repeatDelay: 0.3 }}
          style={{ position: "absolute", inset: 0, background: `linear-gradient(90deg, transparent, ${fill(10)}, transparent)` }}
        />
      )}
    </span>
  );
}

/** Placeholder shaped like the content it stands in for. A soft highlight sweeps across; with reduced motion it is a still block. Hidden from screen readers: put aria-busy on the region that is loading. */
export function Skeleton({ variant = "rect", width, height, radius, lines = 3, className }: SkeletonProps) {
  if (variant === "text") {
    return (
      <span className={className} style={{ display: "grid", gap: 8, width: width ?? "100%" }}>
        {Array.from({ length: lines }, (_, i) => <Bar key={i} style={{ height: height ?? 12, borderRadius: 999, width: i === lines - 1 && lines > 1 ? "62%" : "100%" }} />)}
      </span>
    );
  }
  const size = variant === "circle" ? (height ?? width ?? 44) : undefined;
  return <span className={className} style={{ display: "block", width: variant === "circle" ? size : width ?? "100%", height: variant === "circle" ? size : height ?? 80 }}><Bar style={{ width: "100%", height: "100%", borderRadius: variant === "circle" ? 999 : radius ?? corner(12) }} /></span>;
}
