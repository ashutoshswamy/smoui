import type { HTMLAttributes, TableHTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from "react";
import { useState } from "react";
import { FILL1, FILL2 } from "./tokens";

/** Table parts for your own markup: a filled header, rows that light up on hover, and sideways scrolling when it is too wide. For sorting and selection, use DataTable. */
export function Table({ style, ...rest }: TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <table {...rest} style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0 2px", fontSize: 14, lineHeight: 1.4, ...style }} />
    </div>
  );
}

export function TableCaption({ style, ...rest }: HTMLAttributes<HTMLTableCaptionElement>) {
  return <caption {...rest} style={{ captionSide: "bottom", paddingTop: 10, fontSize: 13, opacity: 0.7, ...style }} />;
}

export function TableHeader(props: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead {...props} />;
}

export function TableBody(props: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody {...props} />;
}

export interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  selected?: boolean;
}

export function TableRow({ selected, style, onPointerEnter, onPointerLeave, ...rest }: TableRowProps) {
  const [hot, setHot] = useState(false);
  return (
    <tr
      {...rest}
      aria-selected={selected}
      onPointerEnter={(e) => { setHot(true); onPointerEnter?.(e); }}
      onPointerLeave={(e) => { setHot(false); onPointerLeave?.(e); }}
      style={{ background: selected ? FILL2 : hot ? FILL1 : "transparent", transition: "background .12s", ...style }}
    />
  );
}

export function TableHead({ style, scope = "col", ...rest }: ThHTMLAttributes<HTMLTableCellElement>) {
  return <th {...rest} scope={scope} style={{ padding: "9px 12px", background: FILL1, fontSize: 13, fontWeight: 600, textAlign: "left", whiteSpace: "nowrap", ...style }} />;
}

export function TableCell({ style, ...rest }: TdHTMLAttributes<HTMLTableCellElement>) {
  return <td {...rest} style={{ padding: "10px 12px", fontVariantNumeric: "tabular-nums", ...style }} />;
}
