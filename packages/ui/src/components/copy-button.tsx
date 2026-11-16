import type { CSSProperties } from "react";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FADE_BLUR, SPRING } from "./tokens";
import { ICONS } from "./icons";

export interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/** Copies text, then swaps its label with a drawn checkmark. */
export function CopyButton({ text, label = "Copy", copiedLabel = "Copied", className, style }: CopyButtonProps) {
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();
  return (
    <motion.button
      type="button"
      className={className}
      whileTap={{ scale: 0.95 }}
      transition={SPRING.pop}
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setDone(true);
        setTimeout(() => setDone(false), 1600);
      }}
      style={{ display: "inline-flex", alignItems: "center", gap: 6, overflow: "hidden", ...style }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={done ? "done" : "idle"}
          initial={reduce ? false : { y: 14, opacity: 0, filter: "blur(4px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={reduce ? undefined : { y: -14, opacity: 0, filter: "blur(4px)" }}
          transition={FADE_BLUR}
          style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
        >
          {done && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
              <motion.path
                d={ICONS.check[0].d}
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.25, delay: 0.05 }}
              />
            </svg>
          )}
          {done ? copiedLabel : label}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
