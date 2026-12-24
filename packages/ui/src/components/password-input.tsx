import { forwardRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, FADE_BLUR, FILL2, FILL3, NEGATIVE, POSITIVE, SPRING, WARNING } from "./tokens";
import { FloatingInput, type FloatingInputProps } from "./floating-input";
import { Icon, Paths } from "./icon";

export interface PasswordInputProps extends Omit<FloatingInputProps, "type" | "trailing" | "label"> {
  /** Floating label. */
  label?: string;
  /** Show the strength meter and the next-step hint under the field. */
  showStrength?: boolean;
}

type Strength = { score: number; hint: string };

/** Four checks (length, longer, mixed case, number plus symbol), and a hint naming the first one still missing. */
const rate = (v: string): Strength => {
  const n = v.length, mixed = /[a-z]/.test(v) && /[A-Z]/.test(v), sym = /\d/.test(v) && /[^\w\s]/.test(v);
  const score = Math.min(4, +(n >= 8) + +(n >= 12) + +mixed + +sym);
  const hint = n === 0 ? "Use at least 8 characters"
    : n < 8 ? `${8 - n} more character${8 - n === 1 ? "" : "s"}`
    : !mixed ? "Mix upper and lower case"
    : !sym ? "Add a number and a symbol"
    : n < 12 ? `${12 - n} more for extra strength`
    : "Strong. Nothing left to add";
  return { score, hint };
};
const WORDS = ["", "Weak", "Okay", "Good", "Strong"];
const TONE = [FILL3, NEGATIVE, WARNING, ACCENT, POSITIVE];

/** A rolling swap of a short string: the new text rises in as the old one lifts away. */
function Roll({ k, children, reduce }: { k: string; children: React.ReactNode; reduce: boolean | null }) {
  return (
    <span style={{ position: "relative", display: "inline-grid" }}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={k} initial={reduce ? false : { y: 8, opacity: 0, filter: "blur(3px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} exit={reduce ? { opacity: 0 } : { y: -8, opacity: 0, filter: "blur(3px)" }} transition={FADE_BLUR} style={{ display: "block", whiteSpace: "nowrap" }}>{children}</motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * FloatingInput with an eye that opens and shuts (a slash draws across it), a single strength rail that fills and changes colour,
 * a hint that always names the next thing to fix, and a Caps Lock warning that appears the moment it is on.
 */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput(
  { showStrength = true, onChange, onKeyDown, onKeyUp, onBlur, value, defaultValue, label = "Password", ...rest },
  ref,
) {
  const [show, setShow] = useState(false);
  const [hov, setHov] = useState(false);
  const [caps, setCaps] = useState(false);
  const [text, setText] = useState(String(value ?? defaultValue ?? ""));
  const reduce = useReducedMotion();
  const v = String(value ?? text);
  const { score, hint } = rate(v);
  const fillTo = v.length === 0 ? 0 : Math.max(0.1, score / 4);
  const sync = (e: React.KeyboardEvent<HTMLInputElement>) => setCaps(e.getModifierState?.("CapsLock") ?? false);

  return (
    <div style={{ display: "grid", gap: 10 }}>
      <FloatingInput
        {...rest}
        ref={ref}
        label={label}
        value={value}
        defaultValue={defaultValue}
        type={show ? "text" : "password"}
        onChange={(e) => { setText(e.target.value); onChange?.(e); }}
        onKeyDown={(e) => { sync(e); onKeyDown?.(e); }}
        onKeyUp={(e) => { sync(e); onKeyUp?.(e); }}
        onBlur={(e) => { setCaps(false); onBlur?.(e); }}
        trailing={
          <motion.button
            type="button"
            aria-label={show ? "Hide password" : "Show password"}
            aria-pressed={show}
            onClick={() => setShow((x) => !x)}
            onPointerEnter={() => setHov(true)}
            onPointerLeave={() => setHov(false)}
            whileTap={{ scale: 0.88 }}
            transition={SPRING.pop}
            style={{ border: 0, width: 36, height: 36, borderRadius: corner(999), background: hov ? FILL3 : "transparent", color: "inherit", cursor: "pointer", display: "grid", placeItems: "center", padding: 0, transition: "background .15s" }}
          >
            <svg aria-hidden viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" style={{ overflow: "visible" }}>
              <motion.g initial={false} animate={{ scaleY: show ? 1 : 0.55 }} transition={reduce ? { duration: 0 } : SPRING.pop} style={{ transformOrigin: "12px 12px", opacity: show ? 1 : 0.7 }}>
                <Paths name="eye" />
              </motion.g>
              <motion.path d="M4 4 20 20" initial={false} animate={{ pathLength: show ? 0 : 1, opacity: show ? 0 : 1 }} transition={reduce ? { duration: 0 } : { pathLength: { type: "spring", stiffness: 300, damping: 28 }, opacity: { duration: 0.15 } }} />
            </svg>
          </motion.button>
        }
      />
      {showStrength && (
        <div style={{ display: "grid", gap: 8, padding: "0 4px" }}>
          <div role="progressbar" aria-label="Password strength" aria-valuemin={0} aria-valuemax={4} aria-valuenow={score} aria-valuetext={score ? WORDS[score] : "Empty"} style={{ position: "relative", height: 4, borderRadius: 999, background: FILL2, overflow: "hidden" }}>
            <motion.span initial={false} animate={{ scaleX: fillTo }} transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "absolute", inset: 0, borderRadius: corner(999), background: TONE[v.length ? Math.max(1, score) : 0], transformOrigin: "left", transition: "background .35s" }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12 }}>
            <span style={{ flex: 1, minWidth: 0, opacity: 0.7 }} aria-live="polite"><Roll k={hint} reduce={reduce}>{hint}</Roll></span>
            <AnimatePresence initial={false}>
              {caps && (
                <motion.span key="caps" role="status" initial={reduce ? false : { opacity: 0, scale: 0.8, x: 6 }} animate={{ opacity: 1, scale: 1, x: 0 }} exit={{ opacity: 0, scale: 0.8 }} transition={SPRING.pop} style={{ display: "inline-flex", alignItems: "center", gap: 4, height: 22, padding: "0 8px 0 6px", borderRadius: corner(999), background: FILL3, fontWeight: 500 }}>
                  <Icon name="arrowUp" size={12} strokeWidth={2.4} />Caps Lock
                </motion.span>
              )}
            </AnimatePresence>
            <span aria-hidden style={{ minWidth: 44, textAlign: "right", fontWeight: 600, opacity: score ? 1 : 0, transition: "opacity .2s" }}><Roll k={WORDS[score] || "none"} reduce={reduce}>{WORDS[score] || " "}</Roll></span>
          </div>
        </div>
      )}
    </div>
  );
});
