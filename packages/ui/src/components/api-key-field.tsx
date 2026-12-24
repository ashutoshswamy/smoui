import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL2, FILL3, MONO, NEGATIVE, POSITIVE, SPRING, SURFACE, WARNING } from "./tokens";
import { Icon, Paths } from "./icon";

export interface ApiKeyFieldProps {
  /** The secret. Masked down to its prefix and last four characters until revealed. */
  value: string;
  label?: string;
  /** Rotate the key. Resolve to the new value; the field swaps to it and reveals it once. */
  onRegenerate?: () => Promise<string> | string;
  /** Shown under the key, e.g. "Created 12 Mar, last used today". */
  meta?: string;
  /** Seconds a revealed key stays visible before it masks itself. 0 keeps it. Default 10. */
  autoHideSeconds?: number;
  className?: string;
}

const PREFIX = /^([a-z]{2,4})_(live|test)_/i;

/** One character that swaps between a dot and itself: the new face fades in a beat after its left neighbour, so a reveal reads as a wave. */
function Ch({ c, i, secret, shown, wave, reduce }: { c: string; i: number; secret: boolean; shown: boolean; wave: boolean; reduce: boolean | null }) {
  const visible = !secret || shown;
  return (
    <span style={{ display: "inline-block", width: "1ch", textAlign: "center", opacity: secret ? 1 : 0.55 }}>
      <motion.span
        key={visible ? "v" : "m"}
        initial={wave && !reduce ? { opacity: 0, y: visible ? 7 : -7, filter: "blur(2px)" } : false}
        animate={{ opacity: visible ? 1 : 0.45, y: 0, filter: "blur(0px)" }}
        transition={{ ...SPRING.fade, opacity: { duration: 0.12 }, filter: { duration: 0.14 }, delay: wave && !reduce ? Math.min(i, 40) * 0.014 : 0 }}
        style={{ display: "inline-block" }}
      >
        {visible ? c : "•"}
      </motion.span>
    </span>
  );
}

/**
 * A secret kept out of sight. The prefix and last four characters stay readable so you can tell keys apart; the rest is dots.
 * Reveal decodes it left to right and a bar counts down to when it masks itself again. Copy always takes the whole key.
 * Regenerating asks first, because the old key stops working.
 */
