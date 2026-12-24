import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Dropdown } from "./dropdown";
import { Icon } from "./icon";
import { corner, EDGE, FADE_BLUR, FILL2 } from "./tokens";

export interface Model {
  id: string;
  name: string;
  /** Short note on the right of the row, e.g. "Fast". */
  tag?: string;
}

export interface ModelPickerProps {
  models: Model[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  className?: string;
}

/** The model switch that sits by a prompt box. The name on the button rolls to the new one, and the menu is keyboard-first. */
export function ModelPicker({ models, value, defaultValue, onChange, className }: ModelPickerProps) {
  const [own, setOwn] = useState(defaultValue ?? models[0]?.id);
  const reduce = useReducedMotion();
  const id = value ?? own;
  const cur = models.find((m) => m.id === id) ?? models[0];
  return (
    <Dropdown
      align="start"
      triggerClassName={className}
      triggerStyle={{ border: 0, background: FILL2, boxShadow: EDGE, color: "inherit", font: "inherit", fontWeight: 500, fontSize: 14, cursor: "pointer", height: 38, padding: "0 12px 0 14px", borderRadius: corner(999), display: "inline-flex", alignItems: "center", gap: 8 }}
      items={models.map((m) => ({ id: m.id, label: m.name, icon: "cpuChip" as const, shortcut: m.tag }))}
      onSelect={(next) => { setOwn(next); onChange?.(next); }}
      trigger={
        <>
          <Icon name="sparkles" size={16} strokeWidth={2} />
          <span style={{ position: "relative", display: "inline-grid" }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={cur?.id} initial={reduce ? false : { opacity: 0, y: 8, filter: "blur(3px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(3px)" }} transition={FADE_BLUR} style={{ whiteSpace: "nowrap" }}>{cur?.name}</motion.span>
            </AnimatePresence>
          </span>
          <span style={{ opacity: 0.55, display: "inline-flex" }}><Icon name="chevronUpDown" size={16} strokeWidth={2} /></span>
        </>
      }
    />
  );
}
