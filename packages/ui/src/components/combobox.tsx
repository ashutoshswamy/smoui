import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { Portal, useAnchored, useDismiss } from "./overlay";
import { corner, EDGE, FADE_BLUR, FILL2, FILL3, SPRING, SURFACE } from "./tokens";
import { useCorner } from "./style-provider";

export interface ComboboxOption { value: string; label: string; /** A second line under the label. */ description?: string }

export interface ComboboxProps {
  options: ComboboxOption[];
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
}

/** Marks the part of a label that matches what was typed, so you can see why a row is there. */
function Mark({ text, q }: { text: string; q: string }) {
  const i = q ? text.toLocaleLowerCase().indexOf(q.toLocaleLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  return <>{text.slice(0, i)}<b style={{ fontWeight: 700 }}>{text.slice(i, i + q.length)}</b>{text.slice(i + q.length)}</>;
}

/** Type to narrow, arrows to move, Enter to choose. The highlight is one pill that glides between rows, matched text is bold, the chosen row carries a tick, and a clear button resets the field. */
export function Combobox({ options, label, value, defaultValue, onChange, placeholder = "Search", className }: ComboboxProps) {
  const cornerOf = useCorner();
  const [inner, setInner] = useState(defaultValue);
  const selected = options.find((o) => o.value === (value ?? inner));
  const [query, setQuery] = useState(selected?.label ?? "");
  const [open, setOpen] = useState(false);
  const [hot, setHot] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const anchor = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();
  const reduce = useReducedMotion();
  const q = open ? query.trim() : "";
  const matches = options.filter((o) => `${o.label} ${o.description ?? ""}`.toLocaleLowerCase().includes(q.toLocaleLowerCase()));
  const pos = useAnchored(open, anchor, panel);
  useDismiss(open, () => { setOpen(false); setQuery(selected?.label ?? ""); }, root, panel);
  const pick = (option: ComboboxOption) => {
    if (value === undefined) setInner(option.value);
    setQuery(option.label); setOpen(false); onChange?.(option.value);
  };
  const clear = () => { if (value === undefined) setInner(undefined); setQuery(""); onChange?.(""); anchor.current?.focus(); };
  return (
    <div ref={root} className={className} style={{ position: "relative", display: "grid", gap: 8, minWidth: 240 }}>
      <label htmlFor={id} style={{ fontSize: 13, fontWeight: 600 }}>{label}</label>
      <div style={{ position: "relative" }}>
        <span aria-hidden style={{ position: "absolute", left: 14, top: 13, opacity: 0.5, pointerEvents: "none", display: "grid" }}><Icon name="search" size={18} /></span>
        <input ref={anchor} id={id} role="combobox" aria-autocomplete="list" aria-expanded={open} aria-controls={`${id}-list`} aria-activedescendant={open && matches[hot] ? `${id}-option-${hot}` : undefined}
          value={open ? query : selected?.label ?? query} placeholder={placeholder} autoComplete="off" spellCheck={false}
          onFocus={() => { setQuery(""); setHot(0); setOpen(true); }}
          onChange={(e) => { setQuery(e.target.value); setHot(0); setOpen(true); }}
          onKeyDown={(e) => {
            if (e.key === "Escape") { setOpen(false); setQuery(selected?.label ?? ""); }
            if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); setOpen(true); setHot((i) => matches.length ? (i + (e.key === "ArrowDown" ? 1 : matches.length - 1)) % matches.length : 0); }
            if (e.key === "Enter" && open && matches[hot]) { e.preventDefault(); pick(matches[hot]); }
            if (e.key === "Tab") { setOpen(false); setQuery(selected?.label ?? ""); }
          }}
          style={{ width: "100%", height: 46, boxSizing: "border-box", padding: "0 76px 0 42px", border: 0, borderRadius: corner(16), background: open ? FILL3 : FILL2, boxShadow: EDGE, color: "inherit", font: "inherit", fontSize: 15, outline: "none", transition: "background .2s" }} />
        <AnimatePresence initial={false}>
          {selected && !open && (
            <motion.button key="x" type="button" aria-label={`Clear ${label}`} onClick={clear} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} whileTap={{ scale: 0.88 }} transition={SPRING.pop}
              style={{ position: "absolute", right: 40, top: 9, width: 28, height: 28, border: 0, borderRadius: corner(999), background: FILL3, color: "inherit", cursor: "pointer", display: "grid", placeItems: "center", padding: 0 }}><Icon name="xMark" size={14} strokeWidth={2.4} /></motion.button>
          )}
        </AnimatePresence>
        <motion.span aria-hidden animate={{ rotate: open ? 180 : 0 }} transition={SPRING.settle} style={{ position: "absolute", right: 13, top: 13, pointerEvents: "none", display: "grid", opacity: 0.6 }}><Icon name="chevronDown" size={18} /></motion.span>
      </div>
      {open && (
        <Portal anchor={anchor}>
          <motion.div ref={panel} id={`${id}-list`} role="listbox" aria-label={label} initial={reduce ? false : { opacity: 0, y: -6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={reduce ? { duration: 0 } : SPRING.settle}
            style={{ position: "absolute", left: pos?.x ?? 0, top: pos?.y ?? 0, width: anchor.current?.offsetWidth ?? 240, maxWidth: "calc(100vw - 16px)", visibility: pos ? "visible" : "hidden", pointerEvents: "auto", maxHeight: 280, overflowY: "auto", padding: 6, borderRadius: corner(20), background: SURFACE, boxShadow: EDGE, transformOrigin: "top" }}>
            {matches.length ? matches.map((o, i) => {
              const on = selected?.value === o.value;
              return (
                <div key={o.value} id={`${id}-option-${i}`} role="option" aria-selected={on} onPointerEnter={() => setHot(i)} onPointerDown={(e) => e.preventDefault()} onClick={() => pick(o)}
                  style={{ position: "relative", minHeight: o.description ? 52 : 40, padding: "6px 12px", display: "flex", alignItems: "center", gap: 10, borderRadius: corner(14), cursor: "pointer", fontSize: 14 }}>
                  {hot === i && <motion.span layoutId={`${id}-hl`} aria-hidden transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(14), background: FILL3 }} />}
                  <span style={{ position: "relative", display: "grid", flex: 1, minWidth: 0 }}>
                    <span style={{ fontWeight: on ? 600 : 400 }}><Mark text={o.label} q={q} /></span>
                    {o.description && <span style={{ fontSize: 12, opacity: 0.6 }}><Mark text={o.description} q={q} /></span>}
                  </span>
                  {on && <motion.span aria-hidden initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={SPRING.pop} style={{ position: "relative", display: "grid" }}><Icon name="check" size={18} strokeWidth={2.4} /></motion.span>}
                </div>
              );
            }) : <motion.div role="status" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={FADE_BLUR} style={{ padding: "14px 12px", fontSize: 14, opacity: 0.65 }}>Nothing matches &ldquo;{query}&rdquo;</motion.div>}
          </motion.div>
        </Portal>
      )}
    </div>
  );
}
