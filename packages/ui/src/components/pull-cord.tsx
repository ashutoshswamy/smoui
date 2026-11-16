import { useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { ACCENT, FILL3, SPRING } from "./tokens";

export interface PullCordProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  /** Accessible name. */
  label: string;
  className?: string;
}

const REST = 70; // cord length at rest, px
const PULL = 42; // how far you must pull to flip it

/** A lamp pull cord. Drag the handle down and let go: the cord stretches, the handle snaps back with a small overshoot, and the bulb flips. Space and Enter pull it for you. */
export function PullCord({ checked, defaultChecked = false, onChange, label, className }: PullCordProps) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  const reduce = useReducedMotion();
  const y = useMotionValue(0);
  const len = useTransform(y, (v) => REST + v);
  const flip = () => { setInner(!on); onChange?.(!on); };
  const tug = () => {
    flip();
    if (!reduce) animate(y, [0, 30, 0], { duration: 0.45, ease: "easeOut" });
  };

  return (
    <div className={className} style={{ position: "relative", display: "inline-flex", flexDirection: "column", alignItems: "center", width: 96 }}>
      <span
        aria-hidden
        style={{ width: 44, height: 44, borderRadius: 999, display: "block", position: "relative", background: on ? ACCENT : FILL3, transition: reduce ? undefined : "background-color .25s" }}
      >
        <motion.span initial={false} animate={{ opacity: on ? 0.5 : 0, scale: on ? 1 : 0.6 }} transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "absolute", inset: -26, borderRadius: 999, background: `radial-gradient(closest-side, ${ACCENT}, transparent)`, pointerEvents: "none" }} />
      </span>
      <svg width="4" height={REST + 60} viewBox={`0 0 4 ${REST + 60}`} aria-hidden style={{ overflow: "visible", position: "absolute", top: 40, left: "50%", marginLeft: -2 }}>
        <motion.line x1="2" y1="0" x2="2" y2={len} stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      </svg>
      <motion.button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={label}
        drag={reduce ? false : "y"}
        dragConstraints={{ top: 0, bottom: 64 }}
        dragElastic={{ top: 0, bottom: 0.25 }}
        dragSnapToOrigin
        dragTransition={{ bounceStiffness: 520, bounceDamping: 11 }}
        onDragEnd={() => { if (y.get() > PULL) flip(); }}
        onClick={(e) => { if (e.detail === 0) tug(); }}
        whileTap={{ scale: 0.94 }}
        transition={SPRING.pop}
        style={{ y, marginTop: REST - 4, width: 22, height: 34, borderRadius: 999, border: 0, background: "currentColor", opacity: 0.85, cursor: "grab", touchAction: "none", position: "relative" }}
      />
    </div>
  );
}
