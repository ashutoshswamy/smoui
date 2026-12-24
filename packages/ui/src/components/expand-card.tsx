import type { ReactNode } from "react";
import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, SPRING } from "./tokens";
import { Paths } from "./icon";
import { ICONS } from "./icons";

export interface ExpandCardProps {
  title: ReactNode;
  summary?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

/** Card that grows in place to reveal more. Siblings reflow smoothly. */
export function ExpandCard({ title, summary, children, defaultOpen = false, className }: ExpandCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const reduce = useReducedMotion();
  return (
    <div className={className} style={{ borderRadius: corner(20), overflow: "hidden" }}>
      <motion.button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        style={{ width: "100%", textAlign: "left", border: 0, background: "transparent", color: "inherit", font: "inherit", cursor: "pointer", padding: 0, display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}
      >
        <span style={{ display: "block" }}>
          <span style={{ display: "block", fontWeight: 600 }}>{title}</span>
          {summary && <span style={{ display: "block", opacity: 0.65, fontSize: "0.9em", marginTop: 2 }}>{summary}</span>}
        </span>
        <motion.svg
          aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"
          strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 4, opacity: 0.6 }}
          animate={{ rotate: open ? 45 : 0 }} transition={SPRING.pop}
        >
          <Paths name="plus" />
        </motion.svg>
      </motion.button>
      {/* The height itself springs, both ways, so closing is the opening played back. The old version let the content vanish first and only then shrank the card. */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            id={id}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={reduce ? { duration: 0 } : { height: SPRING.calm, opacity: { duration: 0.25 } }}
            style={{ overflow: "hidden" }}
          >
            <motion.div
              initial={reduce ? false : { y: 8, filter: "blur(4px)" }}
              animate={{ y: 0, filter: "blur(0px)" }}
              exit={reduce ? undefined : { y: 8, filter: "blur(4px)" }}
              transition={{ y: SPRING.soft, filter: { duration: 0.25 } }}
              style={{ paddingTop: 12 }}
            >
              {children}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
