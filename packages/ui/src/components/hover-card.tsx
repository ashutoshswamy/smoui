import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, SPRING, SURFACE } from "./tokens";
import { Portal, useAnchored } from "./overlay";

export interface HoverCardProps {
  /** What you point at. Rendered inline. */
  children: ReactNode;
  /** The card. */
  content: ReactNode;
  side?: "top" | "bottom";
  width?: number;
  /** Delay before it opens, in ms. */
  delay?: number;
  className?: string;
}

/** A card that opens when you rest on a link or name, stays while you move onto it, and closes when you leave. Also opens on keyboard focus. */
export function HoverCard({ children, content, side = "bottom", width = 280, delay = 220, className }: HoverCardProps) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const anchor = useRef<HTMLSpanElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pos = useAnchored(open, anchor, panel, side, "center", 10);
  const want = (v: boolean) => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(v), v ? delay : 140); };

  return (
    <>
      <span ref={anchor} className={className} onPointerEnter={() => want(true)} onPointerLeave={() => want(false)} onFocus={() => want(true)} onBlur={() => want(false)} style={{ display: "inline" }}>{children}</span>
      <AnimatePresence>
        {open && (
          <Portal anchor={anchor}>
            <div ref={panel} onPointerEnter={() => want(true)} onPointerLeave={() => want(false)} style={{ position: "absolute", left: pos?.x ?? 0, top: pos?.y ?? 0, width, maxWidth: "calc(100vw - 16px)", visibility: pos ? "visible" : "hidden", pointerEvents: "auto" }}>
              <motion.div
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: pos?.side === "top" ? 6 : -6 }} animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, transition: { duration: 0.1 } }}
                transition={reduce ? { duration: 0 } : { default: SPRING.settle, opacity: { duration: 0.15 } }}
                style={{ transformOrigin: `${pos?.ox ?? 40}px ${pos?.side === "top" ? "100%" : "0%"}`, background: SURFACE, boxShadow: EDGE, borderRadius: corner(20), padding: 16, fontSize: 14, lineHeight: 1.5 }}
              >
                {content}
              </motion.div>
            </div>
          </Portal>
        )}
      </AnimatePresence>
    </>
  );
}
