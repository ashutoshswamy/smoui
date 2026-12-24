import type { ReactNode } from "react";
import { FILL3 } from "./tokens";

export interface SeparatorProps {
  orientation?: "horizontal" | "vertical";
  /** Short text in the middle of a horizontal rule, such as "or". */
  children?: ReactNode;
  className?: string;
}

/** A thin fill between two groups, with optional text in the middle. A vertical one stretches to the height of its row. */
export function Separator({ orientation = "horizontal", children, className }: SeparatorProps) {
  if (orientation === "vertical") return <div role="separator" aria-orientation="vertical" className={className} style={{ width: 1, alignSelf: "stretch", flexShrink: 0, background: FILL3 }} />;
  const line = <span aria-hidden style={{ flex: 1, height: 1, background: FILL3 }} />;
  return (
    <div role="separator" className={className} style={{ display: "flex", alignItems: "center", gap: 12, width: "100%" }}>
      {line}
      {children && <><span style={{ fontSize: 13, opacity: 0.7 }}>{children}</span>{line}</>}
    </div>
  );
}
