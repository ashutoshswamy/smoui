import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Toggle } from "./toggle";
import { Icon } from "./icon";
import type { IconName } from "./icons";
import { Swap } from "./swap";
import { corner, EDGE, FILL1, FILL2, FILL3, SPRING, tone } from "./tokens";

export interface SwitchGroupItem { value: string; label: string; description?: string; icon?: IconName }

export interface SwitchGroupProps {
  items: SwitchGroupItem[];
  label: string;
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  className?: string;
}

/** Related switches as one panel. A row tints while it is on, the header keeps count ("2 of 4 on") and flips every switch at once. The group is one value, controlled or not. */
export function SwitchGroup({ items, label, value, defaultValue = [], onChange, className }: SwitchGroupProps) {
  const [inner, setInner] = useState(defaultValue);
  const reduce = useReducedMotion();
  const selected = value ?? inner;
  const set = (next: string[]) => { if (value === undefined) setInner(next); onChange?.(next); };
  const change = (v: string, on: boolean) => set(on ? [...selected.filter((x) => x !== v), v] : selected.filter((x) => x !== v));
  const all = items.length > 0 && items.every((i) => selected.includes(i.value));
  const count = items.filter((i) => selected.includes(i.value)).length;
  return (
    <div className={className} role="group" aria-label={label} style={{ display: "grid", gap: 6, width: "100%", maxWidth: 420, padding: 6, borderRadius: corner(26), background: FILL1, boxShadow: EDGE }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "8px 8px 4px 12px" }}>
        <span style={{ display: "grid" }}>
          <span style={{ fontSize: 14, fontWeight: 600 }}>{label}</span>
          <span aria-live="polite" style={{ fontSize: 12, opacity: 0.6 }}><Swap k={count}>{count} of {items.length} on</Swap></span>
        </span>
        <motion.button type="button" onClick={() => set(all ? [] : items.map((i) => i.value))} whileTap={{ scale: 0.95 }} transition={SPRING.pop} style={{ border: 0, height: 32, padding: "0 14px", borderRadius: corner(999), background: FILL3, color: "inherit", font: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
          <Swap k={all ? "off" : "on"}>{all ? "Turn all off" : "Turn all on"}</Swap>
        </motion.button>
      </div>
      {items.map((item) => {
        const on = selected.includes(item.value);
        return (
          <motion.div key={item.value} initial={false} animate={{ backgroundColor: on ? tone(10) : FILL2 }} transition={reduce ? { duration: 0 } : { duration: 0.25 }} style={{ display: "flex", alignItems: "center", gap: 14, minHeight: 66, padding: "10px 14px", borderRadius: corner(20) }}>
            {item.icon && <span aria-hidden style={{ display: "grid", placeItems: "center", width: 36, height: 36, borderRadius: corner(12), background: FILL3, flex: "none", opacity: on ? 1 : 0.7, transition: "opacity .2s" }}><Icon name={item.icon} size={19} /></span>}
            <span style={{ display: "grid", gap: 2, flex: 1, minWidth: 0 }}>
              <span style={{ fontSize: 14, fontWeight: 600 }}>{item.label}</span>
              {item.description && <span style={{ fontSize: 12.5, opacity: 0.65, lineHeight: 1.35 }}>{item.description}</span>}
            </span>
            <Toggle label={item.label} checked={on} onChange={(v) => change(item.value, v)} />
          </motion.div>
        );
      })}
    </div>
  );
}
