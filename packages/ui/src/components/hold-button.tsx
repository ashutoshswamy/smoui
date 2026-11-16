import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { FADE_BLUR, SPRING } from "./tokens";

export interface HoldButtonProps {
  children: ReactNode;
  /** Shown after the hold completes. */
  doneLabel?: ReactNode;
  /** Milliseconds to hold. */
  holdMs?: number;
  onComplete?: () => void;
  className?: string;
}

/** Press and hold to confirm. The fill sweeps in; let go early and it springs back. Space and Enter work too. */
export function HoldButton({ children, doneLabel = "Done", holdMs = 900, onComplete, className }: HoldButtonProps) {
  const progress = useMotionValue(0);
  const run = useRef<ReturnType<typeof animate> | null>(null);
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => () => clearTimeout(reset.current), []);

  const start = () => {
    if (done) return;
    run.current?.stop();
    run.current = animate(progress, 1, {
      duration: reduce ? 0.01 : holdMs / 1000,
      ease: "linear",
      onComplete: () => {
        setDone(true);
        onComplete?.();
        reset.current = setTimeout(() => {
          setDone(false);
          animate(progress, 0, SPRING.calm);
        }, 1600);
      },
    });
  };
  const cancel = () => {
    if (done) return;
    run.current?.stop();
    animate(progress, 0, SPRING.calm);
  };

  return (
    <motion.button
      type="button"
      className={className}
      whileTap={{ scale: 0.96 }}
      transition={SPRING.pop}
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) start();
      }}
      onKeyUp={(e) => (e.key === " " || e.key === "Enter") && cancel()}
      style={{ position: "relative", overflow: "hidden", userSelect: "none" }}
    >
      <motion.span
        aria-hidden
        style={{ position: "absolute", inset: 0, background: "currentColor", opacity: 0.2, scaleX: progress, transformOrigin: "left" }}
      />
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={done ? "done" : "idle"}
          initial={reduce ? false : { y: 12, opacity: 0, filter: "blur(4px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={reduce ? undefined : { y: -12, opacity: 0, filter: "blur(4px)" }}
          transition={FADE_BLUR}
          style={{ position: "relative", display: "block" }}
        >
          {done ? doneLabel : children}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
