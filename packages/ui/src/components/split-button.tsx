import type { ReactNode } from "react";
import { motion } from "motion/react";
import { ACCENT, corner, ON_ACCENT, SPRING } from "./tokens";
import { Dropdown } from "./dropdown";
import type { DropdownItem } from "./dropdown";
import { Icon } from "./icon";

export interface SplitButtonProps {
  children: ReactNode;
  /** The main action. */
  onClick?: () => void;
  /** The other actions, behind the chevron. */
  items: DropdownItem[];
  onSelect?: (id: string) => void;
  className?: string;
}

const half = { border: 0, background: ACCENT, color: ON_ACCENT, font: "inherit", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center", height: 44 } as const;

/** A main action and a menu of its alternatives, as two halves of one pill. Each half presses on its own; the gap between them is the only divider. */
export function SplitButton({ children, onClick, items, onSelect, className }: SplitButtonProps) {
  return (
    <div role="group" className={className} style={{ display: "inline-flex", gap: 2 }}>
      <motion.button type="button" onClick={onClick} whileTap={{ scale: 0.97 }} transition={SPRING.pop} style={{ ...half, padding: "0 20px 0 24px", borderRadius: `${corner(999)} ${corner(8)} ${corner(8)} ${corner(999)}`, fontWeight: 500, whiteSpace: "nowrap" }}>
        {children}
      </motion.button>
      <Dropdown
        align="end"
        items={items}
        onSelect={onSelect}
        triggerStyle={{ ...half, width: 44, borderRadius: `${corner(8)} ${corner(999)} ${corner(999)} ${corner(8)}` }}
        trigger={<Icon name="chevronDown" size={18} strokeWidth={2} aria-label="More actions" role="img" aria-hidden={false} />}
      />
    </div>
  );
}
