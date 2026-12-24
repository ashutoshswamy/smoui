import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { Spinner } from "./spinner";
import { ACCENT, corner, EDGE, FILL1, FILL2, FILL3, INVERSE, ON_ACCENT, ON_INVERSE, RING, SPRING } from "./tokens";

export interface ConsentScope {
  id: string;
  label: string;
  description?: string;
  /** Always granted. Shown ticked and locked. */
  required?: boolean;
}

export interface ConsentCardProps {
  /** The app asking for access. */
  appName: string;
  /** Logo or monogram for the app. */
  appMark?: ReactNode;
  /** The account being connected, shown under the title. */
  account?: string;
  scopes: ConsentScope[];
  /** Gets the ids of every scope left ticked. Resolve to finish. */
  onAllow: (granted: string[]) => void | Promise<unknown>;
  onDeny: () => void;
  className?: string;
}

/** OAuth-style consent. Each permission is a row you can untick unless it is required, the allow button counts what you are granting, and it shows a spinner while your handler runs. */
export function ConsentCard({ appName, appMark, account, scopes, onAllow, onDeny, className }: ConsentCardProps) {
  const reduce = useReducedMotion();
  const [on, setOn] = useState<Set<string>>(() => new Set(scopes.map((s) => s.id)));
  const [busy, setBusy] = useState(false);
  const [key, setKey] = useState<string | null>(null);
  const flip = (s: ConsentScope) => {
    if (s.required) return;
    setOn((p) => { const n = new Set(p); n.has(s.id) ? n.delete(s.id) : n.add(s.id); return n; });
  };
  const allow = async () => { setBusy(true); try { await onAllow(scopes.filter((s) => on.has(s.id)).map((s) => s.id)); } finally { setBusy(false); } };
  const kb = (k: string) => ({
    onFocus: (e: React.FocusEvent<HTMLElement>) => { if (e.currentTarget.matches(":focus-visible")) setKey(k); },
    onBlur: () => setKey(null),
  });
  const btn = { flex: 1, display: "inline-flex", alignItems: "center", justifyContent: "center", height: 48, border: 0, borderRadius: corner(16), font: "inherit", fontSize: 15, fontWeight: 600, cursor: "pointer" } as const;

  return (
    <div className={className} style={{ display: "grid", gap: 18, width: "100%", maxWidth: 400, padding: 22, borderRadius: corner(28), background: FILL1, boxShadow: EDGE }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span aria-hidden style={{ display: "grid", placeItems: "center", width: 52, height: 52, borderRadius: corner(16), background: INVERSE, color: ON_INVERSE, fontSize: 22, fontWeight: 700, overflow: "hidden" }}>{appMark ?? appName.slice(0, 1)}</span>
        <span style={{ display: "grid", gap: 2 }}>
          <strong style={{ fontSize: 18, letterSpacing: "-0.01em" }}>{appName} wants access</strong>
          {account && <span style={{ fontSize: 14, opacity: 0.65 }}>to {account}</span>}
        </span>
      </div>
      <ul role="group" aria-label="Permissions" style={{ display: "grid", gap: 2, margin: 0, padding: 6, listStyle: "none", borderRadius: corner(20), background: FILL2, boxShadow: EDGE }}>
        {scopes.map((s) => {
          const checked = on.has(s.id);
          return (
            <li key={s.id}>
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                aria-disabled={s.required || undefined}
                onClick={() => flip(s)}
                {...kb(s.id)}
                style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", minHeight: 56, padding: "8px 12px", border: 0, borderRadius: corner(14), background: "none", color: "inherit", font: "inherit", textAlign: "left", cursor: s.required ? "default" : "pointer", boxShadow: RING(key === s.id) }}
              >
                <span aria-hidden style={{ display: "grid", placeItems: "center", width: 24, height: 24, flexShrink: 0, borderRadius: corner(8), background: checked ? ACCENT : FILL3, color: ON_ACCENT, opacity: s.required ? 0.6 : 1, transition: "background .2s" }}>
                  <motion.span initial={false} animate={{ scale: checked ? 1 : 0, opacity: checked ? 1 : 0 }} transition={reduce ? { duration: 0 } : SPRING.pop} style={{ display: "grid" }}><Icon name="check" size={16} strokeWidth={3} /></motion.span>
                </span>
                <span style={{ display: "grid", gap: 1, minWidth: 0 }}>
                  <span style={{ fontSize: 15, fontWeight: 600 }}>{s.label}{s.required ? " (required)" : ""}</span>
                  {s.description && <span style={{ fontSize: 13, opacity: 0.6 }}>{s.description}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div style={{ display: "flex", gap: 10 }}>
        <motion.button type="button" onClick={onDeny} disabled={busy} whileTap={{ scale: 0.97 }} transition={SPRING.pop} {...kb("deny")} style={{ ...btn, background: FILL3, color: "inherit", boxShadow: RING(key === "deny") }}>Deny</motion.button>
        <motion.button type="button" onClick={allow} disabled={busy} whileTap={busy ? undefined : { scale: 0.97 }} transition={SPRING.pop} {...kb("allow")} style={{ ...btn, background: INVERSE, color: ON_INVERSE, boxShadow: RING(key === "allow") }}>
          {busy ? <Spinner size={18} label="Granting access" /> : `Allow ${on.size} ${on.size === 1 ? "permission" : "permissions"}`}
        </motion.button>
      </div>
    </div>
  );
}
