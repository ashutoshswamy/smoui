import type { KeyboardEvent, ReactNode } from "react";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL1, FILL3, NEGATIVE, SPRING, SURFACE } from "./tokens";
import { Portal, useAnchored, useDismiss } from "./overlay";
import { Icon } from "./icon";

export interface SelectOption {
  value: string;
  label: string;
  /** Icon, flag or avatar before the label. */
  media?: ReactNode;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  /** Form field name. */
  name?: string;
  /** Set by Field, which points its label here. Without a Field, pass aria-label. */
  id?: string;
  required?: boolean;
  "aria-label"?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean | "true" | "false" | "grammar" | "spelling";
  className?: string;
}

/** A select with its own menu, the same shape as Input. Opens over the page so nothing clips it. Arrows, Home, End and typing the first letters all work. */
export function Select({ options, value, defaultValue, onChange, placeholder = "Select", disabled = false, name, id: given, required, className, ...aria }: SelectProps) {
  const auto = useId();
  const id = given ?? auto;
  const [inner, setInner] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [hot, setHot] = useState(0);
  const [focus, setFocus] = useState(false);
  const typed = useRef({ text: "", at: 0 });
  const anchor = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const pos = useAnchored(open, anchor, panel, "bottom", "start", 6);
  useDismiss(open, () => setOpen(false), anchor, panel);
  const cur = value ?? inner;
  const chosen = options.find((o) => o.value === cur);
  const live = options.flatMap((o, i) => (o.disabled ? [] : [i]));
  const bad = aria["aria-invalid"] === true || aria["aria-invalid"] === "true";

  useEffect(() => { if (open && pos) panel.current?.children[hot]?.scrollIntoView({ block: "nearest" }); }, [open, hot, !!pos]); // eslint-disable-line react-hooks/exhaustive-deps

  const show = () => {
    if (!live.length) return;
    setHot(chosen && !chosen.disabled ? options.indexOf(chosen) : live[0]);
    setOpen(true);
  };
  const pick = (i: number) => {
    const o = options[i];
    if (!o || o.disabled) return;
    setInner(o.value);
    if (o.value !== cur) onChange?.(o.value);
    setOpen(false);
  };
  const key = (e: KeyboardEvent) => {
    const k = live.indexOf(hot);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return show();
      setHot(live[(k + (e.key === "ArrowDown" ? 1 : -1) + live.length) % live.length]);
    } else if (open && (e.key === "Home" || e.key === "End")) {
      e.preventDefault();
      setHot(live[e.key === "Home" ? 0 : live.length - 1]);
    } else if (e.key === "Enter" || (e.key === " " && !(open && typed.current.text && Date.now() - typed.current.at < 600))) {
      e.preventDefault();
      if (open) pick(hot); else show();
    } else if (e.key === "Tab") setOpen(false);
    else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const t = typed.current, now = Date.now();
      t.text = now - t.at < 600 ? t.text + e.key.toLowerCase() : e.key.toLowerCase();
      t.at = now;
      const hit = live.find((i) => options[i].label.toLowerCase().startsWith(t.text));
      if (hit === undefined) return;
      if (!open) setOpen(true);
      setHot(hit);
    }
  };

  return (
    <>
      <button
        {...aria} ref={anchor} id={id} type="button" role="combobox" disabled={disabled} className={className}
        aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? `${id}-list` : undefined} aria-activedescendant={open ? `${id}-${hot}` : undefined} aria-required={required}
        onClick={() => (open ? setOpen(false) : show())} onKeyDown={key} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{
          display: "flex", alignItems: "center", gap: 8, width: "100%", height: 40, padding: "0 12px", boxSizing: "border-box", border: 0, outline: "none", borderRadius: corner(12), color: "inherit", font: "inherit", fontSize: 15, textAlign: "left",
          background: bad ? `color-mix(in srgb, ${NEGATIVE} ${focus ? 20 : 12}%, transparent)` : focus || open ? FILL3 : FILL1, boxShadow: EDGE, cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.5 : 1, transition: "background .18s",
        }}
      >
        {chosen?.media}
        <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", opacity: chosen ? 1 : 0.65 }}>{chosen?.label ?? placeholder}</span>
        <Icon name="chevronUpDown" size={16} strokeWidth={2} style={{ opacity: 0.6, flexShrink: 0 }} />
      </button>
      {name && <input type="hidden" name={name} value={cur ?? ""} disabled={disabled} />}
      <AnimatePresence>
        {open && (
          <Portal anchor={anchor}>
            <motion.ul
              ref={panel} id={`${id}-list`} role="listbox" aria-label={aria["aria-label"] ?? placeholder}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              transition={reduce ? { duration: 0 } : { default: SPRING.settle, opacity: { duration: 0.12 } }}
              style={{ position: "absolute", left: pos?.x ?? 0, top: pos?.y ?? 0, visibility: pos ? "visible" : "hidden", transformOrigin: pos?.side === "top" ? "50% 100%" : "50% 0", minWidth: anchor.current?.offsetWidth ?? 200, maxWidth: "calc(100vw - 16px)", maxHeight: 280, overflowY: "auto", overscrollBehavior: "contain", boxSizing: "border-box", margin: 0, padding: 5, listStyle: "none", borderRadius: corner(16), background: SURFACE, boxShadow: EDGE, pointerEvents: "auto" }}
            >
              {options.map((o, i) => (
                <li
                  key={o.value} id={`${id}-${i}`} role="option" aria-selected={o.value === cur} aria-disabled={o.disabled || undefined}
                  onPointerMove={() => { if (!o.disabled && hot !== i) setHot(i); }} onClick={() => pick(i)}
                  style={{ display: "flex", alignItems: "center", gap: 8, minHeight: 36, padding: "0 10px", borderRadius: corner(11), background: hot === i ? FILL3 : "transparent", fontSize: 14, cursor: o.disabled ? "default" : "pointer", opacity: o.disabled ? 0.4 : 1 }}
                >
                  {o.media}
                  <span style={{ flex: 1 }}>{o.label}</span>
                  {o.value === cur && <Icon name="check" size={15} strokeWidth={2.4} />}
                </li>
              ))}
            </motion.ul>
          </Portal>
        )}
      </AnimatePresence>
    </>
  );
}