export function ApiKeyField({ value, label = "Secret key", onRegenerate, meta, autoHideSeconds = 10, className }: ApiKeyFieldProps) {
  const [key, setKey] = useState(value);
  const [show, setShow] = useState(false);
  const [run, setRun] = useState(0); // bumps on every reveal, restarting the countdown bar
  const [wave, setWave] = useState(false); // false until the first toggle, so the initial paint does not animate
  const [copied, setCopied] = useState(false);
  const [ask, setAsk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const hide = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const flash = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const id = useId();
  const reduce = useReducedMotion();
  useEffect(() => () => { clearTimeout(hide.current); clearTimeout(flash.current); }, []);

  const env = PREFIX.exec(key);
  const pre = env ? env[0].length : 0;
  const reveal = (v: boolean) => {
    clearTimeout(hide.current); setWave(true); setShow(v);
    if (v) { setRun((n) => n + 1); if (autoHideSeconds > 0) hide.current = setTimeout(() => setShow(false), autoHideSeconds * 1000); }
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(key); } catch { /* clipboard blocked: still show the state */ }
    setCopied(true); clearTimeout(flash.current); flash.current = setTimeout(() => setCopied(false), 1600);
  };
  const rotate = async () => {
    setBusy(true); setFailed(false);
    try { const next = await onRegenerate!(); setKey(next); setAsk(false); reveal(true); } catch { setFailed(true); }
    setBusy(false);
  };
  const icon: React.CSSProperties = { border: 0, width: 40, height: 40, borderRadius: corner(999), background: FILL3, color: "inherit", cursor: "pointer", display: "grid", placeItems: "center", padding: 0, flex: "none" };
  const text: React.CSSProperties = { border: 0, borderRadius: corner(999), padding: "9px 16px", font: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer", background: FILL3, color: "inherit" };
  const tone = env ? (env[2].toLowerCase() === "live" ? POSITIVE : WARNING) : ACCENT;

  return (
    <div className={className} style={{ width: "100%", maxWidth: 440, borderRadius: corner(26), background: FILL2, boxShadow: EDGE, padding: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "0 4px" }}>
        <span id={id} style={{ fontSize: 14, fontWeight: 600 }}>{label}</span>
        {env && <span style={{ fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: corner(999), color: tone, background: `color-mix(in srgb, ${tone} 14%, transparent)` }}>{env[2][0].toUpperCase() + env[2].slice(1).toLowerCase()}</span>}
      </div>

      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 8, marginTop: 10, borderRadius: corner(20), padding: "10px 10px 10px 16px", background: SURFACE, boxShadow: EDGE, overflow: "hidden" }}>
        <code
          role="textbox" aria-readonly="true" aria-labelledby={id} aria-label={show ? `${label}: ${key}` : `${label}, ends in ${key.slice(-4)}`} tabIndex={0}
          style={{ flex: 1, minWidth: 0, fontFamily: MONO, fontSize: 14, lineHeight: 1.6, wordBreak: "break-all", userSelect: show ? "all" : "none", outline: "none" }}
        >
          {key.split("").map((c, i) => <Ch key={i} c={c} i={i} secret={i >= pre && i < key.length - 4} shown={show} wave={wave} reduce={reduce} />)}
        </code>
        <motion.button type="button" aria-label={show ? "Hide key" : "Reveal key"} aria-pressed={show} onClick={() => reveal(!show)} whileTap={{ scale: 0.88 }} transition={SPRING.pop} style={icon}>
          <svg aria-hidden viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" style={{ overflow: "visible" }}>
            <Paths name="eye" />
            <motion.path d="M4 4 20 20" initial={false} animate={{ pathLength: show ? 0 : 1, opacity: show ? 0 : 1 }} transition={reduce ? { duration: 0 } : { pathLength: { type: "spring", stiffness: 300, damping: 28 }, opacity: { duration: 0.15 } }} />
          </svg>
        </motion.button>
        <motion.button type="button" aria-label={copied ? "Copied" : "Copy key"} onClick={copy} whileTap={{ scale: 0.88 }} transition={SPRING.pop} style={{ ...icon, color: copied ? POSITIVE : "inherit", transition: "color .2s" }}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={copied ? "ok" : "cp"} initial={reduce ? false : { opacity: 0, scale: 0.4, filter: "blur(2px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, scale: 0.4 }} transition={FADE_BLUR} style={{ display: "grid" }}><Icon name={copied ? "check" : "copy"} size={20} strokeWidth={copied ? 2.2 : 1.75} /></motion.span>
          </AnimatePresence>
        </motion.button>
        {show && autoHideSeconds > 0 && !reduce && (
          <motion.span key={run} aria-hidden initial={{ scaleX: 1 }} animate={{ scaleX: 0 }} transition={{ duration: autoHideSeconds, ease: "linear" }} style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 3, background: ACCENT, transformOrigin: "left", opacity: 0.8 }} />
        )}
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, margin: "10px 4px 0", minHeight: 22 }}>
        <span style={{ fontSize: 12.5, opacity: 0.6 }}>{meta}</span>
        <span role="status" style={{ fontSize: 12.5, fontWeight: 600, color: POSITIVE, opacity: copied ? 1 : 0, transition: "opacity .2s" }}>{copied ? "Copied" : ""}</span>
      </div>

      {onRegenerate && (
        <div style={{ marginTop: 6 }}>
          {/* The button never leaves: pressing it unfolds the confirmation below, and a second press folds it away. */}
          <motion.button type="button" aria-expanded={ask} aria-controls={`${id}-ask`} onClick={() => { if (busy) return; setAsk(!ask); setFailed(false); }} whileTap={{ scale: 0.96 }} transition={SPRING.pop} style={{ ...text, display: "inline-flex", alignItems: "center", gap: 6, opacity: busy ? 0.6 : 1 }}>
            <motion.span animate={{ rotate: ask ? 90 : 0 }} transition={SPRING.settle} style={{ display: "grid" }}><Icon name="refresh" size={15} strokeWidth={2} /></motion.span>
            Regenerate key
          </motion.button>
          <AnimatePresence initial={false}>
            {ask && (
              <motion.div key="ask" id={`${id}-ask`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={reduce ? { duration: 0 } : SPRING.soft} role="alertdialog" aria-label="Regenerate key" style={{ overflow: "hidden" }}>
                <div style={{ marginTop: 10, borderRadius: corner(20), padding: 16, background: SURFACE, boxShadow: EDGE, fontSize: 14 }}>
                  <p style={{ margin: 0, lineHeight: 1.45 }}><b>Rotate this key?</b> The current one stops working at once, and anything using it fails until you update it.</p>
                  {failed && <p role="alert" style={{ margin: "8px 0 0", color: NEGATIVE }}>Could not rotate the key. Try again.</p>}
                  <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                    <button type="button" onClick={() => { setAsk(false); setFailed(false); }} disabled={busy} style={text}>Keep key</button>
                    <button type="button" onClick={rotate} disabled={busy} aria-busy={busy} style={{ ...text, background: NEGATIVE, color: "#fff", opacity: busy ? 0.7 : 1 }}>{busy ? "Rotating" : failed ? "Retry" : "Regenerate"}</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
