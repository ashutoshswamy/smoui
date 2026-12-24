import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL2, INVERSE, NEGATIVE, ON_ACCENT, ON_INVERSE, SPRING } from "./tokens";
import { FloatingInput } from "./floating-input";
import { StatefulButton } from "./stateful-button";
import { Paths } from "./icon";

export interface MagicLinkFormProps {
  /** Send the link. Resolve to succeed. Reject with an Error and its message is shown under the field. */
  onSend: (email: string) => void | Promise<unknown>;
  title?: string;
  description?: string;
  /** Seconds before Resend unlocks. */
  resendSeconds?: number;
  className?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Passwordless sign-in. Enter an email, press send, and the form hands over to a "check your inbox" card with a drawn tick, a resend countdown and a way back to fix a typo. */
export function MagicLinkForm({ onSend, title = "Sign in with email", description = "We will send you a link. No password needed.", resendSeconds = 30, className }: MagicLinkFormProps) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [wait, setWait] = useState(0);
  const shake = useAnimationControls();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const bad = () => { if (!reduce) shake.start({ x: [0, -9, 8, -5, 3, 0], transition: { duration: 0.4 } }); };
  const send = async () => {
    if (!EMAIL.test(email)) { setError(email ? "That does not look like an email address." : "Enter your email."); bad(); ref.current?.focus(); throw new Error("invalid"); }
    setError("");
    try { await onSend(email.trim()); } catch (e) { setError(e instanceof Error && e.message ? e.message : "We could not send that link."); bad(); throw e; }
    setWait(resendSeconds);
    setTimeout(() => setSent(true), 500); // let the button show its tick first
  };
  const resend = async () => {
    setWait(resendSeconds);
    try { await onSend(email.trim()); } catch { setWait(0); }
  };
  const ghost = { border: 0, background: "none", color: "inherit", font: "inherit", fontSize: 14, cursor: "pointer", padding: 4 } as const;

  return (
    <motion.div animate={shake} className={className} style={{ width: "100%", maxWidth: 380, padding: 28, borderRadius: corner(28), background: FILL2, boxShadow: EDGE, overflow: "hidden" }}>
      <AnimatePresence mode="wait" initial={false}>
        {!sent ? (
          <motion.div key="form" exit={reduce ? undefined : { opacity: 0, y: -8, filter: "blur(4px)" }} transition={FADE_BLUR}>
            <h2 style={{ margin: 0, fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em" }}>{title}</h2>
            <p style={{ margin: "6px 0 0", fontSize: 14, opacity: 0.65 }}>{description}</p>
            <form noValidate onSubmit={(e) => e.preventDefault()} style={{ display: "grid", gap: 14, marginTop: 22 }}>
              <FloatingInput ref={ref} label="Email" type="email" name="email" autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} error={error || undefined} />
              <StatefulButton type="submit" onClick={send} loadingLabel="Sending" successLabel="Link sent" errorLabel="Try again" resetMs={900} style={{ width: "100%", height: 48, border: 0, background: INVERSE, color: ON_INVERSE, font: "inherit", fontSize: 15, fontWeight: 600 }}>
                Send magic link
              </StatefulButton>
            </form>
          </motion.div>
        ) : (
          <motion.div key="sent" initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={FADE_BLUR} style={{ display: "grid", justifyItems: "center", gap: 6, textAlign: "center" }}>
            <span style={{ display: "grid", placeItems: "center", width: 56, height: 56, borderRadius: 999, background: ACCENT, color: ON_ACCENT, marginBottom: 10 }}>
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <motion.g initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ ...SPRING.calm, delay: 0.15 }}><Paths name="check" /></motion.g>
              </svg>
            </span>
            <h2 style={{ margin: 0, fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em" }}>Check your inbox</h2>
            <p style={{ margin: 0, fontSize: 14, opacity: 0.65, overflowWrap: "anywhere" }}>We sent a sign-in link to <strong style={{ fontWeight: 600 }}>{email}</strong>.</p>
            <div style={{ display: "flex", gap: 14, marginTop: 14, alignItems: "center" }}>
              <button type="button" disabled={wait > 0} onClick={resend} aria-live="polite" style={{ ...ghost, fontWeight: 600, opacity: wait > 0 ? 0.5 : 1, cursor: wait > 0 ? "default" : "pointer", fontVariantNumeric: "tabular-nums" }}>
                {wait > 0 ? `Resend in ${wait}s` : "Resend link"}
              </button>
              <button type="button" onClick={() => { setSent(false); setWait(0); }} style={{ ...ghost, opacity: 0.7, color: error ? NEGATIVE : "inherit" }}>Use a different email</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
