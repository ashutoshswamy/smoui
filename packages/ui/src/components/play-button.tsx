import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, FILL2, ON_ACCENT, SPRING } from "./tokens";
import { Icon } from "./icon";

export interface PlayButtonProps {
  /** Controlled state. */
  playing?: boolean;
  defaultPlaying?: boolean;
  onChange?: (playing: boolean) => void;
  /** 0-1. When given, a ring around the button fills to show how far along it is. */
  progress?: number;
  size?: number;
  className?: string;
}

/** Play and pause trade places inside a round button. While playing it breathes softly, and an optional ring tracks progress. */
export function PlayButton({ playing, defaultPlaying = false, onChange, progress, size = 64, className }: PlayButtonProps) {
  const [own, setOwn] = useState(defaultPlaying);
  const on = playing ?? own;
  const reduce = useReducedMotion();
  const R = size / 2 - 3;
  return (
    <motion.button
      type="button"
      className={className}
      aria-label={on ? "Pause" : "Play"}
      aria-pressed={on}
      onClick={() => { setOwn(!on); onChange?.(!on); }}
      whileTap={{ scale: 0.92 }}
      transition={SPRING.pop}
      style={{ position: "relative", width: size, height: size, border: 0, padding: 0, background: "transparent", color: ON_ACCENT, cursor: "pointer", display: "grid", placeItems: "center", borderRadius: 999 }}
    >
      {progress !== undefined && (
        <svg aria-hidden viewBox={`0 0 ${size} ${size}`} width={size} height={size} style={{ position: "absolute", inset: 0, rotate: "-90deg", color: ACCENT }}>
          <circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke={FILL2} strokeWidth={3} />
          <motion.circle cx={size / 2} cy={size / 2} r={R} fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" initial={false} animate={{ pathLength: Math.max(0.001, Math.min(1, progress)) }} transition={reduce ? { duration: 0 } : { duration: 0.25, ease: "linear" }} />
        </svg>
      )}
      <motion.span aria-hidden animate={on && !reduce ? { scale: [1, 1.05, 1] } : { scale: 1 }} transition={on && !reduce ? { duration: 1.8, repeat: Infinity, ease: "easeInOut" } : SPRING.settle} style={{ position: "absolute", inset: progress !== undefined ? 8 : 0, borderRadius: 999, background: ACCENT }} />
      <span style={{ position: "relative", width: size * 0.4, height: size * 0.4, display: "grid", placeItems: "center" }}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={on ? "pause" : "play"} initial={reduce ? false : { opacity: 0, scale: 0.4, rotate: on ? -45 : 45 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4, rotate: on ? 45 : -45 }} transition={SPRING.pop} style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", marginLeft: on ? 0 : "6%" }}>
            <Icon name={on ? "pauseSolid" : "playSolid"} size={size * 0.4} />
          </motion.span>
        </AnimatePresence>
      </span>
    </motion.button>
  );
}
