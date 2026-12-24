import type { ReactNode } from "react";
import { useRef } from "react";
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FILL2, ON_ACCENT, SPRING } from "./tokens";

export interface FillButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

/** The fill floods in from the exact edge your pointer entered and drains out through the edge it left by. Focus floods from the centre. */
export function FillButton({ children, onClick, className }: FillButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0), r = useMotionValue(0);
  const clip = useMotionTemplate`circle(${r}px at ${x}px ${y}px)`;

  const to = (px: number, py: number, open: boolean) => {
    const el = ref.current;
    if (!el) return;
    const b = el.getBoundingClientRect();
    x.set(px - b.left);
    y.set(py - b.top);
    const reach = Math.hypot(b.width, b.height);
    if (reduce) r.set(open ? reach : 0);
    else animate(r, open ? reach : 0, SPRING.soft);
  };
  const centre = (open: boolean) => {
    const b = ref.current?.getBoundingClientRect();
    if (b) to(b.left + b.width / 2, b.top + b.height / 2, open);
  };

  const label = { display: "block", whiteSpace: "nowrap" } as const;
  return (
    <motion.button
      ref={ref}
      type="button"
      className={className}
      onClick={onClick}
      onPointerEnter={(e) => to(e.clientX, e.clientY, true)}
      onPointerLeave={(e) => to(e.clientX, e.clientY, false)}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && centre(true)}
      onBlur={() => centre(false)}
      whileTap={{ scale: 0.97 }}
      transition={SPRING.pop}
      style={{ position: "relative", overflow: "hidden", isolation: "isolate", border: 0, background: FILL2, boxShadow: EDGE, color: "inherit", font: "inherit", cursor: "pointer", borderRadius: corner(999), padding: "14px 26px" }}
    >
      <span style={label}>{children}</span>
      {/* Same label again, in the filled colour, revealed by the same circle that reveals the fill. */}
      <motion.span aria-hidden style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", background: ACCENT, color: ON_ACCENT, clipPath: clip, pointerEvents: "none" }}>
        <span style={label}>{children}</span>
      </motion.span>
    </motion.button>
  );
}
