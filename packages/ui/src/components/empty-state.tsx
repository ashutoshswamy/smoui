import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { Icon } from "./icon";
import type { IconName } from "./icons";
import { ACCENT, corner, FILL2, FILL3, ON_ACCENT, SPRING, SURFACE, tone } from "./tokens";

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: IconName;
  /** Primary button label. */
  action?: string;
  onAction?: () => void;
  /** Quieter second action. */
  secondary?: string;
  onSecondary?: () => void;
  /** Replaces the built-in buttons. */
  children?: ReactNode;
  className?: string;
}

/** What to show when there is nothing yet. Three cards fan out behind an icon, the text rises in, and pointing at it spreads the cards a little wider. */
export function EmptyState({ title, description, icon = "inbox", action, onAction, secondary, onSecondary, children, className }: EmptyStateProps) {
  const reduce = useReducedMotion();
  const card = (rot: number, x: number, bg: string, d: number) => ({
    initial: reduce ? false as const : { opacity: 0, y: 24, rotate: 0, x: 0 },
    animate: { opacity: 1, y: 0, rotate: rot, x },
    variants: { rest: { rotate: rot, x }, hover: { rotate: rot * 1.7, x: x * 1.6 } },
    transition: { ...SPRING.settle, delay: d },
    style: { position: "absolute" as const, left: "50%", top: 0, width: 76, height: 92, marginLeft: -38, borderRadius: corner(20), background: bg, transformOrigin: "50% 100%" },
  });
  return (
    <motion.div className={className} initial="rest" whileHover="hover" animate="rest" style={{ display: "grid", justifyItems: "center", textAlign: "center", padding: "28px 20px", maxWidth: 360, margin: "0 auto" }}>
      <div aria-hidden style={{ position: "relative", width: 140, height: 112, marginBottom: 20 }}>
        <motion.span {...card(-12, -22, FILL2, 0.05)} />
        <motion.span {...card(11, 22, FILL3, 0.12)} />
        <motion.span {...card(0, 0, SURFACE, 0.2)} />
        <motion.span initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ ...SPRING.pop, delay: 0.4 }}
          style={{ position: "absolute", left: "50%", top: 22, marginLeft: -22, width: 44, height: 44, borderRadius: corner(16), background: tone(100), color: ON_ACCENT, display: "grid", placeItems: "center" }}>
          <Icon name={icon} size={22} />
        </motion.span>
      </div>
      <motion.h3 initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ ...SPRING.soft, delay: 0.3 }} style={{ margin: 0, fontSize: 18, fontWeight: 600, letterSpacing: "-0.02em" }}>{title}</motion.h3>
      {description && <motion.p initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 0.65, y: 0 }} transition={{ ...SPRING.soft, delay: 0.36 }} style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.55 }}>{description}</motion.p>}
      <motion.div initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ ...SPRING.soft, delay: 0.44 }} style={{ display: "flex", gap: 8, marginTop: 18, flexWrap: "wrap", justifyContent: "center" }}>
        {children ?? (
          <>
            {action && <motion.button type="button" onClick={onAction} whileTap={{ scale: 0.95 }} transition={SPRING.pop} style={{ border: 0, borderRadius: corner(999), padding: "10px 18px", background: ACCENT, color: ON_ACCENT, font: "inherit", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>{action}</motion.button>}
            {secondary && <motion.button type="button" onClick={onSecondary} whileTap={{ scale: 0.95 }} transition={SPRING.pop} style={{ border: 0, borderRadius: corner(999), padding: "10px 18px", background: FILL2, color: "inherit", font: "inherit", fontSize: 14, fontWeight: 500, cursor: "pointer" }}>{secondary}</motion.button>}
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
