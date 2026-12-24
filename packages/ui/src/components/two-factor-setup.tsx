import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CopyButton } from "./copy-button";
import { Icon } from "./icon";
import { OtpInput } from "./otp-input";
import { Spinner } from "./spinner";
import { corner, EDGE, FADE_BLUR, FILL1, FILL2, FILL3, MONO, POSITIVE, SPRING } from "./tokens";

export interface TwoFactorSetupProps {
  /** The QR code for the authenticator app. Render it with your own QR library. */
  qr: ReactNode;
  /** The same secret as text, for people who cannot scan. */
  secret: string;
  /** Check the six digits. Resolve when they are right. Reject with an Error and its message is shown. */
  onVerify: (code: string) => void | Promise<unknown>;
  length?: number;
  className?: string;
}

const groups = (s: string) => s.replace(/\s+/g, "").replace(/(.{4})/g, "$1 ").trim();

/** Two steps in one card. Scan the code or copy the key, then type the six digits from the app. Wrong digits shake the cells with the reason, the right ones finish with a tick. */
export function TwoFactorSetup({ qr, secret, onVerify, length = 6, className }: TwoFactorSetupProps) {
  const reduce = useReducedMotion();
  const [state, setState] = useState<"idle" | "checking" | "done">("idle");
  const [error, setError] = useState("");
  const [shown, setShown] = useState(false);

  const verify = async (code: string) => {
    setError(""); setState("checking");
    try { await onVerify(code); setState("done"); }
    catch (e) { setState("idle"); setError(e instanceof Error && e.message ? e.message : "That code did not work. Try the next one."); }
  };

  return (
    <div className={className} style={{ display: "grid", gap: 20, width: "100%", maxWidth: 400, padding: 22, borderRadius: corner(28), background: FILL1, boxShadow: EDGE }}>
      <AnimatePresence mode="wait" initial={false}>
        {state === "done" ? (
          <motion.div key="ok" role="status" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={FADE_BLUR.default} style={{ display: "grid", justifyItems: "center", gap: 10, padding: "20px 0", textAlign: "center" }}>
            <motion.span initial={reduce ? false : { scale: 0.5 }} animate={{ scale: 1 }} transition={SPRING.pop} style={{ display: "grid", placeItems: "center", width: 56, height: 56, borderRadius: 999, background: FILL3, color: POSITIVE }}><Icon name="shieldCheck" size={28} strokeWidth={2} /></motion.span>
            <strong style={{ fontSize: 18 }}>Two-factor is on</strong>
            <span style={{ fontSize: 14, opacity: 0.65, maxWidth: 280 }}>From now on you will enter a code from your app when you sign in.</span>
          </motion.div>
        ) : (
          <motion.div key="setup" exit={reduce ? undefined : { opacity: 0 }} transition={FADE_BLUR.opacity} style={{ display: "grid", gap: 20 }}>
            <div style={{ display: "grid", gap: 10 }}>
              <strong style={{ fontSize: 15 }}>1. Scan with your authenticator app</strong>
              <div style={{ display: "grid", placeItems: "center", padding: 16, borderRadius: corner(20), background: FILL2, boxShadow: EDGE }}>
                <div style={{ display: "grid", placeItems: "center", padding: 10, borderRadius: corner(14), background: "#fff", color: "#000" }}>{qr}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, fontSize: 13 }}>
                <button type="button" aria-expanded={shown} onClick={() => setShown((s) => !s)} style={{ border: 0, background: "none", color: "inherit", font: "inherit", fontWeight: 600, cursor: "pointer", padding: "6px 0", textDecoration: "underline", textUnderlineOffset: 3 }}>{shown ? "Hide the key" : "Cannot scan? Use a key"}</button>
              </div>
              <AnimatePresence initial={false}>
                {shown && (
                  <motion.div initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduce ? undefined : { height: 0, opacity: 0 }} transition={{ height: SPRING.calm, opacity: { duration: 0.2 } }} style={{ overflow: "hidden" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 10px 10px 14px", borderRadius: corner(14), background: FILL2, boxShadow: EDGE }}>
                      <code style={{ flex: 1, fontFamily: MONO, fontSize: 14, letterSpacing: "0.02em", wordBreak: "break-all" }}>{groups(secret)}</code>
                      <CopyButton text={secret} style={{ height: 32, padding: "0 12px", border: 0, borderRadius: corner(10), background: FILL3, color: "inherit", font: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer" }} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div style={{ display: "grid", gap: 10 }}>
              <strong style={{ fontSize: 15 }}>2. Enter the {length}-digit code</strong>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <OtpInput length={length} label="Authentication code" error={error || false} disabled={state === "checking"} onComplete={verify} onChange={() => error && setError("")} />
                {state === "checking" && <Spinner size={20} label="Checking the code" />}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
