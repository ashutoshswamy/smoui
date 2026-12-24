import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL1, FILL3, NEGATIVE, SPRING } from "./tokens";
import { useCorner } from "./style-provider";

export interface OtpInputProps {
  length?: number;
  /** Controlled value. Leave out and the field keeps its own. */
  value?: string;
  defaultValue?: string;
  /** Fires on every change with the whole code so far. */
  onChange?: (value: string) => void;
  /** Fires once every cell is filled. */
  onComplete?: (code: string) => void;
  /** Digits only (default) or letters and digits. */
  type?: "numeric" | "alphanumeric";
  /** Show dots instead of the characters. */
  mask?: boolean;
  /** Put a dash after every n cells, e.g. 3 for 123-456. */
  groupSize?: number;
  /** Turns the cells red and shakes them. A string is also shown below as the reason. */
  error?: boolean | string;
  disabled?: boolean;
  autoFocus?: boolean;
  /** Form field name, so the code posts with a plain form. */
  name?: string;
  label?: string;
  className?: string;
  cellClassName?: string;
}

const CELL_H = 56;

/** One-time code field built on a single real input, so SMS autofill, paste, the mobile keyboard and screen readers all just work. The cells are the display: the active one is marked by a highlight that glides between cells and a blinking caret, each new character pops in, and an error shakes the row. Click any cell to edit that one; typing over a filled cell replaces it. */
export function OtpInput({ length = 6, value, defaultValue = "", onChange, onComplete, type = "numeric", mask = false, groupSize, error, disabled, autoFocus, name, label = "One-time code", className, cellClassName }: OtpInputProps) {
  const cornerOf = useCorner();
  const clean = (s: string) => (type === "numeric" ? s.replace(/\D/g, "") : s.replace(/[^a-z0-9]/gi, "").toUpperCase()).slice(0, length);
  const [own, setOwn] = useState(clean(defaultValue));
  const v = value !== undefined ? clean(value) : own;
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const reduce = useReducedMotion();
  const shake = useAnimationControls();
  const done = useRef(false);
  const picked = useRef(false); // a click chose the cell, so focus must not move the caret again

  useEffect(() => { if (error && !reduce) shake.start({ x: [0, -8, 7, -4, 2, 0], transition: { duration: 0.36 } }); }, [error]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (autoFocus) input.current?.focus(); }, [autoFocus]);

  const set = (next: string) => {
    if (value === undefined) setOwn(next);
    onChange?.(next);
    if (next.length === length && !done.current) { done.current = true; onComplete?.(next); }
    if (next.length < length) done.current = false;
  };
  // Keep the character under the caret selected, so typing replaces it instead of being refused at max length.
  const sync = () => {
    const el = input.current;
    if (!el) return;
    const s = el.selectionStart ?? 0, e = el.selectionEnd ?? 0;
    if (s === e && s < v.length) { el.setSelectionRange(s, s + 1); return; }
    setActive(Math.min(s, length - 1));
  };
  const pick = (i: number) => {
    const el = input.current;
    if (!el || disabled) return;
    picked.current = document.activeElement !== el;
    el.focus();
    const at = Math.min(i, v.length);
    el.setSelectionRange(at, at < v.length ? at + 1 : at);
    setActive(Math.min(at, length - 1));
  };

  const cells = Array.from({ length }, (_, i) => i);
  const err = !!error;

  return (
    <div className={className} style={{ width: length * 56 + (groupSize ? 24 : 0), maxWidth: "100%" }}>
      <motion.div animate={shake} role="group" aria-label={label} style={{ position: "relative", display: "flex", alignItems: "center", gap: 8, opacity: disabled ? 0.5 : 1 }}>
        {cells.map((i) => {
          const ch = v[i] ?? "";
          const on = focused && active === i && !disabled;
          return (
            <span key={i} style={{ display: "contents" }}>
              <span
                aria-hidden
                className={cellClassName}
                onPointerDown={(e) => { if (e.pointerType !== "touch") { e.preventDefault(); pick(i); } }}
                onClick={() => pick(i)}
                style={{ position: "relative", display: "grid", placeItems: "center", flex: "1 1 0", minWidth: 0, maxWidth: 52, height: CELL_H, borderRadius: corner(16), boxShadow: EDGE, background: err ? `color-mix(in srgb, ${NEGATIVE} 14%, transparent)` : FILL1, fontSize: 22, fontWeight: 700, fontVariantNumeric: "tabular-nums", color: err ? NEGATIVE : "inherit", cursor: disabled ? "default" : "text", transition: "background-color .2s, color .2s" }}
              >
                {on && <motion.span layoutId={`${id}-hl`} transition={reduce ? { duration: 0 } : SPRING.lead} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(16), background: err ? `color-mix(in srgb, ${NEGATIVE} 24%, transparent)` : FILL3 }} />}
                <AnimatePresence initial={false} mode="popLayout">
                  {ch && <motion.span key={ch} initial={reduce ? false : { opacity: 0, scale: 0.5, y: 6 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, scale: 0.6 }} transition={SPRING.pop} style={{ position: "relative" }}>{mask ? "•" : ch}</motion.span>}
                </AnimatePresence>
                {on && !ch && !reduce && <motion.span aria-hidden animate={{ opacity: [1, 1, 0, 0] }} transition={{ duration: 1.05, repeat: Infinity, times: [0, 0.5, 0.5, 1] }} style={{ position: "absolute", width: 2, height: 24, borderRadius: 1, background: err ? NEGATIVE : ACCENT }} />}
                {on && !ch && reduce && <span aria-hidden style={{ position: "absolute", width: 2, height: 24, borderRadius: 1, background: err ? NEGATIVE : ACCENT }} />}
              </span>
              {groupSize && (i + 1) % groupSize === 0 && i < length - 1 && <span aria-hidden style={{ width: 10, height: 3, borderRadius: 2, background: FILL3, flexShrink: 0 }} />}
            </span>
          );
        })}
        <input
          ref={input}
          id={id}
          name={name}
          value={v}
          disabled={disabled}
          aria-label={label}
          aria-invalid={err || undefined}
          aria-describedby={typeof error === "string" ? `${id}-e` : undefined}
          inputMode={type === "numeric" ? "numeric" : "text"}
          pattern={type === "numeric" ? "[0-9]*" : "[A-Za-z0-9]*"}
          autoComplete="one-time-code"
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={length}
          onChange={(e) => { set(clean(e.target.value)); requestAnimationFrame(sync); }}
          onSelect={sync}
          onFocus={() => { setFocused(true); if (picked.current) { picked.current = false; return; } requestAnimationFrame(() => { const el = input.current; if (!el) return; const n = el.value.length, at = Math.min(n, length - 1); el.setSelectionRange(at, at < n ? at + 1 : at); setActive(at); }); }}
          onBlur={() => setFocused(false)}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, border: 0, padding: 0, margin: 0, cursor: "text", caretColor: "transparent", pointerEvents: "none" }}
        />
      </motion.div>
      <AnimatePresence initial={false}>
        {typeof error === "string" && error && <motion.p id={`${id}-e`} role="alert" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={FADE_BLUR} style={{ margin: "10px 0 0", fontSize: 13, color: NEGATIVE, overflow: "hidden" }}>{error}</motion.p>}
      </AnimatePresence>
    </div>
  );
}
