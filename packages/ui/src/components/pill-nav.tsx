import { useState } from "react";
import { motion } from "motion/react";
import { corner, EDGE, FILL1, FILL3 } from "./tokens";
import { useStretchTrack } from "./stretch";

export interface PillNavItem {
  id: string;
  label: string;
}

export interface PillNavProps {
  items: PillNavItem[];
  defaultValue?: string;
  onChange?: (id: string) => void;
  className?: string;
}

/** Pill whose highlight stretches toward the item you pick: the leading edge jumps ahead, the trailing edge catches up. */
export function PillNav({ items, defaultValue, onChange, className }: PillNavProps) {
  const [active, setActive] = useState(defaultValue ?? items[0]?.id);
  const idx = Math.max(0, items.findIndex((i) => i.id === active));
  const track = useStretchTrack(idx);

  return (
    <nav
      ref={track.container}
      className={className}
      style={{ position: "relative", display: "inline-flex", gap: 2, padding: 4, borderRadius: corner(999), background: FILL1, boxShadow: EDGE }}
    >
      <motion.span aria-hidden style={{ ...track.style, top: 4, bottom: 4, borderRadius: corner(999), background: FILL3 }} />
      {items.map((item, i) => {
        const on = item.id === active;
        return (
          <button
            key={item.id}
            ref={track.item(i)}
            type="button"
            aria-current={on ? "page" : undefined}
            onClick={() => {
              setActive(item.id);
              onChange?.(item.id);
            }}
            style={{
              position: "relative",
              padding: "8px 16px",
              borderRadius: corner(999),
              border: 0,
              background: "transparent",
              color: "inherit",
              font: "inherit",
              fontSize: 14,
              cursor: "pointer",
              opacity: on ? 1 : 0.6,
              transition: "opacity .2s",
            }}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
