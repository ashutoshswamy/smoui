import type { ReactNode } from "react";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL2, INK, NEGATIVE, POSITIVE, SPRING, WARNING } from "./tokens";
import { Icon } from "./icon";
import type { IconName } from "./icons";

export interface AlertProps {
  title: ReactNode;
  children?: ReactNode;
  tone?: "info" | "positive" | "warning" | "negative";
  icon?: IconName;
  /** A button or link under the text. */
  action?: ReactNode;
  /** Adds a close button. The alert folds away, then this runs. */
  onDismiss?: () => void;
  className?: string;
}

const COLOR = { info: null, positive: POSITIVE, warning: WARNING, negative: NEGATIVE } as const;
const ICON = { info: "info", positive: "check", warning: "exclamation", negative: "exclamation" } as const;

/** A message that stays on the page beside what it is about. Warnings and errors are announced to screen readers. For a message that comes and goes, use toast. */
export function Alert({ title, children, tone = "info", icon, action, onDismiss, className }: AlertProps) {
  const [shown, setShown] = useState(true);
  const reduce = useReducedMotion();
  const c = COLOR[tone];
  return (
    <AnimatePresence initial={false} onExitComplete={onDismiss}>
      {shown && (
        <motion.div role={tone === "negative" || tone === "warning" ? "alert" : "status"} className={className} exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }} transition={{ height: SPRING.calm, opacity: { duration: 0.15 } }} style={{ width: "100%", overflow: "hidden" }}>
          <div style={{ display: "flex", gap: 12, padding: 14, borderRadius: corner(16), background: c ? `color-mix(in srgb, ${c} 14%, transparent)` : FILL2, boxShadow: EDGE }}>
            <span style={{ display: "grid", height: 20, placeItems: "center", flexShrink: 0, color: c ? `color-mix(in srgb, ${c} 72%, ${INK})` : "inherit" }}><Icon name={icon ?? ICON[tone]} size={19} strokeWidth={2} /></span>
            <div style={{ flex: 1, minWidth: 0, display: "grid", gap: 4, fontSize: 14, lineHeight: "20px" }}>
              <div style={{ fontWeight: 600 }}>{title}</div>
              {children && <div style={{ opacity: 0.8 }}>{children}</div>}
              {action && <div style={{ marginTop: 6 }}>{action}</div>}
            </div>
            {onDismiss && (
              <motion.button type="button" aria-label="Dismiss" onClick={() => setShown(false)} whileTap={{ scale: 0.88 }} transition={SPRING.pop} style={{ display: "grid", placeItems: "center", flexShrink: 0, width: 28, height: 28, margin: "-4px -4px 0 0", border: 0, borderRadius: corner(999), background: "transparent", color: "inherit", cursor: "pointer" }}><Icon name="xMark" size={16} strokeWidth={2} /></motion.button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
