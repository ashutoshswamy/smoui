import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { RollingNumber } from "./rolling-number";
import { ACCENT, corner, EDGE, FILL2, ON_ACCENT, SPRING, tone } from "./tokens";

export interface NotificationBellProps {
  /** Unread notifications. The bell rings whenever this goes up. */
  count?: number;
  onClick?: () => void;
  label?: string;
  /** Counts above this show as "max+". Default 99. */
  max?: number;
  className?: string;
}

/** The bell that tells you something arrived. A new notification swings it from the top like a real bell and sends a ring out; the count pops in, then rolls as it changes. */
export function NotificationBell({ count = 0, onClick, label = "Notifications", max = 99, className }: NotificationBellProps) {
  const reduce = useReducedMotion();
  const unread = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
  const prev = useRef(unread);
  const [ring, setRing] = useState(0);
  useEffect(() => { if (unread > prev.current) setRing((n) => n + 1); prev.current = unread; }, [unread]);
  return (
    <motion.button type="button" aria-label={`${label}${unread ? `, ${unread} unread` : ""}`} onClick={onClick} className={className} whileTap={reduce ? undefined : { scale: 0.9 }} transition={SPRING.pop}
      style={{ position: "relative", width: 44, height: 44, border: 0, borderRadius: corner(999), background: FILL2, boxShadow: EDGE, color: "inherit", display: "inline-grid", placeItems: "center", cursor: "pointer", padding: 0 }}>
      <AnimatePresence>
        {ring > 0 && !reduce && <motion.span key={ring} aria-hidden initial={{ scale: 1, opacity: 0.45 }} animate={{ scale: 1.9, opacity: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} style={{ position: "absolute", inset: 0, borderRadius: corner(999), background: tone(40), pointerEvents: "none" }} />}
      </AnimatePresence>
      <motion.span key={`bell-${ring}`} aria-hidden initial={false} animate={ring > 0 && !reduce ? { rotate: [0, -16, 13, -9, 5, -2, 0] } : { rotate: 0 }} transition={{ duration: 0.9, ease: "easeOut" }} style={{ display: "grid", transformOrigin: "50% 8%" }}>
        <Icon name={unread ? "bellSolid" : "bell"} size={22} />
      </motion.span>
      <AnimatePresence>
        {unread > 0 && (
          <motion.span key="badge" aria-hidden initial={reduce ? false : { scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={SPRING.pop}
            style={{ position: "absolute", top: -4, right: -6, minWidth: 20, height: 20, padding: "0 5px", borderRadius: 999, background: ACCENT, color: ON_ACCENT, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, lineHeight: 1 }}>
            {unread > max ? `${max}+` : <RollingNumber value={unread} />}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
