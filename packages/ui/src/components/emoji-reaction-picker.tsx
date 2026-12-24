import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL2, FILL3, INVERSE, ON_INVERSE, SPRING } from "./tokens";
import { useCorner } from "./style-provider";

export interface EmojiReaction {
  emoji: string;
  label: string;
}

export interface EmojiReactionPickerProps {
  reactions?: EmojiReaction[];
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (emoji: string | null) => void;
  label?: string;
  className?: string;
}

const DEFAULT: EmojiReaction[] = [
  { emoji: "👍", label: "Like" }, { emoji: "❤️", label: "Love" }, { emoji: "😂", label: "Funny" }, { emoji: "😮", label: "Surprised" }, { emoji: "😢", label: "Sad" },
];
const SLOT = 44;

/**
 * A row of reactions that swell toward your pointer like a dock: the nearest grows most and its name appears above it.
 * Pressing one drops a pill behind it and releases a small burst of that reaction; pressing the active one clears it.
 */
export function EmojiReactionPicker({ reactions = DEFAULT, value, defaultValue = null, onChange, label = "Reaction", className }: EmojiReactionPickerProps) {
  const cornerOf = useCorner();
  const [inner, setInner] = useState<string | null>(defaultValue);
  const selected = value === undefined ? inner : value;
  const [x, setX] = useState<number | null>(null);
  const [burst, setBurst] = useState<{ id: number; i: number } | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();
  const reduce = useReducedMotion();
  const near = (i: number) => (x === null || reduce ? 0 : Math.max(0, 1 - Math.abs(x - (i * (SLOT + 4) + 4 + SLOT / 2)) / (SLOT * 1.7)));
  const hot = x === null ? -1 : reactions.reduce((b, _, i) => (near(i) > near(b) ? i : b), 0);
  return (
    <div ref={root} className={className} role="group" aria-label={label} onPointerMove={(e) => { const r = root.current!.getBoundingClientRect(); setX(e.clientX - r.left); }} onPointerLeave={() => setX(null)}
      style={{ position: "relative", display: "inline-flex", gap: 4, padding: 4, borderRadius: corner(999), background: FILL2, boxShadow: EDGE }}>
      {reactions.map((r, i) => {
        const on = selected === r.emoji, k = near(i);
        return (
          <motion.button key={r.emoji} type="button" aria-label={r.label} aria-pressed={on}
            onClick={() => { const next = on ? null : r.emoji; if (value === undefined) setInner(next); onChange?.(next); if (next && !reduce) setBurst({ id: Date.now(), i }); }}
            onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setX(i * (SLOT + 4) + 4 + SLOT / 2); }} onBlur={() => setX(null)}
            animate={{ scale: 1 + k * 0.55, y: -k * 6 }} whileTap={reduce ? undefined : { scale: 0.9 }} transition={SPRING.follow}
            style={{ position: "relative", width: SLOT, height: SLOT, display: "grid", placeItems: "center", border: 0, borderRadius: corner(999), background: "transparent", cursor: "pointer", fontSize: 24, lineHeight: 1, padding: 0, zIndex: Math.round(k * 10) }}>
            {on && <motion.span layoutId={`${id}-pill`} aria-hidden transition={reduce ? { duration: 0 } : SPRING.settle} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(999), background: FILL3 }} />}
            <span style={{ position: "relative" }}>{r.emoji}</span>
          </motion.button>
        );
      })}
      <AnimatePresence>
        {hot >= 0 && near(hot) > 0.3 && (
          <motion.span key="tip" aria-hidden initial={{ opacity: 0, y: 4, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1, left: hot * (SLOT + 4) + 4 + SLOT / 2 }} exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.1 } }} transition={{ left: SPRING.lead, default: SPRING.pop }}
            style={{ position: "absolute", top: -34, marginLeft: 0, translate: "-50% 0", height: 24, padding: "0 10px", borderRadius: corner(999), background: INVERSE, color: ON_INVERSE, fontSize: 12, fontWeight: 500, display: "inline-flex", alignItems: "center", whiteSpace: "nowrap", pointerEvents: "none" }}>
            {reactions[hot].label}
          </motion.span>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {burst && Array.from({ length: 6 }, (_, n) => (
          <motion.span key={`${burst.id}-${n}`} aria-hidden initial={{ opacity: 1, x: 0, y: 0, scale: 0.6 }} animate={{ opacity: 0, x: (n - 2.5) * 11, y: -38 - (n % 3) * 10, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}
            onAnimationComplete={() => n === 5 && setBurst(null)}
            style={{ position: "absolute", left: burst.i * (SLOT + 4) + 4 + SLOT / 2 - 8, top: 8, fontSize: 16, pointerEvents: "none" }}>
            {reactions[burst.i].emoji}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}
