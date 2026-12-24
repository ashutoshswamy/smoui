import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import type { IconName } from "./icons";
import { ACCENT, corner, EDGE, FILL1, FILL3, INVERSE, ON_ACCENT, ON_INVERSE, SPRING, SURFACE, tone } from "./tokens";
import { useStretchTrack } from "./stretch";

export interface SidebarItem {
  id: string;
  label: string;
  icon: IconName;
  /** Count shown on the right (and as a dot when collapsed). */
  badge?: number;
  /** Starts a new group under this heading. Collapsed, the heading becomes a divider. */
  section?: string;
}

export interface SidebarProps {
  items: SidebarItem[];
  /** Brand line at the top. */
  title?: ReactNode;
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  defaultCollapsed?: boolean;
  /** Pinned to the bottom, e.g. a profile row. A function gets the collapsed state, so you can show just an avatar. */
  footer?: ReactNode | ((collapsed: boolean) => ReactNode);
  height?: number | string;
  className?: string;
}

const EXPANDED = 256, COLLAPSED = 76;

/** A navigation rail that folds to icons. The active page is marked by one accent-tinted pill that stretches between items, with its icon lit in the accent. Items can be grouped under headings, the footer stays visible as an avatar when collapsed, and arrow keys move between items. Collapsed items name themselves in a tooltip that sits outside the rail, so it is never clipped. */
export function Sidebar({ items, title = "smoui", value, defaultValue, onChange, defaultCollapsed = false, footer, height = 420, className }: SidebarProps) {
  const [inner, setInner] = useState(defaultValue ?? items[0]?.id);
  const active = value ?? inner;
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [tip, setTip] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const idx = Math.max(0, items.findIndex((i) => i.id === active));
  const track = useStretchTrack(idx, "y");
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const pick = (id: string) => { setInner(id); onChange?.(id); };
  const W = collapsed ? COLLAPSED : EXPANDED;
  const tipEl = tip ? btns.current[items.findIndex((i) => i.id === tip)] : null;
  const rail = useRef<HTMLDivElement>(null);
  const tipTop = tipEl && rail.current ? tipEl.getBoundingClientRect().top - rail.current.getBoundingClientRect().top + 9 : 0;
  const foot = typeof footer === "function" ? footer(collapsed) : collapsed ? null : footer;

  const key = (e: React.KeyboardEvent, i: number) => {
    const to = e.key === "ArrowDown" ? i + 1 : e.key === "ArrowUp" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : null;
    if (to === null) return;
    e.preventDefault();
    btns.current[(to + items.length) % items.length]?.focus();
  };

  return (
    <div ref={rail} style={{ position: "relative", width: "fit-content", flexShrink: 0 }} className={className}>
      <motion.nav aria-label="Sidebar" animate={{ width: W }} initial={false} transition={reduce ? { duration: 0 } : SPRING.soft}
        style={{ height, borderRadius: corner(30), background: SURFACE, boxShadow: EDGE, padding: 12, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, height: 48, padding: "0 6px" }}>
          <span aria-hidden style={{ width: 36, height: 36, borderRadius: corner(13), background: ACCENT, color: ON_ACCENT, display: "grid", placeItems: "center", flexShrink: 0 }}><Icon name="sparkles" size={18} /></span>
          <AnimatePresence initial={false}>
            {!collapsed && <motion.span key="t" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, transition: { duration: 0.08 } }} transition={SPRING.fade} style={{ flex: 1, fontWeight: 700, fontSize: 16, letterSpacing: "-0.01em", whiteSpace: "nowrap" }}>{title}</motion.span>}
          </AnimatePresence>
        </div>

        <div ref={track.container} role="list" style={{ position: "relative", marginTop: 14, display: "grid", gap: 2, overflowY: "auto", overflowX: "hidden", minHeight: 0 }}>
          <motion.span aria-hidden style={{ ...track.style, borderRadius: corner(16), background: tone(14) }} />
          {items.map((it, i) => {
            const on = it.id === active;
            return (
              <div key={it.id} role="listitem">
                {it.section && (collapsed
                  ? i > 0 && <div aria-hidden style={{ height: 1, margin: "8px 14px", background: FILL3 }} />
                  : <p style={{ margin: i > 0 ? "14px 0 4px" : "0 0 4px", padding: "0 14px", fontSize: 12, fontWeight: 600, opacity: 0.5, whiteSpace: "nowrap" }}>{it.section}</p>)}
                <button
                  ref={(el) => { btns.current[i] = el; track.item(i)(el); }}
                  type="button" aria-current={on ? "page" : undefined} aria-label={collapsed ? it.label : undefined}
                  onClick={() => pick(it.id)} onKeyDown={(e) => key(e, i)}
                  onPointerEnter={() => collapsed && setTip(it.id)} onPointerLeave={() => setTip(null)} onFocus={() => collapsed && setTip(it.id)} onBlur={() => setTip(null)}
                  style={{ position: "relative", display: "flex", alignItems: "center", gap: 14, width: "100%", height: 48, padding: "0 14px", border: 0, borderRadius: corner(16), background: "transparent", color: on ? ACCENT : "inherit", font: "inherit", fontSize: 14.5, fontWeight: on ? 650 : 500, cursor: "pointer", textAlign: "left", transition: "color .2s" }}
                >
                  <Icon name={it.icon} size={21} style={{ flexShrink: 0, opacity: on ? 1 : 0.6 }} />
                  <AnimatePresence initial={false}>
                    {!collapsed && <motion.span key="l" initial={{ opacity: 0, x: -6 }} animate={{ opacity: on ? 1 : 0.75, x: 0 }} exit={{ opacity: 0, transition: { duration: 0.08 } }} transition={SPRING.fade} style={{ flex: 1, whiteSpace: "nowrap", color: on ? "inherit" : undefined }}>{it.label}</motion.span>}
                  </AnimatePresence>
                  {it.badge ? (
                    collapsed
                      ? <span aria-hidden style={{ position: "absolute", top: 10, left: 30, width: 10, height: 10, borderRadius: 99, background: ACCENT, boxShadow: `0 0 0 2px ${SURFACE}` }} />
                      : <span style={{ minWidth: 24, padding: "2px 8px", borderRadius: corner(999), background: on ? ACCENT : FILL3, color: on ? ON_ACCENT : "inherit", fontSize: 12, fontWeight: 700, textAlign: "center", fontVariantNumeric: "tabular-nums", transition: "background-color .2s, color .2s" }}>{it.badge}</span>
                  ) : null}
                </button>
              </div>
            );
          })}
        </div>

        <div style={{ flex: 1, minHeight: 8 }} />
        {foot && <div style={{ marginBottom: 8, borderRadius: corner(18), background: FILL1, boxShadow: EDGE, padding: collapsed ? 6 : "10px 12px", display: "grid", placeItems: collapsed ? "center" : undefined, fontSize: 13 }}>{foot}</div>}
        <button type="button" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!collapsed} onClick={() => { setCollapsed(!collapsed); setTip(null); }}
          style={{ display: "flex", alignItems: "center", justifyContent: collapsed ? "center" : "flex-start", gap: 14, height: 44, padding: "0 14px", border: 0, borderRadius: corner(16), background: FILL1, boxShadow: EDGE, color: "inherit", font: "inherit", fontSize: 13.5, cursor: "pointer", opacity: 0.85 }}>
          <motion.span animate={{ rotate: collapsed ? 0 : 180 }} transition={SPRING.settle} style={{ display: "grid" }}><Icon name="chevronRight" size={18} /></motion.span>
          {!collapsed && <span>Collapse</span>}
        </button>
      </motion.nav>
      <AnimatePresence>
        {collapsed && tip && (
          <motion.span key="tip" initial={{ opacity: 0, x: -6, scale: 0.92 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, transition: { duration: 0.08 } }} transition={{ default: SPRING.pop, opacity: { duration: 0.12 } }}
            style={{ position: "absolute", left: "calc(100% + 10px)", top: tipTop, padding: "6px 11px", borderRadius: corner(10), background: INVERSE, color: ON_INVERSE, fontSize: 12.5, fontWeight: 600, whiteSpace: "nowrap", pointerEvents: "none", zIndex: 5 }}>
            {items.find((i) => i.id === tip)?.label}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
