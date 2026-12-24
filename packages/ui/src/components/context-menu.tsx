import type { ReactNode } from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL3, NEGATIVE, SPRING, SURFACE } from "./tokens";
import { Portal, useDismiss } from "./overlay";

export interface ContextMenuItem {
  label: string;
  /** Shortcut text shown on the right. Display only. */
  hint?: string;
  onSelect?: () => void;
  danger?: boolean;
  disabled?: boolean;
  /** Draws a divider above this item. */
  separated?: boolean;
}

export interface ContextMenuProps {
  items: ContextMenuItem[];
  children: ReactNode;
  className?: string;
}

/** Right-click (or long-press, or the Menu key) anywhere on the area to open a menu at the pointer. It flips and clamps to stay on screen, opens out of the exact point you pressed, and moves with the arrow keys. */
export function ContextMenu({ items, children, className }: ContextMenuProps) {
  const [at, setAt] = useState<{ x: number; y: number } | null>(null);
  const [fit, setFit] = useState({ x: 0, y: 0, ox: 0, oy: 0 });
  const [active, setActive] = useState(-1);
  const area = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const press = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const reduce = useReducedMotion();
  const close = () => { setAt(null); setActive(-1); };
  useDismiss(!!at, close, menu);

  useLayoutEffect(() => {
    if (!at || !menu.current) return;
    const w = menu.current.offsetWidth, h = menu.current.offsetHeight;
    const x = Math.max(8, Math.min(innerWidth - w - 8, at.x - (at.x + w > innerWidth - 8 ? w : 0)));
    const y = Math.max(8, Math.min(innerHeight - h - 8, at.y - (at.y + h > innerHeight - 8 ? h : 0)));
    setFit({ x, y, ox: at.x - x, oy: at.y - y });
  }, [at]);
  useEffect(() => { if (at) menu.current?.focus({ preventScroll: true }); }, [at]);
  useEffect(() => () => clearTimeout(press.current), []);

  const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0);
  const step = (d: 1 | -1) => setActive((a) => enabled[(Math.max(0, enabled.indexOf(a)) + (a < 0 ? (d === 1 ? 0 : -1) : d) + enabled.length) % enabled.length]);
  const pick = (i: number) => { const it = items[i]; if (!it || it.disabled) return; close(); it.onSelect?.(); area.current?.focus(); };

  return (
    <div
      ref={area}
      tabIndex={0}
      className={className}
      onContextMenu={(e) => { e.preventDefault(); setAt({ x: e.clientX, y: e.clientY }); }}
      onKeyDown={(e) => {
        if (e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) {
          e.preventDefault();
          const r = area.current!.getBoundingClientRect();
          setAt({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
        }
      }}
      onPointerDown={(e) => { if (e.pointerType === "touch") { const { clientX: x, clientY: y } = e; press.current = setTimeout(() => setAt({ x, y }), 520); } }}
      onPointerUp={() => clearTimeout(press.current)}
      onPointerMove={() => clearTimeout(press.current)}
      onPointerCancel={() => clearTimeout(press.current)}
      style={{ outline: "none", WebkitTouchCallout: "none" }}
    >
      {children}
      <Portal anchor={area} z={1100}>
        <AnimatePresence>
          {at && (
            <motion.div
              key="menu"
              ref={menu}
              role="menu"
              tabIndex={-1}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") { e.preventDefault(); step(1); }
                else if (e.key === "ArrowUp") { e.preventDefault(); step(-1); }
                else if (e.key === "Home") { e.preventDefault(); setActive(enabled[0]); }
                else if (e.key === "End") { e.preventDefault(); setActive(enabled[enabled.length - 1]); }
                else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(active); }
                else if (e.key === "Tab") { e.preventDefault(); close(); area.current?.focus(); }
                else if (e.key === "Escape") { close(); area.current?.focus(); }
              }}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: reduce ? 1 : 0.96, transition: { duration: 0.12 } }}
              transition={SPRING.pop}
              style={{ position: "absolute", left: fit.x, top: fit.y, transformOrigin: `${fit.ox}px ${fit.oy}px`, minWidth: 200, maxWidth: "calc(100vw - 16px)", padding: 6, borderRadius: corner(16), background: SURFACE, boxShadow: EDGE, pointerEvents: "auto", outline: "none", fontSize: 14 }}
            >
              {items.map((it, i) => (
                <div key={it.label}>
                  {it.separated && i > 0 && <div aria-hidden style={{ height: 1, margin: "6px 8px", background: FILL3 }} />}
                  <button
                    type="button"
                    role="menuitem"
                    tabIndex={-1}
                    aria-disabled={it.disabled || undefined}
                    onPointerEnter={() => !it.disabled && setActive(i)}
                    onClick={() => pick(i)}
                    style={{ display: "flex", width: "100%", alignItems: "center", justifyContent: "space-between", gap: 24, border: 0, borderRadius: corner(10), padding: "9px 12px", font: "inherit", textAlign: "left", cursor: it.disabled ? "default" : "pointer", color: it.danger ? NEGATIVE : "inherit", opacity: it.disabled ? 0.4 : 1, background: active === i ? FILL3 : "transparent", transition: "background-color .1s" }}
                  >
                    <span>{it.label}</span>
                    {it.hint && <span style={{ opacity: 0.55, fontSize: 12 }}>{it.hint}</span>}
                  </button>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </Portal>
    </div>
  );
}
