import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL2, FILL3, NEGATIVE, ON_ACCENT, POSITIVE, SPRING } from "./tokens";

export interface PromoCodeFieldProps {
  /** Check the code. Resolve with a short description of the saving ("10% off"); reject to refuse it. */
  onApply: (code: string) => Promise<string | void> | string | void;
  /** Called when the person removes an applied code. */
  onRemove?: () => void;
  placeholder?: string;
  className?: string;
}

/** A discount-code row. Enter or Apply sends it; while it is checked the button works, a refusal shakes the field and says why, and an accepted code collapses into a chip with what it saved and a way to take it off. */
export function PromoCodeField({ onApply, onRemove, placeholder = "Promo code", className }: PromoCodeFieldProps) {
  const [code, setCode] = useState("");
  const [phase, setPhase] = useState<"idle" | "busy" | "done">("idle");
  const [note, setNote] = useState("");
  const [err, setErr] = useState("");
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const shake = useAnimationControls();
  const reduce = useReducedMotion();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    if (!c || phase === "busy") return;
    setPhase("busy"); setErr("");
    try { setNote((await onApply(c)) || ""); setCode(c); setPhase("done"); }
    catch (x) { setErr(x instanceof Error && x.message ? x.message : "That code did not work."); setPhase("idle"); if (!reduce) shake.start({ x: [0, -7, 6, -3, 0], transition: { duration: 0.32 } }); input.current?.focus(); }
  };
  const remove = () => { setPhase("idle"); setCode(""); setNote(""); onRemove?.(); setTimeout(() => input.current?.focus(), 0); };

  return (
    <div className={className} style={{ width: "100%", maxWidth: 360 }}>
      <AnimatePresence mode="wait" initial={false}>
        {phase === "done" ? (
          <motion.div key="done" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={FADE_BLUR} role="status" style={{ display: "flex", alignItems: "center", gap: 10, borderRadius: corner(999), padding: "8px 8px 8px 12px", background: FILL2, boxShadow: EDGE }}>
            <span aria-hidden style={{ display: "grid", placeItems: "center", width: 24, height: 24, borderRadius: 999, background: POSITIVE, color: "#fff", flexShrink: 0 }}>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.3, delay: 0.1 }} /></svg>
            </span>
            <span style={{ minWidth: 0, flex: 1, fontSize: 14 }}><b style={{ letterSpacing: "0.04em" }}>{code}</b>{note && <span style={{ opacity: 0.7 }}> · {note}</span>}</span>
            <button type="button" onClick={remove} style={{ border: 0, borderRadius: corner(999), padding: "6px 12px", font: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer", background: FILL3, color: "inherit" }}>Remove</button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }}>
            <motion.div animate={shake} style={{ display: "flex", alignItems: "center", gap: 6, borderRadius: corner(999), padding: 6, background: FILL2, boxShadow: EDGE }}>
              <label htmlFor={id} style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Promo code</label>
              <input id={id} ref={input} value={code} onChange={(e) => { setCode(e.target.value); if (err) setErr(""); }} placeholder={placeholder} autoComplete="off" autoCapitalize="characters" spellCheck={false} aria-invalid={!!err} aria-describedby={err ? `${id}-e` : undefined} style={{ flex: 1, minWidth: 0, border: 0, outline: "none", background: "none", color: "inherit", font: "inherit", fontSize: 15, padding: "6px 6px 6px 14px", textTransform: "uppercase", letterSpacing: "0.04em" }} />
              <motion.button type="submit" disabled={!code.trim()} aria-busy={phase === "busy"} whileTap={{ scale: 0.95 }} transition={SPRING.pop} style={{ border: 0, borderRadius: corner(999), padding: "10px 18px", font: "inherit", fontSize: 14, fontWeight: 600, cursor: code.trim() ? "pointer" : "default", background: code.trim() ? ACCENT : FILL3, color: code.trim() ? ON_ACCENT : "inherit", opacity: code.trim() ? 1 : 0.5, transition: "background-color .2s, opacity .2s" }}>{phase === "busy" ? "Checking" : "Apply"}</motion.button>
            </motion.div>
            <AnimatePresence initial={false}>
              {err && <motion.p id={`${id}-e`} role="alert" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={FADE_BLUR} style={{ margin: "8px 0 0 14px", fontSize: 13, color: NEGATIVE, overflow: "hidden" }}>{err}</motion.p>}
            </AnimatePresence>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
