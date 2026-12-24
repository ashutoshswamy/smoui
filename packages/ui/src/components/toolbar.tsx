import type { HTMLAttributes, KeyboardEvent } from "react";
import { useLayoutEffect, useRef } from "react";
import { corner, EDGE, FILL1 } from "./tokens";

export interface ToolbarProps extends HTMLAttributes<HTMLDivElement> {
  /** Accessible name. */
  label: string;
}

const STOPS = "button:not([disabled]),a[href],select:not([disabled])";

/** A strip of buttons that counts as one Tab stop. Left, Right, Home and End move between the controls. */
export function Toolbar({ label, style, onKeyDown, onFocus, children, ...rest }: ToolbarProps) {
  const box = useRef<HTMLDivElement>(null);
  const stops = () => [...(box.current?.querySelectorAll<HTMLElement>(STOPS) ?? [])];
  // no dependency list: the children can change on any render, and one of them must always be reachable with Tab
  useLayoutEffect(() => {
    const all = stops();
    const cur = all.find((el) => el.tabIndex === 0 && el.dataset.stop !== undefined) ?? all[0];
    all.forEach((el) => { el.tabIndex = el === cur ? 0 : -1; if (el === cur) el.dataset.stop = ""; else delete el.dataset.stop; });
  });
  const enter = (el: HTMLElement) => stops().forEach((s) => { s.tabIndex = s === el ? 0 : -1; if (s === el) s.dataset.stop = ""; else delete s.dataset.stop; });
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    const all = stops(), i = all.indexOf(document.activeElement as HTMLElement);
    if (e.defaultPrevented || i < 0) return;
    const to = e.key === "ArrowRight" ? (i + 1) % all.length : e.key === "ArrowLeft" ? (i - 1 + all.length) % all.length : e.key === "Home" ? 0 : e.key === "End" ? all.length - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    all[to].focus();
  };
  return (
    <div
      {...rest} ref={box} role="toolbar" aria-label={label} onKeyDown={key}
      onFocus={(e) => { onFocus?.(e); const el = (e.target as HTMLElement).closest<HTMLElement>(STOPS); if (el) enter(el); }}
      style={{ display: "inline-flex", flexWrap: "wrap", alignItems: "center", gap: 4, padding: 4, borderRadius: corner(16), background: FILL1, boxShadow: EDGE, ...style }}
    >
      {children}
    </div>
  );
}
