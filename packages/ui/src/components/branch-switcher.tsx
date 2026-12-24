import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { corner, EDGE, FILL2, SPRING } from "./tokens";

export interface BranchSwitcherProps {
  /** Zero-based index of the version shown. */
  index: number;
  count: number;
  onChange: (index: number) => void;
  /** Adds a regenerate button that makes a new version. */
  onRegenerate?: () => void;
  className?: string;
}

/** "2 / 3" for a regenerated reply: step through earlier versions with the arrows, and the count rolls in the direction you moved. */
export function BranchSwitcher({ index, count, onChange, onRegenerate, className }: BranchSwitcherProps) {
  const reduce = useReducedMotion();
  const btn = (label: string, name: "chevronLeft" | "chevronRight" | "refresh", fn: () => void, off?: boolean) => (
    <motion.button type="button" aria-label={label} disabled={off} onClick={fn} whileTap={reduce || off ? undefined : { scale: 0.86 }} style={{ display: "grid", placeItems: "center", width: 32, height: 32, border: 0, borderRadius: corner(999), background: "transparent", color: "inherit", cursor: off ? "default" : "pointer", padding: 0, opacity: off ? 0.3 : 0.85 }}><Icon name={name} size={16} strokeWidth={2.2} /></motion.button>
  );
  return (
    <span role="group" aria-label="Versions" className={className} style={{ display: "inline-flex", alignItems: "center", height: 36, padding: "0 2px", borderRadius: corner(999), background: FILL2, boxShadow: EDGE, fontSize: 13, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>
      {btn("Previous version", "chevronLeft", () => onChange(index - 1), index <= 0)}
      <span aria-live="polite" style={{ position: "relative", display: "inline-grid", placeItems: "center", minWidth: 40, overflow: "hidden", height: 20 }}>
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span key={index} initial={reduce ? false : { y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={reduce ? { duration: 0 } : SPRING.fade}>{index + 1} / {count}</motion.span>
        </AnimatePresence>
      </span>
      {btn("Next version", "chevronRight", () => onChange(index + 1), index >= count - 1)}
      {onRegenerate && btn("Regenerate", "refresh", onRegenerate)}
    </span>
  );
}
