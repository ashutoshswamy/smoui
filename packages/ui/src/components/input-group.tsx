import type { CSSProperties, ReactElement } from "react";
import { Children, cloneElement, isValidElement } from "react";
import { joined } from "./button-group";

type Part = ReactElement<{ style?: CSSProperties }>;

export interface InputGroupProps {
  /** Input, NativeSelect, Button or anything else that accepts a style prop. Fields share the free width, buttons keep theirs. */
  children: Part | Part[];
  /** Accessible name for the group. */
  label: string;
  className?: string;
}

/** Joins fields and buttons into one control: an address and its Send button, an amount and its currency. */
export function InputGroup({ children, label, className }: InputGroupProps) {
  const items = Children.toArray(children).filter(isValidElement) as Part[];
  return (
    <div role="group" aria-label={label} className={className} style={{ display: "flex", gap: 2, width: "100%" }}>
      {items.map((el, i) => cloneElement(el, { style: { minWidth: 0, borderRadius: joined(i, items.length - 1), ...el.props.style } }))}
    </div>
  );
}
