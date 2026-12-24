import type { ReactNode } from "react";
import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL1, FILL2, SPRING } from "./tokens";
import { Icon } from "./icon";

export interface CollapsibleProps {
  /** Content of the button that opens and closes the section. */
  trigger: ReactNode;
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

/** One section that folds away. The chevron turns and the content unfolds on a spring. For a stack of them, use Accordion. */
export function Collapsible({ trigger, children, open: controlled, defaultOpen = false, onOpenChange, className }: CollapsibleProps) {
  const [inner, setInner] = useState(defaultOpen);
  const [hot, setHot] = useState(false);
  const open = controlled ?? inner;
  const id = useId();
  const reduce = useReducedMotion();
  return (
    <div className={className} style={{ width: "100%" }}>
      <button
        type="button" aria-expanded={open} aria-controls={id}
        onClick={() => { setInner(!open); onOpenChange?.(!open); }}
        onPointerEnter={() => setHot(true)} onPointerLeave={() => setHot(false)}
        onFocus={(e) => { if (e.target.matches(":focus-visible")) setHot(true); }} onBlur={() => setHot(false)}
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, width: "100%", padding: "10px 12px", border: 0, outline: "none", borderRadius: corner(12), background: hot ? FILL2 : FILL1, boxShadow: EDGE, color: "inherit", font: "inherit", fontSize: 14, fontWeight: 600, textAlign: "left", cursor: "pointer", transition: "background .15s" }}
      >
        {trigger}
        <motion.span aria-hidden initial={false} animate={{ rotate: open ? 180 : 0 }} transition={reduce ? { duration: 0 } : SPRING.settle} style={{ display: "grid", flexShrink: 0, opacity: 0.6 }}><Icon name="chevronDown" size={16} strokeWidth={2} /></motion.span>
      </button>
      <div id={id}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduce ? undefined : { height: 0, opacity: 0 }} transition={{ height: SPRING.calm, opacity: { duration: 0.2 } }} style={{ overflow: "hidden" }}>
              <div style={{ padding: "10px 12px 4px", fontSize: 14, lineHeight: 1.6 }}>{children}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
