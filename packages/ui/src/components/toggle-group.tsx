import type { ReactNode } from "react";
import { useState } from "react";
import { ButtonGroup } from "./button-group";
import { ToggleButton } from "./toggle-button";

export interface ToggleGroupItem {
  value: string;
  /** What the button shows. */
  content: ReactNode;
  /** Accessible name. Needed when the content is an icon. */
  label?: string;
  disabled?: boolean;
}

export interface ToggleGroupProps {
  items: ToggleGroupItem[];
  /** Accessible name of the group. */
  label: string;
  /** One value at a time, or any number. Default multiple. */
  type?: "single" | "multiple";
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  className?: string;
}

/** A joined row of toggle buttons, such as bold, italic and underline. Any number can be on, or one at a time. */
export function ToggleGroup({ items, label, type = "multiple", value, defaultValue = [], onChange, className }: ToggleGroupProps) {
  const [inner, setInner] = useState(defaultValue);
  const cur = value ?? inner;
  const flip = (v: string, on: boolean) => {
    const next = type === "single" ? (on ? [v] : []) : on ? [...cur, v] : cur.filter((x) => x !== v);
    setInner(next);
    onChange?.(next);
  };
  return (
    <ButtonGroup label={label} className={className}>
      {items.map((it) => (
        <ToggleButton key={it.value} aria-label={it.label} disabled={it.disabled} pressed={cur.includes(it.value)} onChange={(on) => flip(it.value, on)}>{it.content}</ToggleButton>
      ))}
    </ButtonGroup>
  );
}
