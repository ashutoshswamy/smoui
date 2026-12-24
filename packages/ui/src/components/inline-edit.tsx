import { useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "motion/react";
import { corner, EDGE, FADE_BLUR, FILL2, FILL3, NEGATIVE, POSITIVE, SPRING } from "./tokens";
import { Icon } from "./icon";

export interface InlineEditProps {
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  /** Return a message to refuse the edit. It shows under the field and the field stays open. */
  validate?: (value: string) => string | undefined;
  className?: string;
}

/**
 * Text that edits in place. Hover shows a pencil; press and it turns into a field of the same size and type, with a tick and a cross beside it.
 * Enter or the tick saves, Escape or the cross puts the old text back, and a save flashes a small tick so you know it landed.
 */
export function InlineEdit({ label, value, defaultValue = "", onChange, placeholder = "Add text", validate, className }: InlineEditProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const [draft, setDraft] = useState(current);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState<string>();
  const [saved, setSaved] = useState(false);
  const reduce = useReducedMotion();
  const shake = useAnimationControls();
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const input = useRef<HTMLInputElement>(null);

  const commit = () => {
    const next = draft.trim();
    const bad = next ? validate?.(next) : undefined;
    if (bad) { setError(bad); if (!reduce) shake.start({ x: [0, -6, 5, -3, 0], transition: { duration: 0.32 } }); input.current?.focus(); return; }
    if (next && next !== current) { if (value === undefined) setInner(next); onChange?.(next); setSaved(true); clearTimeout(timer.current); timer.current = setTimeout(() => setSaved(false), 1400); }
    setError(undefined); setEditing(false);
  };
  const cancel = () => { setError(undefined); setEditing(false); };
  const round = { border: 0, width: 32, height: 32, borderRadius: corner(999), display: "grid", placeItems: "center", cursor: "pointer", padding: 0, flex: "none" } as const;

  return (
    <div className={className} style={{ display: "inline-grid", gap: 4, minWidth: 0 }}>
      <AnimatePresence mode="popLayout" initial={false}>
        {editing ? (
          <motion.div key="edit" animate={shake} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <input ref={input} autoFocus aria-label={label} aria-invalid={!!error} value={draft} onChange={(e) => { setDraft(e.target.value); setError(undefined); }}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); commit(); } if (e.key === "Escape") cancel(); }}
              style={{ minWidth: 160, height: 40, padding: "0 12px", border: 0, borderRadius: corner(12), background: FILL2, boxShadow: EDGE, color: "inherit", font: "inherit", outline: "none" }} />
            <motion.button type="button" aria-label="Save" onMouseDown={(e) => e.preventDefault()} onClick={commit} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} whileTap={{ scale: 0.88 }} transition={SPRING.pop} style={{ ...round, background: FILL3, color: POSITIVE }}><Icon name="check" size={17} strokeWidth={2.4} /></motion.button>
            <motion.button type="button" aria-label="Cancel" onMouseDown={(e) => e.preventDefault()} onClick={cancel} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} whileTap={{ scale: 0.88 }} transition={{ ...SPRING.pop, delay: 0.03 }} style={{ ...round, background: FILL3, color: "inherit" }}><Icon name="xMark" size={17} strokeWidth={2.2} /></motion.button>
          </motion.div>
        ) : (
          <motion.button key="show" type="button" aria-label={`Edit ${label}`} onClick={() => { setDraft(current); setError(undefined); setEditing(true); }} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={FADE_BLUR} whileHover={{ backgroundColor: "rgba(127,127,127,.12)" }}
            style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 40, padding: "0 12px", margin: "0 -12px", border: 0, borderRadius: corner(12), background: "transparent", color: "inherit", font: "inherit", textAlign: "left", cursor: "text" }}>
            <span style={{ opacity: current ? 1 : 0.55 }}>{current || placeholder}</span>
            <AnimatePresence mode="popLayout" initial={false}>
              {saved ? <motion.span key="ok" aria-hidden initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }} transition={SPRING.pop} style={{ display: "grid", color: POSITIVE }}><Icon name="check" size={16} strokeWidth={2.6} /></motion.span>
                : <motion.span key="pen" aria-hidden initial={false} animate={{ opacity: 0.4 }} style={{ display: "grid" }}><Icon name="pencil" size={15} strokeWidth={1.9} /></motion.span>}
            </AnimatePresence>
          </motion.button>
        )}
      </AnimatePresence>
      <AnimatePresence>{error && <motion.span key="err" role="alert" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={FADE_BLUR} style={{ fontSize: 12.5, color: NEGATIVE }}>{error}</motion.span>}</AnimatePresence>
    </div>
  );
}
