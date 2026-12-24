import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion, useTransform } from "motion/react";
import { corner, EDGE, FILL3, NEGATIVE, SPRING, SURFACE } from "./tokens";
import { Portal, useAnchored, useDismiss } from "./overlay";
import { Icon } from "./icon";
import type { IconName } from "./icons";
import { useStretch } from "./stretch";

export interface DropdownItem {
  id: string;
  label: string;
  icon?: IconName;
  /** Hint on the right, e.g. "⌘E". */
  shortcut?: string;
  danger?: boolean;
  /** A thin gap before this item. */
  separator?: boolean;
  disabled?: boolean;
}

export interface DropdownProps {
  trigger: ReactNode;
  items: DropdownItem[];
  onSelect?: (id: string) => void;
  align?: "start" | "center" | "end";
  triggerClassName?: string;
  triggerStyle?: CSSProperties;
  className?: string;
}

/** A menu with one highlight that stretches between rows. Arrow keys, Home and End move it, Enter picks, Escape closes and hands focus back to the button. */
export function Dropdown({ trigger, items, onSelect, align = "start", triggerClassName, triggerStyle, className }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [hot, setHot] = useState(0);
  const reduce = useReducedMotion();
  const anchor = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLElement | null)[]>([]);
  const pos = useAnchored(open, anchor, panel, "bottom", align, 6);
  const hl = useStretch();
  const hlH = useTransform([hl.a, hl.b], ([a, b]: number[]) => b - a);
  const close = (back = false) => { setOpen(false); if (back) anchor.current?.focus(); };
  useDismiss(open, () => close(true), anchor, panel);

  const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0);
  useEffect(() => { if (open) { setHot(enabled[0] ?? 0); hl.reset(); } }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (open && pos) panel.current?.focus({ preventScroll: true }); }, [open, !!pos]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const r = rows.current[hot]; if (open && r && pos) hl.to(r.offsetTop, r.offsetTop + r.offsetHeight); }, [hot, open, pos]); // eslint-disable-line react-hooks/exhaustive-deps

  const move = (d: number) => { const k = enabled.indexOf(hot); setHot(enabled[(k + d + enabled.length) % enabled.length]); };
  const pick = (i: number) => { const it = items[i]; if (!it || it.disabled) return; onSelect?.(it.id); close(true); };

  return (
    <>
      <motion.button
        ref={anchor} type="button" aria-haspopup="menu" aria-expanded={open} className={triggerClassName} style={triggerStyle}
        onClick={() => setOpen(!open)} onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); } }}
        whileTap={{ scale: 0.96 }} transition={SPRING.pop}
      >{trigger}</motion.button>
      <AnimatePresence>
        {open && (
          <Portal anchor={anchor}>
            <div ref={panel} role="menu" tabIndex={-1} className={className}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
                else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
                else if (e.key === "Home") { e.preventDefault(); setHot(enabled[0]); }
                else if (e.key === "End") { e.preventDefault(); setHot(enabled[enabled.length - 1]); }
                else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(hot); }
                else if (e.key === "Tab") close();
              }}
              style={{ position: "absolute", left: pos?.x ?? 0, top: pos?.y ?? 0, minWidth: 196, visibility: pos ? "visible" : "hidden", pointerEvents: "auto", outline: "none" }}
            >
              <motion.div
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: pos?.side === "top" ? 6 : -6 }} animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95, transition: { duration: 0.1 } }}
                transition={reduce ? { duration: 0 } : { default: SPRING.settle, opacity: { duration: 0.15 } }}
                style={{ position: "relative", transformOrigin: `${pos?.ox ?? 20}px ${pos?.side === "top" ? "100%" : "0%"}`, background: SURFACE, boxShadow: EDGE, borderRadius: corner(18), padding: 6 }}
              >
                <motion.span aria-hidden style={{ position: "absolute", left: 6, right: 6, top: 0, borderRadius: corner(12), background: FILL3, pointerEvents: "none", y: hl.a, height: hlH, opacity: pos ? 1 : 0 }} />
                {items.map((it, i) => (
                  <div key={it.id}>
                    {it.separator && <div aria-hidden style={{ height: 1, margin: "5px 10px", background: FILL3 }} />}
                    <button
                      ref={(el) => { rows.current[i] = el; }} role="menuitem" type="button" tabIndex={-1} disabled={it.disabled}
                      onPointerMove={() => { if (!it.disabled && hot !== i) setHot(i); }} onClick={() => pick(i)}
                      style={{ position: "relative", display: "flex", alignItems: "center", gap: 10, width: "100%", border: 0, background: "transparent", color: it.danger ? NEGATIVE : "inherit", font: "inherit", fontSize: 14, padding: "9px 12px", borderRadius: corner(12), cursor: it.disabled ? "default" : "pointer", opacity: it.disabled ? 0.4 : 1, textAlign: "left" }}
                    >
                      {it.icon && <Icon name={it.icon} size={17} />}
                      <span style={{ flex: 1 }}>{it.label}</span>
                      {it.shortcut && <span style={{ fontSize: 12, opacity: 0.5, fontVariantNumeric: "tabular-nums" }}>{it.shortcut}</span>}
                    </button>
                  </div>
                ))}
              </motion.div>
            </div>
          </Portal>
        )}
      </AnimatePresence>
    </>
  );
}
