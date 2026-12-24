import { useState } from "react";
import { motion } from "motion/react";
import { corner, EDGE, FILL2, FILL3 } from "./tokens";
import { Avatar } from "./avatar";
import { Paths } from "./icon";
import { useStretchTrack } from "./stretch";

export interface Account {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}
export interface AccountSwitcherProps {
  accounts: Account[];
  /** Controlled selection. Leave out to let it manage itself. */
  value?: string;
  defaultValue?: string;
  onSwitch?: (id: string) => void;
  /** Adds an "Add another account" row at the bottom. */
  onAdd?: () => void;
  className?: string;
}

/** Pick which signed-in account to use. One highlight stretches to the chosen row, arrow keys move the choice, and the radio semantics are real. */
export function AccountSwitcher({ accounts, value, defaultValue, onSwitch, onAdd, className }: AccountSwitcherProps) {
  const [inner, setInner] = useState(defaultValue ?? accounts[0]?.id);
  const cur = value ?? inner;
  const idx = Math.max(0, accounts.findIndex((a) => a.id === cur));
  const track = useStretchTrack(idx, "y");
  const pick = (id: string) => { setInner(id); onSwitch?.(id); };

  const key = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = accounts[(idx + d + accounts.length) % accounts.length];
    pick(next.id);
    (e.currentTarget.querySelector(`[data-id="${next.id}"]`) as HTMLElement | null)?.focus();
  };

  return (
    <div className={className} style={{ width: "100%", maxWidth: 360, borderRadius: corner(28), background: FILL2, boxShadow: EDGE, padding: 8 }}>
      <div ref={track.container as never} role="radiogroup" aria-label="Account" onKeyDown={key} style={{ position: "relative", display: "grid" }}>
        <motion.span aria-hidden style={{ ...track.style, borderRadius: corner(20), background: FILL3, pointerEvents: "none" }} />
        {accounts.map((a, i) => (
          <button key={a.id} ref={track.item(i) as never} data-id={a.id} type="button" role="radio" aria-checked={a.id === cur} tabIndex={a.id === cur ? 0 : -1} onClick={() => pick(a.id)} style={{ position: "relative", display: "flex", alignItems: "center", gap: 12, width: "100%", border: 0, background: "none", color: "inherit", font: "inherit", textAlign: "left", padding: 12, borderRadius: corner(20), cursor: "pointer" }}>
            <Avatar name={a.name} src={a.avatar} size={40} />
            <span style={{ minWidth: 0, flex: 1 }}>
              <span style={{ display: "block", fontSize: 15, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.name}</span>
              <span style={{ display: "block", fontSize: 13, opacity: 0.6, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.email}</span>
            </span>
            <motion.svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden initial={false} animate={{ opacity: a.id === cur ? 1 : 0, scale: a.id === cur ? 1 : 0.5 }}>
              <Paths name="check" />
            </motion.svg>
          </button>
        ))}
      </div>
      {onAdd && (
        <button type="button" onClick={onAdd} style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", border: 0, background: "none", color: "inherit", font: "inherit", fontSize: 14, textAlign: "left", padding: "12px 12px", borderRadius: corner(20), cursor: "pointer", opacity: 0.75 }}>
          <span style={{ display: "grid", placeItems: "center", width: 40, height: 40, borderRadius: 999, background: FILL3 }}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><Paths name="plus" /></svg>
          </span>
          Add another account
        </button>
      )}
    </div>
  );
}
