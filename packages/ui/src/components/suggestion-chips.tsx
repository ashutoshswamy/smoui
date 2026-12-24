import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { corner, FILL1, FILL2, INVERSE, ON_INVERSE, SPRING } from "./tokens";

export interface SuggestionChipsProps {
  suggestions: string[];
  onPick?: (text: string) => void;
  className?: string;
}

/** Prompt suggestions that float in one after another. Pointing lifts one, picking pops it and the rest step back. */
export function SuggestionChips({ suggestions, onPick, className }: SuggestionChipsProps) {
  const reduce = useReducedMotion();
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <div className={className} role="group" aria-label="Suggestions" style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", maxWidth: 420 }}>
      {suggestions.map((s, i) => {
        const on = picked === s;
        return (
          <motion.button
            key={s}
            type="button"
            initial={reduce ? false : { opacity: 0, y: 12, scale: 0.9, filter: "blur(4px)" }}
            animate={{ opacity: picked && !on ? 0.4 : 1, y: 0, scale: on ? 1.04 : 1, filter: "blur(0px)" }}
            whileHover={reduce ? undefined : { y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ default: { ...SPRING.settle, delay: picked ? 0 : 0.2 + i * 0.07 }, opacity: { duration: 0.2, delay: picked ? 0 : 0.2 + i * 0.07 }, filter: { duration: 0.3, delay: 0.2 + i * 0.07 } }}
            onClick={() => { setPicked(on ? null : s); if (!on) onPick?.(s); }}
            style={{ height: 38, padding: "0 16px", border: 0, borderRadius: corner(999), font: "inherit", fontSize: 14, cursor: "pointer", background: on ? INVERSE : FILL2, color: on ? ON_INVERSE : "inherit", transition: "background .2s, color .2s", whiteSpace: "nowrap", boxShadow: "none", outlineOffset: 2 }}
            aria-pressed={on}
          >
            {s}
          </motion.button>
        );
      })}
    </div>
  );
}
