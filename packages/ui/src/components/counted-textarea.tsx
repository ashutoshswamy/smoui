import type { TextareaHTMLAttributes } from "react";
import { forwardRef, useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FILL2, FILL3, NEGATIVE, SPRING } from "./tokens";

export interface CountedTextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "maxLength"> {
  label: string;
  /** Character budget. The ring fills as you type. */
  limit?: number;
  /** What happens past the limit. "fall" (default) trims the extra text and drops it off the caret like a spilled letter; "allow" keeps it and turns the ring red. */
  overflow?: "fall" | "allow";
  className?: string;
}

const R = 10, C = 2 * Math.PI * R;
const MAX_H = 320;

/** Visible characters, so an emoji or an accented letter counts once. */
const count = (s: string) => {
  const Seg = (Intl as unknown as { Segmenter?: new () => { segment(s: string): Iterable<unknown> } }).Segmenter;
  return Seg ? [...new Seg().segment(s)].length : [...s].length;
};

/** Split at `n` visible characters. */
const split = (s: string, n: number): [string, string] => {
  const Seg = (Intl as unknown as { Segmenter?: new () => { segment(s: string): Iterable<{ segment: string }> } }).Segmenter;
  const parts = Seg ? [...new Seg().segment(s)].map((p) => p.segment) : [...s];
  return [parts.slice(0, n).join(""), parts.slice(n).join("")];
};

/** Where the caret sits inside the textarea box, found by laying the same text out in a hidden twin. */
function caretXY(t: HTMLTextAreaElement, pos: number) {
  const cs = getComputedStyle(t);
  const d = document.createElement("div");
  for (const k of ["fontFamily", "fontSize", "fontWeight", "lineHeight", "letterSpacing", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "boxSizing"] as const) d.style[k] = cs[k];
  d.style.cssText += `;position:absolute;visibility:hidden;white-space:pre-wrap;overflow-wrap:anywhere;width:${t.clientWidth}px;top:0;left:0`;
  d.textContent = t.value.slice(0, pos);
  const m = document.createElement("span");
  m.textContent = "\u200b";
  d.appendChild(m);
  t.parentElement!.appendChild(d);
  const r = { x: m.offsetLeft, y: m.offsetTop - t.scrollTop };
  d.remove();
  return r;
}

