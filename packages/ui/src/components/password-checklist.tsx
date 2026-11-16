import { motion, useReducedMotion } from "motion/react";
import { ACCENT, FILL3, ON_ACCENT, SPRING } from "./tokens";
import { Paths } from "./icon";

export interface PasswordChecklistProps {
  /** The password being typed. */
  value: string;
  /** Fewest characters. */
  minLength?: number;
  className?: string;
}

/** Requirements that tick themselves off as the password meets them. Each circle fills and draws its check; the heading counts how many are left. Pair it with any password field. */
export function PasswordChecklist({ value, minLength = 8, className }: PasswordChecklistProps) {
  const reduce = useReducedMotion();
  const rules = [
    { id: "len", label: `At least ${minLength} characters`, ok: value.length >= minLength },
    { id: "case", label: "An upper and a lower case letter", ok: /[a-z]/.test(value) && /[A-Z]/.test(value) },
    { id: "num", label: "A number", ok: /\d/.test(value) },
    { id: "sym", label: "A symbol, like ! or &", ok: /[^\w\s]/.test(value) },
  ];
  const met = rules.filter((r) => r.ok).length;
  return (
    <div className={className} style={{ display: "grid", gap: 10 }}>
      <p aria-live="polite" style={{ margin: 0, fontSize: 13, fontWeight: 600, opacity: 0.7 }}>
        {met === rules.length ? "All set" : `${rules.length - met} to go`}
      </p>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 }}>
        {rules.map((r) => (
          <li key={r.id} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, opacity: r.ok ? 1 : 0.6, transition: "opacity .2s" }}>
            <motion.span
              aria-hidden
              initial={false}
              animate={{ scale: r.ok && !reduce ? [1, 1.18, 1] : 1 }}
              transition={{ duration: 0.3 }}
              style={{ display: "grid", placeItems: "center", width: 20, height: 20, borderRadius: 999, background: r.ok ? ACCENT : FILL3, transition: "background-color .2s", flexShrink: 0 }}
            >
              {/* the tick colour is set here, not on the circle: the circle's own fill is a mix of currentColor */}
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke={ON_ACCENT} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                <motion.g initial={false} animate={{ pathLength: r.ok ? 1 : 0, opacity: r.ok ? 1 : 0 }} transition={reduce ? { duration: 0 } : { pathLength: SPRING.calm, opacity: { duration: 0.08 } }}>
                  <Paths name="check" />
                </motion.g>
              </svg>
            </motion.span>
            <span>
              {r.label}
              <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>{r.ok ? ", met" : ", not met"}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
