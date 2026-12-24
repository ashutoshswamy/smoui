import type { KeyboardEvent } from "react";
import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL1, FILL3, NEGATIVE, SURFACE } from "./tokens";
import { Portal, useAnchored, useDismiss } from "./overlay";
import { Icon } from "./icon";
import type { DropdownItem } from "./dropdown";

export interface MenubarMenu {
  label: string;
  /** The same items Dropdown takes. Ids must be unique across the whole bar. */
  items: DropdownItem[];
}

export interface MenubarProps {
  menus: MenubarMenu[];
  onSelect?: (id: string) => void;
  /** Accessible name. */
  label: string;
  className?: string;
}

/** The menu row of a desktop app: File, Edit, View. Once one menu is open, moving across the bar opens the next. Arrows, Home, End, Enter and Escape work throughout. */
export function Menubar({ menus, onSelect, label, className }: MenubarProps) {
  const [open, setOpen] = useState<number | null>(null);
  const [stop, setStop] = useState(0); // the one title Tab lands on
  const [hot, setHot] = useState(-1);
  const [focus, setFocus] = useState(-1);
  const reduce = useReducedMotion();
  const id = useId();
  const bar = useRef<HTMLDivElement>(null);
  const titles = useRef<(HTMLButtonElement | null)[]>([]);
  const anchor = useRef<HTMLButtonElement | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const pos = useAnchored(open !== null, anchor, panel, "bottom", "start", 6);
  useDismiss(open !== null, () => setOpen(null), bar, panel);
  const items = open === null ? [] : menus[open].items;
  const live = items.flatMap((it, i) => (it.disabled ? [] : [i]));

  // useAnchored follows resizes, and swapping one menu for another is a resize of the panel or nothing at all: nudge it
  useEffect(() => { if (open !== null) window.dispatchEvent(new Event("resize")); }, [open]);

  const show = (i: number, first = false) => {
    anchor.current = titles.current[i];
    anchor.current?.focus({ preventScroll: true });
    setStop(i);
    setHot(first ? menus[i].items.findIndex((it) => !it.disabled) : -1);
    setOpen(i);
  };
  const pick = (i: number) => {
    const it = items[i];
    if (!it || it.disabled) return;
    setOpen(null);
    onSelect?.(it.id);
  };
  // focus stays on the title the whole time; the row being pointed at is announced through aria-activedescendant
  const key = (e: KeyboardEvent) => {
    const n = menus.length, k = live.indexOf(hot);
    const across = e.key === "ArrowRight" ? (stop + 1) % n : e.key === "ArrowLeft" ? (stop - 1 + n) % n : -1;
    if (across >= 0) {
      e.preventDefault();
      if (open !== null) return show(across, true);
      setStop(across);
      titles.current[across]?.focus();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (open === null) return show(stop, true);
      if (live.length) setHot(live[k < 0 ? (e.key === "ArrowDown" ? 0 : live.length - 1) : (k + (e.key === "ArrowDown" ? 1 : -1) + live.length) % live.length]);
    } else if (open !== null && live.length && (e.key === "Home" || e.key === "End")) {
      e.preventDefault();
      setHot(live[e.key === "Home" ? 0 : live.length - 1]);
    } else if (open !== null && hot >= 0 && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      pick(hot);
    } else if (e.key === "Tab") setOpen(null);
  };

  return (
    <>
      <div ref={bar} role="menubar" aria-label={label} className={className} onKeyDown={key} style={{ display: "inline-flex", gap: 2, padding: 4, borderRadius: corner(14), background: FILL1, boxShadow: EDGE }}>
        {menus.map((m, i) => (
          <button
            key={m.label} ref={(el) => { titles.current[i] = el; }} type="button" role="menuitem" aria-haspopup="menu" aria-expanded={open === i} tabIndex={stop === i ? 0 : -1}
            aria-activedescendant={open === i && hot >= 0 ? `${id}-${items[hot].id}` : undefined}
            onClick={() => (open === i ? setOpen(null) : show(i))}
            onPointerEnter={() => { if (open !== null && open !== i) show(i); }}
            onFocus={(e) => { setStop(i); if (e.target.matches(":focus-visible")) setFocus(i); }}
            onBlur={() => setFocus(-1)}
            style={{ height: 32, padding: "0 12px", border: 0, outline: "none", borderRadius: corner(10), background: open === i || focus === i ? FILL3 : "transparent", color: "inherit", font: "inherit", fontSize: 14, fontWeight: 500, cursor: "pointer" }}
          >
            {m.label}
          </button>
        ))}
      </div>
      {open !== null && (
        <Portal anchor={bar}>
          <motion.div
            ref={panel} role="menu" aria-label={menus[open].label}
            initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.12 }}
            onPointerDown={(e) => e.preventDefault()}
            style={{ position: "absolute", left: pos?.x ?? 0, top: pos?.y ?? 0, visibility: pos ? "visible" : "hidden", minWidth: 200, padding: 5, borderRadius: corner(16), background: SURFACE, boxShadow: EDGE, pointerEvents: "auto" }}
          >
            {items.map((it, i) => (
              <div key={it.id}>
                {it.separator && <div aria-hidden style={{ height: 1, margin: "5px 10px", background: FILL3 }} />}
                <div
                  id={`${id}-${it.id}`} role="menuitem" aria-disabled={it.disabled || undefined}
                  onPointerMove={() => { if (!it.disabled && hot !== i) setHot(i); }} onClick={() => pick(i)}
                  style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 36, padding: "0 10px", borderRadius: corner(11), background: hot === i ? FILL3 : "transparent", color: it.danger ? NEGATIVE : "inherit", fontSize: 14, cursor: it.disabled ? "default" : "pointer", opacity: it.disabled ? 0.4 : 1 }}
                >
                  {it.icon && <Icon name={it.icon} size={17} />}
                  <span style={{ flex: 1 }}>{it.label}</span>
                  {it.shortcut && <span style={{ fontSize: 12, opacity: 0.6, fontVariantNumeric: "tabular-nums" }}>{it.shortcut}</span>}
                </div>
              </div>
            ))}
          </motion.div>
        </Portal>
      )}
    </>
  );
}
