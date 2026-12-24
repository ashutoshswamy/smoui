import type { ReactNode } from "react";
import { corner, EDGE, FILL2 } from "./tokens";

export interface KbdProps {
  /** One key, or several pressed together: ["⌘", "K"]. */
  keys: ReactNode | ReactNode[];
  className?: string;
}

/** Keycaps for a shortcut. */
export function Kbd({ keys, className }: KbdProps) {
  return (
    <kbd className={className} style={{ display: "inline-flex", gap: 3, font: "inherit" }}>
      {(Array.isArray(keys) ? keys : [keys]).map((k, i) => (
        <kbd key={i} style={{ display: "inline-grid", placeItems: "center", minWidth: 22, height: 22, padding: "0 6px", boxSizing: "border-box", borderRadius: corner(6), background: FILL2, boxShadow: EDGE, font: "inherit", fontSize: 12, fontWeight: 600, lineHeight: 1 }}>{k}</kbd>
      ))}
    </kbd>
  );
}
