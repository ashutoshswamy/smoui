import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FADE_BLUR, SPRING } from "./tokens";
import { Paths } from "./icon";
import { useCorner } from "./style-provider";

export interface StatefulButtonProps {
  children: ReactNode;
  /** Return a promise. Resolves: success. Rejects: error. */
  onClick?: () => void | Promise<unknown>;
  loadingLabel?: ReactNode;
  successLabel?: ReactNode;
  errorLabel?: ReactNode;
  /** Milliseconds before success or error returns to idle. */
  resetMs?: number;
  /** Set to "submit" inside a form so Enter in a field presses it. */
  type?: "button" | "submit";
  /** Merged over the button's own inline style, for when a class is not convenient. */
  style?: CSSProperties;
  className?: string;
}

type Phase = "idle" | "loading" | "success" | "error";

/** Submit button that morphs through idle, loading, success and error. It resizes on a transform, never on layout. */
export function StatefulButton({
  children, onClick, loadingLabel = "Saving", successLabel = "Saved", errorLabel = "Failed", resetMs = 1800, type = "button", style, className,
}: StatefulButtonProps) {
  const cornerOf = useCorner();
  const [phase, setPhase] = useState<Phase>("idle");
  const reduce = useReducedMotion();
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const run = async () => {
    if (phase !== "idle") return;
    setPhase("loading");
    let next: Phase = "success";
    try { await onClick?.(); } catch { next = "error"; }
    setPhase(next);
    timer.current = setTimeout(() => setPhase("idle"), resetMs);
  };

  const label = { idle: children, loading: loadingLabel, success: successLabel, error: errorLabel }[phase];
  return (
    <motion.button
      type={type}
      layout={!reduce}
      aria-busy={phase === "loading"}
      className={className}
      onClick={run}
      whileTap={phase === "idle" ? { scale: 0.96 } : undefined}
      transition={SPRING.soft}
      style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: cornerOf(999), overflow: "hidden", cursor: phase === "idle" ? "pointer" : "default", ...style }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {phase !== "idle" && (
          <motion.span
            key={phase}
            layout="position"
            aria-hidden
            initial={reduce ? false : { scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={reduce ? undefined : { scale: 0.4, opacity: 0 }}
            transition={SPRING.pop}
            style={{ display: "grid", placeItems: "center", width: 18, height: 18 }}
          >
            {phase === "loading" ? (
              <motion.svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" animate={reduce ? undefined : { rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}>
                <circle cx="12" cy="12" r="9" opacity="0.25" />
                <path d="M21 12a9 9 0 0 0-9-9" />
              </motion.svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                {phase === "success" ? <Paths name="check" /> : <Paths name="xMark" />}
              </svg>
            )}
          </motion.span>
        )}
      </AnimatePresence>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={phase}
          layout="position"
          aria-live="polite"
          initial={reduce ? false : { y: 10, opacity: 0, filter: "blur(4px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={reduce ? undefined : { y: -10, opacity: 0, filter: "blur(4px)" }}
          transition={FADE_BLUR}
          style={{ display: "block", whiteSpace: "nowrap" }}
        >
          {label}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
