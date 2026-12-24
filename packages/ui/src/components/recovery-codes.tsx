import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL2, FILL3, LIFT, MONO, ON_ACCENT, SPRING } from "./tokens";
import { Checkbox } from "./checkbox";
import { CopyButton } from "./copy-button";

export interface RecoveryCodesProps {
  codes: string[];
  /** Called once the person says they saved the codes and presses Continue. */
  onConfirm?: () => void | Promise<unknown>;
  filename?: string;
  className?: string;
}

/** One-time backup codes for two-factor sign-in. They stay blurred until revealed, copy or download in one press, and Continue unlocks only after the person confirms they stored them. */
export function RecoveryCodes({ codes, onConfirm, filename = "recovery-codes.txt", className }: RecoveryCodesProps) {
  const [shown, setShown] = useState(false);
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();
  const text = codes.join("\n");

  const download = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text + "\n"], { type: "text/plain" }));
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    setShown(true);
  };
  const go = async () => { setBusy(true); try { await onConfirm?.(); setDone(true); } finally { setBusy(false); } };
  const ready = saved && shown && !busy && !done;
  const pill: React.CSSProperties = { border: 0, borderRadius: corner(999), padding: "9px 16px", font: "inherit", fontSize: 14, fontWeight: 600, cursor: "pointer", background: FILL3, color: "inherit" };

  return (
    <section aria-label="Recovery codes" className={className} style={{ width: "100%", maxWidth: 400, borderRadius: corner(28), padding: 24, background: FILL2, boxShadow: EDGE }}>
      <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: "-0.01em" }}>Your recovery codes</h3>
      <p style={{ margin: "6px 0 18px", fontSize: 14, lineHeight: 1.45, opacity: 0.7 }}>Each code works once if you lose your device. Keep them somewhere only you can reach.</p>

      <div style={{ position: "relative" }}>
        <ul aria-hidden={!shown} style={{ listStyle: "none", margin: 0, padding: 16, display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px 16px", borderRadius: corner(18), background: FILL3, fontFamily: MONO, fontSize: 15, fontVariantNumeric: "tabular-nums", filter: shown ? "blur(0)" : "blur(7px)", transition: reduce ? "none" : "filter .35s", userSelect: shown ? "text" : "none" }}>
          {codes.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <AnimatePresence>
          {!shown && (
            <motion.button type="button" onClick={() => setShown(true)} exit={{ opacity: 0 }} transition={FADE_BLUR} whileTap={{ scale: 0.96 }} style={{ position: "absolute", left: "50%", top: "50%", translate: "-50% -50%", border: 0, borderRadius: corner(999), padding: "10px 20px", font: "inherit", fontWeight: 600, fontSize: 14, cursor: "pointer", background: ACCENT, boxShadow: LIFT, color: ON_ACCENT }}>Reveal codes</motion.button>
          )}
        </AnimatePresence>
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
        <CopyButton text={text} label="Copy all" style={pill} />
        <button type="button" onClick={download} style={pill}>Download</button>
      </div>

      <div style={{ marginTop: 20, fontSize: 14 }}>
        <Checkbox checked={saved} onChange={setSaved}>I stored these codes somewhere safe</Checkbox>
      </div>
      <motion.button type="button" disabled={!ready} aria-disabled={!ready} onClick={go} whileTap={ready ? { scale: 0.97 } : undefined} transition={SPRING.pop} style={{ width: "100%", marginTop: 16, border: 0, borderRadius: corner(999), padding: "13px 0", font: "inherit", fontWeight: 600, fontSize: 15, cursor: ready ? "pointer" : "default", background: ready || done ? ACCENT : FILL3, color: ready || done ? ON_ACCENT : "inherit", opacity: ready || done ? 1 : 0.5, transition: "background-color .25s, opacity .25s" }}>
        {done ? "Two-factor is on" : busy ? "Working" : "Continue"}
      </motion.button>
      {!shown && !done && <p style={{ margin: "10px 0 0", fontSize: 12, opacity: 0.6, textAlign: "center" }}>Reveal the codes to continue.</p>}
    </section>
  );
}
