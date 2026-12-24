import type { ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useTransform } from "motion/react";
import { corner, EDGE, FADE_BLUR, FILL1, FILL2, FILL3, SPRING, SURFACE } from "./tokens";
import { Portal, useOverlay } from "./overlay";
import { Icon } from "./icon";
import { useStretch } from "./stretch";

export interface CommandItem {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Right-aligned hint, e.g. a shortcut. */
  hint?: string;
  /** Extra words that match the search. */
  keywords?: string;
  onSelect?: () => void;
}

export interface CommandGroup {
  heading: string;
  items: CommandItem[];
}

export interface CommandPaletteProps {
  groups: CommandGroup[];
  /** Content of the button that opens the palette. */
  trigger?: ReactNode;
  /** Also open on Cmd/Ctrl+K. */
  shortcut?: boolean;
  placeholder?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  triggerClassName?: string;
}

/** Command palette. Type to filter, arrow keys move one highlight that stretches between rows, Enter runs the command, Escape closes. */
export function CommandPalette({ groups, trigger, shortcut = true, placeholder = "Type a command or search", open: controlled, onOpenChange, triggerClassName }: CommandPaletteProps) {
  const [inner, setInner] = useState(false);
  const open = controlled ?? inner;
  const set = (v: boolean) => { setInner(v); onOpenChange?.(v); };
  const [q, setQ] = useState("");
  const [hot, setHot] = useState(0);
  const anchor = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLElement | null)[]>([]);
  const reduce = useReducedMotion();
  const hl = useStretch();
  const hlH = useTransform([hl.a, hl.b], ([a, b]: number[]) => b - a);
  useOverlay(open, () => set(false), panel);

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return groups.map((g) => ({ ...g, items: g.items.filter((i) => !t || `${i.label} ${i.keywords ?? ""}`.toLowerCase().includes(t)) })).filter((g) => g.items.length);
  }, [groups, q]);
  const flat = filtered.flatMap((g) => g.items);

  useEffect(() => {
    if (!shortcut) return;
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); set(!open); } };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [shortcut, open]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (open) { setQ(""); setHot(0); hl.reset(); } }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => setHot(0), [q]);
  useEffect(() => {
    const r = rows.current[hot];
    if (!r) return;
    hl.to(r.offsetTop, r.offsetTop + r.offsetHeight);
    r.scrollIntoView({ block: "nearest" });
  }, [hot, open, q]); // eslint-disable-line react-hooks/exhaustive-deps

  const run = (i?: CommandItem) => { if (!i) return; i.onSelect?.(); set(false); };
  let idx = -1;

  return (
    <>
      {trigger !== undefined && (
        <motion.button ref={anchor} type="button" aria-haspopup="dialog" aria-expanded={open} className={triggerClassName} onClick={() => set(true)} whileTap={{ scale: 0.96 }} transition={SPRING.pop}>{trigger}</motion.button>
      )}
      <AnimatePresence>
        {open && (
          <Portal anchor={anchor}>
            <motion.div key="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} onClick={() => set(false)} style={{ position: "absolute", inset: 0, background: "color-mix(in srgb, #000 38%, transparent)", pointerEvents: "auto" }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center", alignItems: "flex-start", paddingTop: "14vh", pointerEvents: "none" }}>
              <motion.div
                ref={panel}
                role="dialog"
                aria-modal="true"
                aria-label="Command palette"
                tabIndex={-1}
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: -12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -6, transition: { duration: 0.12 } }}
                transition={reduce ? { duration: 0 } : { default: { type: "spring", stiffness: 420, damping: 30 }, opacity: { duration: 0.15 } }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") { e.preventDefault(); setHot((h) => (h + 1) % Math.max(1, flat.length)); }
                  if (e.key === "ArrowUp") { e.preventDefault(); setHot((h) => (h - 1 + flat.length) % Math.max(1, flat.length)); }
                  if (e.key === "Enter") { e.preventDefault(); run(flat[hot]); }
                }}
                style={{ width: "min(560px, calc(100vw - 24px))", borderRadius: corner(24), background: SURFACE, boxShadow: EDGE, overflow: "hidden", pointerEvents: "auto", outline: "none", transformOrigin: "50% 0" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "0 18px", height: 60, background: FILL1 }}>
                  <Icon name="search" size={20} />
                  <input data-autofocus value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} aria-label="Search commands" role="combobox" aria-expanded aria-controls="smoui-cmd-list" aria-activedescendant={flat[hot] ? `smoui-cmd-${flat[hot].id}` : undefined} style={{ flex: 1, minWidth: 0, border: 0, outline: "none", background: "transparent", color: "inherit", font: "inherit", fontSize: 16 }} />
                  <kbd style={{ font: "inherit", fontSize: 11, fontWeight: 600, padding: "3px 7px", borderRadius: corner(7), background: FILL2, boxShadow: EDGE }}>esc</kbd>
                </div>
                <div ref={list} id="smoui-cmd-list" role="listbox" style={{ position: "relative", maxHeight: 340, overflow: "auto", padding: 8 }}>
                  <motion.span aria-hidden style={{ position: "absolute", left: 8, right: 8, top: 0, borderRadius: corner(12), background: FILL3, pointerEvents: "none", y: hl.a, height: hlH, opacity: flat.length ? 1 : 0 }} />
                  {filtered.map((g) => (
                    <div key={g.heading} role="group" aria-label={g.heading}>
                      <p style={{ margin: 0, padding: "10px 12px 4px", fontSize: 12, fontWeight: 500, opacity: 0.55 }}>{g.heading}</p>
                      {g.items.map((it) => {
                        const i = ++idx;
                        return (
                          <div key={it.id} id={`smoui-cmd-${it.id}`} role="option" aria-selected={i === hot} ref={(el) => { rows.current[i] = el; }} onPointerMove={() => hot !== i && setHot(i)} onClick={() => run(it)}
                            style={{ position: "relative", display: "flex", alignItems: "center", gap: 12, height: 42, padding: "0 12px", borderRadius: corner(12), cursor: "pointer", fontSize: 14 }}>
                            {it.icon && <span style={{ display: "grid", opacity: 0.75 }}>{it.icon}</span>}
                            <span style={{ flex: 1 }}>{it.label}</span>
                            {it.hint && <kbd style={{ font: "inherit", fontSize: 11, fontWeight: 500, opacity: 0.55 }}>{it.hint}</kbd>}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                  <AnimatePresence>
                    {!flat.length && (
                      <motion.p initial={{ opacity: 0, y: 6, filter: "blur(3px)" }} animate={{ opacity: 0.6, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0 }} transition={FADE_BLUR} style={{ margin: 0, padding: "28px 12px", textAlign: "center", fontSize: 14 }}>No results for “{q}”</motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </Portal>
        )}
      </AnimatePresence>
    </>
  );
}
