import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL2, NEGATIVE, ON_ACCENT, SPRING } from "./tokens";
import { OtpInput } from "./otp-input";
import { Paths } from "./icon";

export interface VerifyCodeProps {
  /** Check the code. Return false or throw to reject; anything else accepts. */
  onVerify: (code: string) => boolean | void | Promise<boolean | void>;
  /** Called when the person asks for a new code. */
  onResend?: () => void | Promise<unknown>;
  length?: number;
  /** Where the code went, for the caption: "a***@mail.com". */
  sentTo?: string;
  /** Seconds before Resend unlocks. */
  resendSeconds?: number;
  className?: string;
}

type Phase = "enter" | "checking" | "ok" | "bad";
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** One-time code check. The cells lock while the code is checked, a wrong code shakes and clears for another go, and a right one turns into a drawn tick. Resend is on a visible countdown. */
export function VerifyCode({ onVerify, onResend, length = 6, sentTo, resendSeconds = 30, className }: VerifyCodeProps) {
  const [phase, setPhase] = useState<Phase>("enter");
  const [round, setRound] = useState(0); // remounting the field is how it is cleared
  const [wait, setWait] = useState(resendSeconds);
  const shake = useAnimationControls();
  const reduce = useReducedMotion();
  const cap = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);
  useEffect(() => () => clearTimeout(cap.current), []);

  const check = async (code: string) => {
    setPhase("checking");
    let ok = true;
    try { ok = (await onVerify(code)) !== false; } catch { ok = false; }
    if (ok) { setPhase("ok"); return; }
    setPhase("bad");
    if (!reduce) shake.start({ x: [0, -9, 8, -5, 3, 0], transition: { duration: 0.4 } });
    cap.current = setTimeout(() => { setRound((r) => r + 1); setPhase("enter"); }, 650);
  };
  const resend = async () => {
    if (wait > 0) return;
    setWait(resendSeconds);
    setRound((r) => r + 1);
    setPhase("enter");
    await onResend?.();
  };

  const note = phase === "checking" ? "Checking" : phase === "ok" ? "Verified" : phase === "bad" ? "That code is not right. Try again." : sentTo ? `Enter the ${length}-digit code sent to ${sentTo}` : `Enter the ${length}-digit code`;
  return (
    <div className={className} style={{ display: "grid", justifyItems: "center", gap: 16, width: "fit-content" }}>
      <motion.div animate={shake} style={{ position: "relative", minHeight: 52, pointerEvents: phase === "enter" ? "auto" : "none", opacity: phase === "checking" ? 0.55 : 1, transition: "opacity .2s" }}>
        <AnimatePresence mode="popLayout" initial={false}>
          {phase === "ok" ? (
            <motion.div key="ok" initial={reduce ? false : { scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={SPRING.pop} style={{ display: "grid", placeItems: "center", height: 52 }}>
              <span style={{ display: "grid", placeItems: "center", width: 52, height: 52, borderRadius: 999, background: ACCENT, color: ON_ACCENT }}>
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <motion.g initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={SPRING.calm}><Paths name="check" /></motion.g>
                </svg>
              </span>
            </motion.div>
          ) : (
            <motion.div key={`f${round}`} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
              <OtpInput length={length} onComplete={check} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      <p role="status" aria-live="polite" style={{ margin: 0, fontSize: 13, textAlign: "center", opacity: phase === "bad" ? 1 : 0.65, color: phase === "bad" ? NEGATIVE : undefined }}>{note}</p>
      {phase !== "ok" && (
        <motion.button type="button" onClick={resend} disabled={wait > 0} whileTap={wait > 0 ? undefined : { scale: 0.95 }} transition={SPRING.pop} style={{ border: 0, borderRadius: corner(999), background: FILL2, boxShadow: EDGE, color: "inherit", font: "inherit", fontSize: 13, fontWeight: 600, padding: "8px 16px", cursor: wait > 0 ? "default" : "pointer", opacity: wait > 0 ? 0.55 : 1, fontVariantNumeric: "tabular-nums", transition: "opacity .2s" }}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={wait > 0 ? "w" : "r"} initial={reduce ? false : { y: 8, opacity: 0, filter: "blur(3px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} exit={reduce ? undefined : { y: -8, opacity: 0, filter: "blur(3px)" }} transition={FADE_BLUR} style={{ display: "block" }}>
              {wait > 0 ? `Resend in ${mmss(wait)}` : "Resend code"}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      )}
    </div>
  );
}
