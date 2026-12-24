import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, FADE_BLUR, FILL3, NEGATIVE, ON_ACCENT, SPRING } from "./tokens";
import { Icon } from "./icon";
import { useCorner } from "./style-provider";

export interface FollowButtonProps {
  /** Controlled state. Leave out to let the button keep its own. */
  following?: boolean;
  defaultFollowing?: boolean;
  onChange?: (following: boolean) => void;
  className?: string;
}

/** Follow becomes Following, and the pill resizes to fit. Point at Following and it offers Unfollow in red, so the undo is never a surprise. */
export function FollowButton({ following, defaultFollowing = false, onChange, className }: FollowButtonProps) {
  const cornerOf = useCorner();
  const [own, setOwn] = useState(defaultFollowing);
  const [hov, setHov] = useState(false);
  const reduce = useReducedMotion();
  const on = following ?? own;
  const label = !on ? "Follow" : hov ? "Unfollow" : "Following";
  const icon = !on ? "userPlus" : hov ? "xMark" : "check";
  const flip = () => { setOwn(!on); onChange?.(!on); };
  return (
    <motion.button
      layout
      type="button"
      className={className}
      aria-pressed={on}
      onClick={flip}
      onPointerEnter={() => setHov(true)}
      onPointerLeave={() => setHov(false)}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && setHov(true)}
      onBlur={() => setHov(false)}
      whileTap={{ scale: 0.96 }}
      transition={SPRING.settle}
      style={{ position: "relative", isolation: "isolate", overflow: "hidden", border: 0, borderRadius: cornerOf(999), background: FILL3, color: on ? (hov ? NEGATIVE : "inherit") : ON_ACCENT, font: "inherit", fontWeight: 500, cursor: "pointer", height: 44, padding: "0 22px 0 18px", display: "inline-flex", alignItems: "center", gap: 8, whiteSpace: "nowrap", transition: "color .18s" }}
    >
      <motion.span aria-hidden initial={false} animate={{ opacity: on ? 0 : 1 }} transition={{ duration: reduce ? 0 : 0.2 }} style={{ position: "absolute", inset: 0, zIndex: -1, background: ACCENT }} />
      <motion.span layout="position" style={{ display: "inline-flex", position: "relative", width: 18, height: 18 }}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={icon} initial={reduce ? false : { opacity: 0, scale: 0.4, rotate: -60 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4, rotate: 60 }} transition={SPRING.pop} style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
            <Icon name={icon} size={18} strokeWidth={2} />
          </motion.span>
        </AnimatePresence>
      </motion.span>
      <motion.span layout="position" style={{ position: "relative", display: "inline-flex" }}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={label} initial={reduce ? false : { opacity: 0, y: 8, filter: "blur(3px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(3px)" }} transition={FADE_BLUR}>
            {label}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </motion.button>
  );
}
