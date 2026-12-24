import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FADE_BLUR, FILL2, SPRING } from "./tokens";
import { Icon } from "./icon";

export interface NumberStepperProps {
  defaultValue?: number;
  min?: number;
  max?: number;
  onChange?: (value: number) => void;
  className?: string;
  buttonClassName?: string;
}

const bar = (plus: boolean) => <Icon name={plus ? "plus" : "minus"} size={16} strokeWidth={2.2} />;

/** Counter whose digits roll up or down depending on direction. Buttons squash on press. */
export function NumberStepper({ defaultValue = 1, min = 0, max = 99, onChange, className, buttonClassName }: NumberStepperProps) {
  const [value, setValue] = useState(defaultValue);
  const dir = useRef(1);
  const cur = useRef(defaultValue);
  const reduce = useReducedMotion();
  const step = (d: number) => {
    const next = Math.min(max, Math.max(min, cur.current + d));
    if (next === cur.current) return;
    cur.current = next;
    dir.current = d;
    setValue(next);
    onChange?.(next);
  };
  const btn = {
    display: "grid",
    placeItems: "center",
    border: 0,
    color: "inherit",
    cursor: "pointer",
    ...(buttonClassName ? {} : { width: 36, height: 36, borderRadius: corner(999), background: FILL2, boxShadow: EDGE }),
  } as const;

  return (
    <div className={className} style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
      <motion.button type="button" aria-label="Decrease" className={buttonClassName} whileTap={{ scale: 0.86 }} transition={SPRING.pop} disabled={value <= min} onClick={() => step(-1)} style={{ ...btn, opacity: value <= min ? 0.4 : 1 }}>
        {bar(false)}
      </motion.button>
      <span
        role="status"
        aria-live="polite"
        style={{ position: "relative", minWidth: "2ch", textAlign: "center", fontVariantNumeric: "tabular-nums", overflow: "hidden", display: "inline-flex", justifyContent: "center" }}
      >
        <AnimatePresence mode="popLayout" initial={false} custom={dir.current}>
          <motion.span
            key={value}
            custom={dir.current}
            initial={reduce ? false : { y: dir.current * 18, opacity: 0, filter: "blur(3px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={reduce ? undefined : { y: dir.current * -18, opacity: 0, filter: "blur(3px)" }}
            transition={FADE_BLUR}
            style={{ display: "inline-block" }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </span>
      <motion.button type="button" aria-label="Increase" className={buttonClassName} whileTap={{ scale: 0.86 }} transition={SPRING.pop} disabled={value >= max} onClick={() => step(1)} style={{ ...btn, opacity: value >= max ? 0.4 : 1 }}>
        {bar(true)}
      </motion.button>
    </div>
  );
}
