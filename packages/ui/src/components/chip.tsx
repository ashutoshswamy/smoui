import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL2, FILL3, ON_ACCENT, SPRING } from "./tokens";
import { Icon } from "./icon";
import type { IconName } from "./icons";
import { useCorner } from "./style-provider";

export interface ChipProps {
  label: string;
  selected?: boolean;
  defaultSelected?: boolean;
  onChange?: (selected: boolean) => void;
  /** A leading icon. A tick replaces it when the chip is selected. */
  icon?: IconName;
  /** Adds a remove button. Selecting and removing are separate presses. */
  onRemove?: () => void;
  disabled?: boolean;
  className?: string;
}

/** A selectable pill. Selecting it tints it and slides a tick in at the front while the pill grows to make room. With `onRemove` it also carries its own close button. */
export function Chip({ label, selected, defaultSelected = false, onChange, icon, onRemove, disabled = false, className }: ChipProps) {
  const cornerOf = useCorner();
  const [inner, setInner] = useState(defaultSelected);
  const on = selected ?? inner;
  const reduce = useReducedMotion();
  const lead = on ? "check" : icon;
  const fg = on ? ON_ACCENT : "inherit";
  return (
    <motion.span layout={!reduce} transition={SPRING.settle} className={className} style={{ display: "inline-flex", alignItems: "center", height: 36, borderRadius: cornerOf(999), background: on ? ACCENT : FILL2, boxShadow: EDGE, color: fg, opacity: disabled ? 0.45 : 1, transition: "background .2s, color .2s" }}>
      <motion.button
        layout={reduce ? false : "position"} type="button" aria-pressed={on} disabled={disabled}
        onClick={() => { if (selected === undefined) setInner(!on); onChange?.(!on); }}
        whileTap={disabled || reduce ? undefined : { scale: 0.95 }} transition={SPRING.pop}
        style={{ height: "100%", padding: onRemove ? "0 6px 0 14px" : "0 14px", border: 0, borderRadius: cornerOf(999), background: "none", color: "inherit", font: "inherit", fontSize: 13, fontWeight: 500, cursor: disabled ? "not-allowed" : "pointer", display: "inline-flex", alignItems: "center", gap: 6 }}
      >
        <AnimatePresence initial={false} mode="popLayout">
          {lead && (
            <motion.span key={lead} initial={reduce ? false : { opacity: 0, scale: 0.4, width: 0 }} animate={{ opacity: 1, scale: 1, width: 16 }} exit={{ opacity: 0, scale: 0.4, width: 0 }} transition={FADE_BLUR} style={{ display: "inline-grid", placeItems: "center", overflow: "hidden" }}>
              <Icon name={lead} size={16} strokeWidth={on ? 2.4 : 1.75} />
            </motion.span>
          )}
        </AnimatePresence>
        <motion.span layout={reduce ? false : "position"}>{label}</motion.span>
      </motion.button>
      {onRemove && (
        <motion.button type="button" aria-label={`Remove ${label}`} disabled={disabled} onClick={onRemove} whileTap={reduce ? undefined : { scale: 0.85 }} transition={SPRING.pop}
          style={{ width: 28, height: 28, marginRight: 4, border: 0, borderRadius: corner(999), background: on ? "rgba(255,255,255,.18)" : FILL3, color: "inherit", cursor: disabled ? "not-allowed" : "pointer", display: "grid", placeItems: "center", padding: 0 }}>
          <Icon name="xMark" size={14} strokeWidth={2.4} />
        </motion.button>
      )}
    </motion.span>
  );
}
