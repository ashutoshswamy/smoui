import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, FADE_BLUR, ON_ACCENT, SPRING } from "./tokens";
import { Icon } from "./icon";
import { useCorner } from "./style-provider";

export interface AddToBagProps {
  label?: string;
  /** Controlled quantity. */
  value?: number;
  defaultValue?: number;
  max?: number;
  onChange?: (quantity: number) => void;
  className?: string;
}

const step = { border: 0, background: "transparent", color: "inherit", cursor: "pointer", width: 44, height: 44, borderRadius: corner(999), display: "grid", placeItems: "center", padding: 0 } as const;

/** One pill that is the add button until you press it, then grows a stepper in place. Step back to zero and it folds into the button again. */
export function AddToBag({ label = "Add to bag", value, defaultValue = 0, max = 9, onChange, className }: AddToBagProps) {
  const cornerOf = useCorner();
  const [own, setOwn] = useState(defaultValue);
  const q = value ?? own;
  const dir = useRef(1);
  const plus = useRef<HTMLButtonElement>(null);
  const prev = useRef(q);
  const reduce = useReducedMotion();
  const set = (n: number) => { n = Math.max(0, Math.min(max, n)); dir.current = n >= q ? 1 : -1; setOwn(n); onChange?.(n); };
  useEffect(() => { if (prev.current === 0 && q > 0) plus.current?.focus({ preventScroll: true }); prev.current = q; }, [q]);
  const fade = reduce ? { duration: 0 } : FADE_BLUR;
  return (
    <motion.div layout role="group" aria-label={label} className={className} transition={SPRING.settle} style={{ display: "inline-grid", height: 44, borderRadius: cornerOf(999), background: ACCENT, color: ON_ACCENT, overflow: "hidden" }}>
      <AnimatePresence mode="popLayout" initial={false}>
        {q === 0 ? (
          <motion.button key="add" type="button" onClick={() => set(1)} initial={reduce ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.1 } }} transition={SPRING.settle} whileTap={{ scale: 0.97 }}
            style={{ border: 0, background: "transparent", color: "inherit", font: "inherit", fontWeight: 500, cursor: "pointer", padding: "0 24px 0 20px", display: "inline-flex", alignItems: "center", gap: 8, whiteSpace: "nowrap" }}>
            <Icon name="shoppingBag" size={18} strokeWidth={2} />
            {label}
          </motion.button>
        ) : (
          <motion.div key="step" initial={reduce ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.1 } }} transition={SPRING.settle} style={{ display: "inline-flex", alignItems: "center" }}>
            <motion.button type="button" aria-label="Remove one" onClick={() => set(q - 1)} whileTap={{ scale: 0.85 }} transition={SPRING.pop} style={step}><Icon name="minus" size={18} strokeWidth={2.25} /></motion.button>
            <span role="status" aria-label={`${q} in bag`} style={{ position: "relative", display: "inline-grid", minWidth: 28, height: 44, placeItems: "center", fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>
              <AnimatePresence mode="popLayout" initial={false} custom={dir.current}>
                <motion.span key={q} custom={dir.current} initial={reduce ? false : { opacity: 0, y: dir.current * 14, filter: "blur(3px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: dir.current * -14, filter: "blur(3px)" }} transition={fade}>{q}</motion.span>
              </AnimatePresence>
            </span>
            <motion.button ref={plus} type="button" aria-label="Add one" disabled={q >= max} onClick={() => set(q + 1)} whileTap={{ scale: 0.85 }} transition={SPRING.pop} style={{ ...step, opacity: q >= max ? 0.4 : 1, cursor: q >= max ? "default" : "pointer" }}><Icon name="plus" size={18} strokeWidth={2.25} /></motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
