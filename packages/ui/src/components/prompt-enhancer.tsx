import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL2, FILL3, LIFT, ON_ACCENT, SPRING } from "./tokens";
import { Icon } from "./icon";

export interface PromptEnhancerProps {
  /** Turns the draft into a better one. May be async. */
  onEnhance: (draft: string) => string | Promise<string>;
  defaultValue?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  className?: string;
}

/** A prompt box with an Enhance button. While it works the box shimmers; the rewrite then streams in word by word, and Undo puts your draft back. */
export function PromptEnhancer({ onEnhance, defaultValue = "", placeholder = "Describe what you want", onChange, className }: PromptEnhancerProps) {
  const [v, setV] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const [prev, setPrev] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const live = useRef(true);
  useEffect(() => { live.current = true; return () => { live.current = false; clearInterval(timer.current); }; }, []);
  const set = (s: string) => { setV(s); onChange?.(s); };

  const enhance = async () => {
    const draft = v.trim(); if (!draft || busy) return;
    setBusy(true);
    const out = await onEnhance(draft);
    if (!live.current) return;
    setPrev(v); setBusy(false);
    if (reduce) { set(out); return; }
    const ws = out.split(/(\s+)/); let k = 0;
    clearInterval(timer.current);
    timer.current = setInterval(() => { k += 2; set(ws.slice(0, k).join("")); if (k >= ws.length) clearInterval(timer.current); }, 28);
  };
  const undo = () => { clearInterval(timer.current); if (prev !== null) set(prev); setPrev(null); };
  return (
    <div className={className} style={{ position: "relative", width: "100%", maxWidth: 440, borderRadius: corner(24), background: FILL2, boxShadow: EDGE, overflow: "hidden" }}>
      {busy && !reduce && <motion.span aria-hidden initial={{ x: "-100%" }} animate={{ x: "100%" }} transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }} style={{ position: "absolute", inset: 0, width: "60%", background: `linear-gradient(90deg, transparent, ${FILL3}, transparent)`, pointerEvents: "none" }} />}
      <textarea value={v} readOnly={busy} placeholder={placeholder} rows={6} aria-busy={busy} aria-label="Prompt" onChange={(e) => { setPrev(null); set(e.target.value); }}
        style={{ display: "block", width: "100%", boxSizing: "border-box", resize: "none", border: 0, outline: "none", background: "transparent", color: "inherit", font: "inherit", fontSize: 15, lineHeight: 1.5, padding: "16px 18px 6px", opacity: busy ? 0.55 : 1, transition: "opacity .2s" }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 6, padding: "6px 10px 10px" }}>
        <AnimatePresence initial={false}>
          {prev !== null && !busy && (
            <motion.button key="undo" type="button" onClick={undo} initial={reduce ? false : { opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={SPRING.fade} whileTap={{ scale: 0.95 }}
              style={{ border: 0, background: "transparent", color: "inherit", font: "inherit", fontSize: 13, height: 34, padding: "0 12px", borderRadius: corner(999), cursor: "pointer", opacity: 0.7, display: "inline-flex", alignItems: "center", gap: 6 }}><Icon name="refresh" size={14} strokeWidth={2} />Undo</motion.button>
          )}
        </AnimatePresence>
        <motion.button type="button" onClick={enhance} disabled={busy || !v.trim()} whileTap={{ scale: 0.95 }} transition={SPRING.pop}
          style={{ border: 0, height: 34, padding: "0 14px", borderRadius: corner(999), background: ACCENT, boxShadow: LIFT, color: ON_ACCENT, font: "inherit", fontSize: 14, fontWeight: 500, cursor: busy || !v.trim() ? "default" : "pointer", opacity: !v.trim() ? 0.4 : 1, display: "inline-flex", alignItems: "center", gap: 6, transition: "opacity .2s" }}>
          <motion.span animate={busy && !reduce ? { rotate: [0, 18, -18, 0], scale: [1, 1.25, 1] } : { rotate: 0, scale: 1 }} transition={busy ? { duration: 0.9, repeat: Infinity } : SPRING.settle} style={{ display: "grid" }}><Icon name="sparkles" size={16} strokeWidth={2} /></motion.span>
          <span style={{ position: "relative", display: "inline-grid" }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={busy ? "b" : "i"} initial={reduce ? false : { opacity: 0, y: 6, filter: "blur(2px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -6, filter: "blur(2px)" }} transition={FADE_BLUR}>{busy ? "Enhancing" : "Enhance"}</motion.span>
            </AnimatePresence>
          </span>
        </motion.button>
      </div>
    </div>
  );
}
