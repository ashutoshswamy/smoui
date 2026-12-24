import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, FADE_BLUR, FILL3, INVERSE, ON_INVERSE, SPRING } from "./tokens";
import { Icon } from "./icon";
import { RollText } from "./player";

export interface AddButtonProps {
  /** Controlled quantity. Leave out and the button keeps its own. */
  quantity?: number;
  defaultQuantity?: number;
  /** Most one order can hold. Pressing + past it shakes the count and says so. */
  max?: number;
  /** Item name, used in the labels screen readers hear. */
  name?: string;
  label?: string;
  onQuantityChange?: (quantity: number) => void;
  className?: string;
}

const CLOSED = 84, OPEN = 116, H = 40;
const HOLD = 380, FIRST = 150, FASTEST = 55;

/** "Add +" that opens into a "− 2 +" stepper in place. The plus never moves, so a second tap lands where the first did. At one the minus becomes a bin; hold + or − to repeat, faster and faster. A hold on minus stops at one. On touch, a press waits for the lift so scrolling past does not count. */
export function AddButton({ quantity, defaultQuantity = 0, max = 9, name = "item", label = "Add", onQuantityChange, className }: AddButtonProps) {
  const [own, setOwn] = useState(defaultQuantity);
  const value = quantity ?? own;
  const [dir, setDir] = useState<1 | -1>(1);
  const [hits, setHits] = useState(0);
  const [limit, setLimit] = useState(false);
  const reduce = useReducedMotion();
  const cur = useRef(value); cur.current = value;
  const hold = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const lim = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const touch = useRef<number | null>(null);
  const addRef = useRef<HTMLButtonElement>(null);
  const plusRef = useRef<HTMLButtonElement>(null);
  const focusNext = useRef<"add" | "plus" | null>(null);
  const open = value > 0;

  const commit = useCallback((n: number) => {
    const c = Math.min(max, Math.max(0, n));
    if (c === cur.current) return;
    setDir(c > cur.current ? 1 : -1);
    cur.current = c;
    if (quantity === undefined) setOwn(c);
    onQuantityChange?.(c);
  }, [max, quantity, onQuantityChange]);

  const step = useCallback((d: number) => {
    if (d > 0 && cur.current >= max) {
      setHits((h) => h + 1); setLimit(true);
      clearTimeout(lim.current); lim.current = setTimeout(() => setLimit(false), 1600);
      return false;
    }
    if (d < 0 && cur.current === 1) focusNext.current = "add";
    commit(cur.current + d);
    return true;
  }, [commit, max]);

  const stop = () => { clearTimeout(hold.current); touch.current = null; };
  const press = (d: number) => (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    stop();
    let gap = FIRST;
    const tick = () => {
      if (d < 0 && cur.current <= 1) return; // emptying the line takes its own tap
      if (!step(d)) return;
      gap = Math.max(FASTEST, gap * 0.82);
      hold.current = setTimeout(tick, gap);
    };
    if (e.pointerType === "touch") {
      touch.current = d;
      hold.current = setTimeout(() => { touch.current = null; if (step(d)) hold.current = setTimeout(tick, FIRST); }, HOLD);
      return;
    }
    if (step(d)) hold.current = setTimeout(tick, HOLD);
  };
  const release = () => { const d = touch.current; stop(); if (d !== null) step(d); };
  const key = (d: number) => (e: React.MouseEvent) => { if (e.detail === 0) step(d); }; // Enter and Space arrive as a click with no pointer

  useEffect(() => {
    if (focusNext.current === "plus" && value > 0) plusRef.current?.focus();
    if (focusNext.current === "add" && value === 0) requestAnimationFrame(() => addRef.current?.focus());
    focusNext.current = null;
    if (value === 0) clearTimeout(hold.current);
  }, [value]);
  useEffect(() => () => { clearTimeout(hold.current); clearTimeout(lim.current); }, []);

  const cell: React.CSSProperties = { position: "absolute", top: 0, bottom: 0, width: H, display: "grid", placeItems: "center", border: 0, borderRadius: corner(999), background: "none", color: "inherit", cursor: "pointer", touchAction: "manipulation" };
  const atMax = value >= max;

  return (
    <div className={className} style={{ position: "relative", display: "inline-flex", width: OPEN, height: H, flexShrink: 0 }}>
      <AnimatePresence>
        {limit && (
          <motion.span role="status" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 2 }} transition={FADE_BLUR} style={{ position: "absolute", right: 0, bottom: "100%", marginBottom: 8, whiteSpace: "nowrap", borderRadius: corner(8), padding: "4px 8px", fontSize: 11, fontWeight: 600, background: INVERSE, color: ON_INVERSE, pointerEvents: "none" }}>Limit {max} per order</motion.span>
        )}
      </AnimatePresence>

      {/* the pill is a clipped layer, so it opens without animating width */}
      <motion.div initial={false} animate={{ clipPath: `inset(0px 0px 0px ${OPEN - (open ? OPEN : CLOSED)}px round 999px)` }} transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "absolute", inset: 0, background: open ? INVERSE : FILL3, transition: "background-color .2s" }} />

      <div style={{ position: "absolute", inset: 0, color: open ? ON_INVERSE : "inherit", transition: "color .2s" }}>
        <AnimatePresence initial={false}>
          {!open && (
            <motion.button key="add" ref={addRef} type="button" aria-label={`${label} ${name} to cart`} onClick={() => { focusNext.current = "plus"; setDir(1); commit(1); }} exit={{ opacity: 0, transition: { duration: 0.1 } }} style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: CLOSED, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 0 0 16px", border: 0, borderRadius: corner(999), background: "none", color: "inherit", font: "inherit", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
              <span>{label}</span>
              <span style={{ width: H, display: "grid", placeItems: "center" }}><Icon name="plus" size={16} strokeWidth={2.2} /></span>
            </motion.button>
          )}
        </AnimatePresence>
        {open && (
          <fieldset style={{ border: 0, margin: 0, padding: 0, display: "contents" }}>
            <legend style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{`Quantity of ${name}`}</legend>
            <motion.button type="button" aria-label={value === 1 ? `Remove ${name}` : `One less ${name}`} whileTap={{ scale: 0.88 }} transition={SPRING.pop} onClick={key(-1)} onPointerDown={press(-1)} onPointerUp={release} onPointerCancel={stop} onLostPointerCapture={stop} style={{ ...cell, left: 0 }}>
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span key={value === 1 ? "bin" : "minus"} initial={reduce ? false : { opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={reduce ? undefined : { opacity: 0, scale: 0.6 }} transition={{ duration: 0.16 }} style={{ display: "grid" }}>
                  {value === 1
                    ? <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" /></svg>
                    : <Icon name="minus" size={16} strokeWidth={2.2} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
            <output aria-live="polite" style={{ position: "absolute", top: 0, bottom: 0, left: H, right: H, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", fontSize: 14, fontWeight: 700 }}>
              <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{`${value} ${name} in cart`}</span>
              <motion.span key={hits} animate={hits > 0 && !reduce ? { x: [0, -3, 3, -2, 2, 0] } : undefined} transition={{ duration: 0.3 }} style={{ display: "flex" }}>
                <RollText text={String(value)} dir={dir} />
              </motion.span>
            </output>
            <button ref={plusRef} type="button" aria-label={`One more ${name}`} aria-disabled={atMax} onClick={key(1)} onPointerDown={press(1)} onPointerUp={release} onPointerCancel={stop} onLostPointerCapture={stop} style={{ ...cell, right: 0, opacity: atMax ? 0.4 : 1 }}>
              <Icon name="plus" size={16} strokeWidth={2.2} />
            </button>
          </fieldset>
        )}
      </div>
    </div>
  );
}
