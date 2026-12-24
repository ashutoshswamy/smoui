import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { Spinner } from "./spinner";
import { corner, EDGE, FADE_BLUR, FILL1, FILL2, FILL3, INVERSE, NEGATIVE, ON_INVERSE, POSITIVE, RING, SPRING } from "./tokens";

export interface DeviceApprovalProps {
  /** "Chrome on Windows", "iPhone 15". */
  device: string;
  /** "Lisbon, Portugal". */
  location: string;
  /** "2 minutes ago". */
  when: string;
  ip?: string;
  /** Resolve to confirm. Reject with an Error and its message is shown. */
  onApprove: () => void | Promise<unknown>;
  onDeny: () => void | Promise<unknown>;
  className?: string;
}

type Phase = "ask" | "approve" | "deny" | "approved" | "denied";

/** The "was this you?" card for a sign-in from a new device. The two answers are equal-weight buttons, the one you press shows a spinner, and the card settles into a tick or a shield with what happens next. */
export function DeviceApproval({ device, location, when, ip, onApprove, onDeny, className }: DeviceApprovalProps) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("ask");
  const [error, setError] = useState("");
  const [key, setKey] = useState<string | null>(null);
  const busy = phase === "approve" || phase === "deny";
  const done = phase === "approved" || phase === "denied";

  const answer = async (yes: boolean) => {
    setError(""); setPhase(yes ? "approve" : "deny");
    try { await (yes ? onApprove() : onDeny()); setPhase(yes ? "approved" : "denied"); }
    catch (e) { setPhase("ask"); setError(e instanceof Error && e.message ? e.message : "That did not go through. Try again."); }
  };
  const kb = (k: string) => ({
    onFocus: (e: React.FocusEvent<HTMLElement>) => { if (e.currentTarget.matches(":focus-visible")) setKey(k); },
    onBlur: () => setKey(null),
  });
  const btn = { flex: 1, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, height: 48, border: 0, borderRadius: corner(16), font: "inherit", fontSize: 15, fontWeight: 600, cursor: busy ? "default" : "pointer" } as const;
  const rows: [string, string][] = [["Device", device], ["Location", location], ["Time", when], ...(ip ? ([["IP address", ip]] as [string, string][]) : [])];

  return (
    <div className={className} style={{ display: "grid", gap: 18, width: "100%", maxWidth: 380, padding: 22, borderRadius: corner(28), background: FILL1, boxShadow: EDGE }}>
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div key="done" role="status" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={FADE_BLUR.default} style={{ display: "grid", justifyItems: "center", gap: 10, padding: "14px 0 6px", textAlign: "center" }}>
            <motion.span initial={reduce ? false : { scale: 0.5 }} animate={{ scale: 1 }} transition={SPRING.pop} style={{ display: "grid", placeItems: "center", width: 56, height: 56, borderRadius: 999, background: FILL3, color: phase === "approved" ? POSITIVE : NEGATIVE }}>
              <Icon name={phase === "approved" ? "check" : "shieldCheck"} size={28} strokeWidth={2.2} />
            </motion.span>
            <strong style={{ fontSize: 17 }}>{phase === "approved" ? "Sign-in approved" : "We blocked that sign-in"}</strong>
            <span style={{ fontSize: 14, opacity: 0.65, maxWidth: 280 }}>{phase === "approved" ? `${device} can now use your account.` : "Change your password so nobody else can get in."}</span>
          </motion.div>
        ) : (
          <motion.div key="ask" exit={reduce ? undefined : { opacity: 0 }} transition={FADE_BLUR.opacity} style={{ display: "grid", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span aria-hidden style={{ display: "grid", placeItems: "center", width: 48, height: 48, borderRadius: corner(16), background: FILL2 }}><Icon name="computerDesktop" size={24} /></span>
              <span style={{ display: "grid", gap: 2 }}>
                <strong style={{ fontSize: 17 }}>New sign-in attempt</strong>
                <span style={{ fontSize: 14, opacity: 0.65 }}>Was this you?</span>
              </span>
            </div>
            <dl style={{ display: "grid", gap: 10, margin: 0, padding: 14, borderRadius: corner(18), background: FILL2, boxShadow: EDGE, fontSize: 14 }}>
              {rows.map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
                  <dt style={{ opacity: 0.6 }}>{k}</dt>
                  <dd style={{ margin: 0, fontWeight: 600, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{v}</dd>
                </div>
              ))}
            </dl>
            <div aria-live="polite" style={{ minHeight: error ? 20 : 0, fontSize: 13, color: NEGATIVE }}>{error}</div>
            <div style={{ display: "flex", gap: 10 }}>
              <motion.button type="button" disabled={busy} onClick={() => answer(false)} whileTap={busy ? undefined : { scale: 0.97 }} transition={SPRING.pop} {...kb("no")} style={{ ...btn, background: FILL3, color: "inherit", boxShadow: RING(key === "no") }}>
                {phase === "deny" ? <Spinner size={18} label="Blocking" /> : "No, block it"}
              </motion.button>
              <motion.button type="button" disabled={busy} onClick={() => answer(true)} whileTap={busy ? undefined : { scale: 0.97 }} transition={SPRING.pop} {...kb("yes")} style={{ ...btn, background: INVERSE, color: ON_INVERSE, boxShadow: RING(key === "yes") }}>
                {phase === "approve" ? <Spinner size={18} label="Approving" /> : "Yes, it was me"}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