/** Auto-growing textarea with a ring that fills toward the limit. Past it, the extra text does not pile up: it is trimmed and drops off the caret, tumbling away. Set `overflow="allow"` to keep it and turn the ring red instead. */
export const CountedTextarea = forwardRef<HTMLTextAreaElement, CountedTextareaProps>(function CountedTextarea(
  { label, limit = 280, overflow = "fall", className, id, onChange, value, defaultValue, rows = 3, style, onFocus, onBlur, ...rest },
  ref,
) {
  const auto = useId();
  const fid = id ?? auto;
  const [len, setLen] = useState(count(String(value ?? defaultValue ?? "")));
  const [focus, setFocus] = useState(false);
  const n = value !== undefined ? count(String(value)) : len;
  const left = limit - n;
  const over = left < 0;
  const reduce = useReducedMotion();
  const el = useRef<HTMLTextAreaElement | null>(null);
  const [drops, setDrops] = useState<{ id: number; text: string; x: number; y: number; r: number }[]>([]);
  const [hit, setHit] = useState(false);
  const seq = useRef(0);
  const hitT = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(hitT.current), []);
  const setRef = useCallback((node: HTMLTextAreaElement | null) => {
    el.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  }, [ref]);

  // Browsers without field-sizing (Firefox, older Safari) get the same growth from scrollHeight.
  useEffect(() => {
    const t = el.current;
    if (!t || (typeof CSS !== "undefined" && CSS.supports("field-sizing", "content"))) return;
    t.style.height = "auto";
    t.style.height = `${Math.min(t.scrollHeight, MAX_H)}px`;
  }, [value, len]);

  return (
    <div className={className} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 8, minWidth: 0 }}>
      <label htmlFor={fid} style={{ fontSize: 14, fontWeight: 600 }}>{label}</label>
      <div style={{ position: "relative", borderRadius: corner(16), background: focus ? FILL3 : FILL2, boxShadow: EDGE, transition: reduce ? undefined : "background .15s" }}>
        <textarea
          ref={setRef}
          id={fid}
          rows={rows}
          value={value}
          defaultValue={defaultValue}
          aria-invalid={over || undefined}
          aria-describedby={`${fid}-count`}
          onChange={(e) => {
            const t = e.target;
            if (overflow === "fall") {
              const [head, tail] = split(t.value, limit);
              if (tail) {
                const caret = Math.min(t.selectionStart ?? head.length, head.length);
                t.value = head;
                t.setSelectionRange(caret, caret);
                setHit(true); clearTimeout(hitT.current); hitT.current = setTimeout(() => setHit(false), 900);
                if (!reduce) {
                  const { x, y } = caretXY(t, caret);
                  const id = ++seq.current;
                  const text = [...tail].length > 18 ? [...tail].slice(0, 18).join("") + "…" : tail;
                  setDrops((d) => [...d.slice(-5), { id, text, x, y, r: (id % 2 ? 1 : -1) * (10 + (id % 3) * 6) }]);
                }
              }
            }
            setLen(count(t.value));
            onChange?.(e);
          }}
          onFocus={(e) => { setFocus(true); onFocus?.(e); }}
          onBlur={(e) => { setFocus(false); onBlur?.(e); }}
          // field-sizing grows the box with its content in current browsers; elsewhere it stays `rows` tall and scrolls.
          style={{ display: "block", width: "100%", minWidth: 0, maxWidth: "100%", overflowWrap: "anywhere", boxSizing: "border-box", resize: "none", border: 0, outline: "none", borderRadius: corner(16), background: "transparent", color: "inherit", font: "inherit", fontSize: 15, lineHeight: 1.5, padding: "14px 52px 14px 16px", minHeight: `calc(${rows} * 1.5em + 28px)`, maxHeight: MAX_H, fieldSizing: "content", ...style } as React.CSSProperties}
          {...rest}
        />
        <AnimatePresence>
          {drops.map((d) => (
            <motion.span
              key={d.id}
              aria-hidden
              initial={{ opacity: 1, y: 0, rotate: 0 }}
              animate={{ opacity: [1, 1, 0], y: 150, x: d.r * 1.5, rotate: d.r }}
              transition={{ duration: 0.85, ease: [0.55, 0, 0.9, 0.6], opacity: { duration: 0.85, times: [0, 0.6, 1] } }}
              onAnimationComplete={() => setDrops((l) => l.filter((q) => q.id !== d.id))}
              style={{ position: "absolute", left: 16 + d.x, top: 14 + d.y, zIndex: 3, color: NEGATIVE, fontSize: 15, lineHeight: 1.5, fontWeight: 600, whiteSpace: "pre", pointerEvents: "none", transformOrigin: "0 0" }}
            >
              {d.text}
            </motion.span>
          ))}
        </AnimatePresence>
        <div style={{ position: "absolute", right: 14, bottom: 14, width: 26, height: 26, display: "grid", placeItems: "center" }}>
          <svg viewBox="0 0 26 26" width="26" height="26" fill="none" strokeWidth="3" strokeLinecap="round" aria-hidden style={{ transform: "rotate(-90deg)", color: over || hit ? NEGATIVE : ACCENT, transition: reduce ? undefined : "color .2s" }}>
            <circle cx="13" cy="13" r={R} stroke="currentColor" opacity="0.14" />
            <motion.circle
              cx="13" cy="13" r={R}
              strokeDasharray={C}
              initial={false}
              animate={{ strokeDashoffset: C * (1 - Math.min(1, n / limit)), scale: left <= 20 && !over && !reduce ? [1, 1.12, 1] : 1 }}
              transition={reduce ? { duration: 0 } : { strokeDashoffset: SPRING.soft, scale: { duration: 0.25 } }}
              stroke="currentColor"
              style={{ transformOrigin: "13px 13px" }}
            />
          </svg>
        </div>
      </div>
      <span id={`${fid}-count`} aria-live="polite" style={{ fontSize: 13, opacity: over || hit ? 1 : 0.6, color: over || hit ? NEGATIVE : undefined, fontVariantNumeric: "tabular-nums", visibility: left <= 20 || hit ? "visible" : "hidden" }}>
        {over ? `${-left} over the limit` : hit ? "Limit reached" : `${left} left`}
      </span>
    </div>
  );
});
