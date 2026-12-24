import type { CSSProperties, ReactNode } from "react";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, SPRING, SURFACE } from "./tokens";
import { Portal, useAnchored, useDismiss } from "./overlay";

export interface PopoverProps {
  /** Content of the button that opens the popover. */
  trigger: ReactNode;
  children: ReactNode;
  side?: "top" | "bottom";
  align?: "start" | "center" | "end";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Width in px. */
  width?: number;
  triggerClassName?: string;
  triggerStyle?: CSSProperties;
  triggerLabel?: string;
  className?: string;
}

/** A panel anchored to its button. It grows from the button's centre on a spring, flips when there is no room, and closes on a press outside or Escape. Any element inside with `data-close` closes it. */
export function Popover({ trigger, children, side = "bottom", align = "start", open: controlled, onOpenChange, width = 260, triggerClassName, triggerStyle, triggerLabel, className }: PopoverProps) {
  const [inner, setInner] = useState(false);
  const open = controlled ?? inner;
  const set = (v: boolean) => { setInner(v); onOpenChange?.(v); };
  const reduce = useReducedMotion();
  const anchor = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const pos = useAnchored(open, anchor, panel, side, align);
  useDismiss(open, () => set(false), anchor, panel);
  const from = pos?.side === "top" ? 8 : -8;

  return (
    <>
      <motion.button ref={anchor} type="button" aria-haspopup="dialog" aria-expanded={open} aria-label={triggerLabel} className={triggerClassName} style={triggerStyle} onClick={() => set(!open)} whileTap={{ scale: 0.96 }} transition={SPRING.pop}>{trigger}</motion.button>
      <AnimatePresence>
        {open && (
          <Portal anchor={anchor}>
            <div
              ref={panel} role="dialog" tabIndex={-1} className={className}
              onClick={(e) => { if ((e.target as HTMLElement).closest("[data-close]")) set(false); }}
              style={{ position: "absolute", left: pos?.x ?? 0, top: pos?.y ?? 0, width, maxWidth: "calc(100vw - 16px)", visibility: pos ? "visible" : "hidden", pointerEvents: "auto" }}
            >
              <motion.div
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.88, y: from }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: from / 2, transition: { duration: 0.12 } }}
                transition={reduce ? { duration: 0 } : { default: SPRING.settle, opacity: { duration: 0.15 } }}
                style={{ transformOrigin: `${pos?.ox ?? 20}px ${pos?.side === "top" ? "100%" : "0%"}`, background: SURFACE, boxShadow: EDGE, borderRadius: corner(20), padding: 16, fontSize: 14, lineHeight: 1.55 }}
              >
                {children}
              </motion.div>
            </div>
          </Portal>
        )}
      </AnimatePresence>
    </>
  );
}
