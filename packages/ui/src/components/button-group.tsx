import type { CSSProperties, ReactElement } from "react";
import { Children, cloneElement, isValidElement } from "react";
import { corner } from "./tokens";

export interface ButtonGroupProps {
  /** Button elements. Anything that accepts a style prop works. */
  children: ReactElement<{ style?: CSSProperties }> | ReactElement<{ style?: CSSProperties }>[];
  /** Accessible name for the group. */
  label: string;
  orientation?: "horizontal" | "vertical";
  className?: string;
}

/** Outer corners of a joined row or column stay round, inner ones tighten. Internal. */
export function joined(i: number, last: number, row = true) {
  const start = corner(i === 0 ? 12 : 4), end = corner(i === last ? 12 : 4);
  return row ? `${start} ${end} ${end} ${start}` : `${start} ${start} ${end} ${end}`;
}

/** Joins related buttons into one shape: outer corners stay round, inner corners tighten, and a hairline gap separates them. */
export function ButtonGroup({ children, label, orientation = "horizontal", className }: ButtonGroupProps) {
  const items = Children.toArray(children).filter(isValidElement) as ReactElement<{ style?: CSSProperties }>[];
  const row = orientation === "horizontal";
  const last = items.length - 1;
  return (
    <div role="group" aria-label={label} className={className} style={{ display: "inline-flex", flexDirection: row ? "row" : "column", gap: 2 }}>
      {items.map((el, i) => cloneElement(el, { style: { borderRadius: joined(i, last, row), ...el.props.style } }))}
    </div>
  );
}
