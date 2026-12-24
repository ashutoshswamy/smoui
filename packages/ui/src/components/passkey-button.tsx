import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL2, FILL3, NEGATIVE, ON_ACCENT, SPRING } from "./tokens";
import { Paths } from "./icon";

export interface PasskeyButtonProps {
  /** Run the device prompt. Resolve to succeed, reject if it is cancelled or not recognised. */
  onAuthenticate: () => void | Promise<unknown>;
  children?: string;
  className?: string;
}

type Phase = "idle" | "scan" | "ok" | "bad";

/** "Continue with passkey" button. While the device prompt is open, rings ripple out of the badge; a recognised passkey turns it into a drawn tick, a refusal into a cross. The label follows each state. */
export function PasskeyButton({ onAuthenticate, children = "Continue with passkey", className }: PasskeyButtonProps) {
  const [phase, setPhase] = useState<Phase>("idle");
  const reduce = useReducedMotion();
  const t = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);

  const go = async () => {
    if (phase !== "idle") return;
    setPhase("scan");
    let next: Phase = "ok";
    try { await onAuthenticate(); } catch { next = "bad"; }
    setPhase(next);
    t.current = setTimeout(() => setPhase("idle"), next === "ok" ? 2200 : 1800);
  };
  const label = { idle: children, scan: "Waiting for your device", ok: "Verified", bad: "Not recognised" }[phase];
  const badge = phase === "ok" || phase === "scan" ? ACCENT : phase === "bad" ? NEGATIVE : FILL3;
  const onBadge = phase !== "idle"; // coloured badge: icon turns to the on-accent colour

  return (
    <motion.button
      type="button"
      className={className}
      onClick={go}
      aria-busy={phase === "scan"}
      aria-disabled={phase !== "idle" || undefined}
      whileTap={phase === "idle" ? { scale: 0.97 } : undefined}
      transition={SPRING.pop}
      style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 14, minWidth: 264, border: 0, borderRadius: corner(999), background: FILL2, boxShadow: EDGE, color: "inherit", font: "inherit", fontSize: 15, fontWeight: 600, padding: "8px 24px 8px 8px", cursor: phase === "idle" ? "pointer" : "default" }}
    >
      <span style={{ position: "relative", display: "grid", placeItems: "center", width: 40, height: 40, flexShrink: 0 }}>
        {phase === "scan" && !reduce && [0, 1].map((i) => (
          <motion.span key={i} aria-hidden initial={{ scale: 1, opacity: 0.35 }} animate={{ scale: 2, opacity: 0 }} transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.7, ease: "easeOut" }} style={{ position: "absolute", inset: 0, borderRadius: corner(999), background: ACCENT }} />
        ))}
        <span style={{ position: "relative", display: "grid", placeItems: "center", width: 40, height: 40, borderRadius: 999, background: badge, color: onBadge ? ON_ACCENT : "inherit", transition: "background-color .25s" }}>
          {/* ponytail: icons stacked in place and cross-faded; popLayout offset the tick */}
          {(["key", "ok", "bad"] as const).map((k) => {
            const on = (phase === "ok" ? "ok" : phase === "bad" ? "bad" : "key") === k;
            return (
              <motion.svg key={k} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth={k === "key" ? 1.6 : 2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden initial={false} animate={{ scale: on ? 1 : 0.5, opacity: on ? 1 : 0 }} transition={reduce ? { duration: 0 } : SPRING.pop} style={{ position: "absolute", inset: 8 }}>
                <Paths name={k === "key" ? "fingerPrint" : k === "ok" ? "check" : "xMark"} />
              </motion.svg>
            );
          })}
        </span>
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={phase} initial={reduce ? false : { y: 10, opacity: 0, filter: "blur(4px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} exit={reduce ? undefined : { y: -10, opacity: 0, filter: "blur(4px)" }} transition={FADE_BLUR} aria-live="polite" style={{ display: "block", whiteSpace: "nowrap" }}>
          {label}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
