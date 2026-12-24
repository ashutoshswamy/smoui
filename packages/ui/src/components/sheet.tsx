import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { corner, FADE_BLUR, FILL3, SPRING, SURFACE } from "./tokens";
import { Portal, useOverlay } from "./overlay";

export interface SheetProps {
  /** Content of the button that opens the sheet. */
  trigger?: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  side?: "bottom" | "right";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  triggerClassName?: string;
  className?: string;
}

/** A panel that slides in from the bottom or right on a spring. Drag it away to dismiss: the scrim fades with your finger, and a flick is enough. */
export function Sheet({ trigger, title, children, side = "bottom", open: controlled, onOpenChange, triggerClassName, className }: SheetProps) {
  const [inner, setInner] = useState(false);
  const open = controlled ?? inner;
  const set = (v: boolean) => { setInner(v); onOpenChange?.(v); };
  const anchor = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const bottom = side === "bottom";
  const d = useMotionValue(0);
  const scrim = useTransform(d, [0, 300], [1, 0.2]);
  useOverlay(open, () => set(false), panel);
  const off = bottom ? { y: "100%" } : { x: "100%" };

  return (
    <>
      {trigger !== undefined && (
        <motion.button ref={anchor} type="button" aria-haspopup="dialog" aria-expanded={open} className={triggerClassName} onClick={() => set(true)} whileTap={{ scale: 0.96 }} transition={SPRING.pop}>{trigger}</motion.button>
      )}
      <AnimatePresence>
        {open && (
          <Portal anchor={anchor}>
            <motion.div key="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => set(false)} style={{ position: "absolute", inset: 0, pointerEvents: "auto" }}>
              <motion.div style={{ position: "absolute", inset: 0, background: "color-mix(in srgb, #000 42%, transparent)", opacity: scrim }} />
            </motion.div>
            <motion.div
              ref={panel}
              role="dialog"
              aria-modal="true"
              aria-label={typeof title === "string" ? title : undefined}
              tabIndex={-1}
              className={className}
              onClick={(e) => { if ((e.target as HTMLElement).closest("[data-close]")) set(false); }}
              initial={reduce ? { opacity: 0 } : off}
              animate={reduce ? { opacity: 1 } : { x: 0, y: 0 }}
              exit={reduce ? { opacity: 0 } : off}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 34 }}
              drag={reduce ? false : bottom ? "y" : "x"}
              dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
              dragElastic={bottom ? { top: 0.02, bottom: 0.7 } : { left: 0.02, right: 0.7 }}
              onDrag={(_, i) => d.set(bottom ? i.offset.y : i.offset.x)}
              onDragEnd={(_, i) => { const o = bottom ? i.offset.y : i.offset.x, v = bottom ? i.velocity.y : i.velocity.x; d.set(0); if (o > 120 || v > 600) set(false); }}
              style={{ position: "absolute", pointerEvents: "auto", outline: "none", background: SURFACE, overflow: "auto", ...(bottom ? { left: "50%", marginLeft: "calc(min(480px, 100vw) / -2)", width: "min(480px, 100vw)", bottom: 0, maxHeight: "82vh", borderRadius: `${corner(28)} ${corner(28)} 0 0`, padding: "10px 24px 28px" } : { top: 0, right: 0, bottom: 0, width: "min(380px, 100vw)", borderRadius: `${corner(28)} 0 0 ${corner(28)}`, padding: "24px" }) }}
            >
              {bottom && <div aria-hidden style={{ width: 40, height: 5, borderRadius: 3, background: FILL3, margin: "0 auto 14px" }} />}
              <motion.div initial={reduce ? false : { opacity: 0, y: 8, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ default: { ...SPRING.soft, delay: 0.12 }, opacity: { duration: 0.25, delay: 0.12 }, filter: { duration: 0.25, delay: 0.12 } }}>
                <h2 style={{ margin: 0, fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em" }}>{title}</h2>
                {children && <div style={{ marginTop: 14, fontSize: 14, lineHeight: 1.6 }}>{children}</div>}
              </motion.div>
            </motion.div>
          </Portal>
        )}
      </AnimatePresence>
    </>
  );
}
