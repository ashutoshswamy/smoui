import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FADE_BLUR, FILL2, FILL3, NEGATIVE, SPRING } from "./tokens";
import { Avatar } from "./avatar";

export interface Session {
  id: string;
  /** "MacBook Pro", "iPhone 15". */
  device: string;
  /** Where and when: "Lisbon, active now". */
  detail?: string;
  /** The device you are on. It cannot be signed out from here. */
  current?: boolean;
}
export interface SessionListProps {
  sessions: Session[];
  /** Sign one device out. Resolve to remove its row; reject and the row stays with a retry. */
  onRevoke: (id: string) => void | Promise<unknown>;
  /** Adds "Sign out everywhere else". Resolve to remove every other row. */
  onRevokeOthers?: () => void | Promise<unknown>;
  className?: string;
}

const pill = { border: 0, borderRadius: corner(999), background: FILL3, color: "inherit", font: "inherit", fontSize: 13, fontWeight: 600, padding: "7px 14px", cursor: "pointer", whiteSpace: "nowrap" } as const;

/** Where you are signed in. Each device gets a Sign out that works on its own row: the row dims while it runs, then leaves and the rows below slide up. A failed sign-out keeps the row and offers a retry. */
export function SessionList({ sessions, onRevoke, onRevokeOthers, className }: SessionListProps) {
  const [rows, setRows] = useState(sessions);
  const [busy, setBusy] = useState<string[]>([]);
  const [failed, setFailed] = useState<string[]>([]);
  const reduce = useReducedMotion();
  const others = rows.filter((r) => !r.current);

  const run = async (ids: string[], call: () => void | Promise<unknown>) => {
    setBusy((b) => [...b, ...ids]);
    setFailed((f) => f.filter((x) => !ids.includes(x)));
    try {
      await call();
      setRows((r) => r.filter((x) => !ids.includes(x.id)));
    } catch {
      setFailed((f) => [...f, ...ids]);
    }
    setBusy((b) => b.filter((x) => !ids.includes(x)));
  };

  return (
    <div className={className} style={{ width: "100%", maxWidth: 440, borderRadius: corner(28), background: FILL2, boxShadow: EDGE, padding: 12 }}>
      <ul role="list" style={{ listStyle: "none", margin: 0, padding: 0, display: "grid" }}>
        <AnimatePresence mode="popLayout" initial={false}>
          {rows.map((s) => {
            const working = busy.includes(s.id), bad = failed.includes(s.id);
            return (
              <motion.li key={s.id} layout={!reduce} initial={false} exit={reduce ? undefined : { opacity: 0, scale: 0.96, filter: "blur(4px)" }} transition={{ layout: SPRING.soft, ...FADE_BLUR }} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 12px", opacity: working ? 0.5 : 1 }}>
                <Avatar name={s.device} size={40} />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <p style={{ margin: 0, fontSize: 15, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.device}</p>
                  <p style={{ margin: 0, fontSize: 13, opacity: 0.6, color: bad ? NEGATIVE : undefined, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} aria-live="polite">{bad ? "Could not sign out. Try again." : s.detail}</p>
                </div>
                {s.current
                  ? <span style={{ fontSize: 13, fontWeight: 600, opacity: 0.6, whiteSpace: "nowrap" }}>This device</span>
                  : <button type="button" disabled={working} aria-label={`Sign out ${s.device}`} onClick={() => run([s.id], () => onRevoke(s.id))} style={{ ...pill, cursor: working ? "default" : "pointer" }}>{working ? "Signing out" : bad ? "Retry" : "Sign out"}</button>}
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
      {onRevokeOthers && others.length > 0 && (
        <motion.button layout={!reduce} type="button" onClick={() => run(others.map((o) => o.id), onRevokeOthers)} disabled={others.some((o) => busy.includes(o.id))} style={{ ...pill, width: "100%", marginTop: 6, padding: "12px 14px", fontSize: 14, background: "transparent", color: `color-mix(in srgb, ${NEGATIVE} 70%, CanvasText)`, boxShadow: "none" }} whileTap={{ scale: 0.98 }} transition={SPRING.pop}>
          Sign out of all other devices
        </motion.button>
      )}
    </div>
  );
}
