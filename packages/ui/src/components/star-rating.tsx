import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, SPRING } from "./tokens";
import { ICONS } from "./icons";

export interface StarRatingProps {
  count?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** Star size in px. */
  size?: number;
  className?: string;
}


/** Hover previews, click sets. Stars pop in a wave from the first to the one you picked. */
export function StarRating({ count = 5, defaultValue = 0, onChange, size = 28, className }: StarRatingProps) {
  const [value, setValue] = useState(defaultValue);
  const [hover, setHover] = useState(0);
  const [wave, setWave] = useState(0);
  const reduce = useReducedMotion();
  const shown = hover || value;

  return (
    <div
      className={className}
      role="radiogroup"
      aria-label="Rating"
      style={{ display: "inline-flex", gap: 4 }}
      onPointerLeave={() => setHover(0)}
    >
      {Array.from({ length: count }, (_, i) => {
        const n = i + 1;
        const lit = n <= shown;
        return (
          <motion.button
            key={`${n}-${wave}`}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            onPointerEnter={() => setHover(n)}
            onFocus={() => setHover(n)}
            onBlur={() => setHover(0)}
            onClick={() => {
              setValue(n);
              setWave((w) => w + 1);
              onChange?.(n);
            }}
            whileTap={{ scale: 0.8 }}
            initial={false}
            animate={{ scale: hover === n ? 1.18 : 1, rotate: hover === n ? -8 : 0 }}
            transition={SPRING.pop}
            style={{ border: 0, background: "none", padding: 0, cursor: "pointer", color: "inherit", display: "grid" }}
          >
            <motion.svg
              width={size}
              height={size}
              viewBox="0 0 24 24"
              aria-hidden
              initial={false}
              animate={reduce || !wave || n > value ? { scale: 1 } : { scale: [1, 1.3, 1] }}
              transition={{ duration: 0.4, delay: i * 0.05, ease: "easeOut" }}
            >
              <path
                d={ICONS.star[0].d}
                strokeWidth="1.5"
                strokeLinejoin="round"
                style={{
                  fill: lit ? ACCENT : "transparent",
                  stroke: lit ? ACCENT : "currentColor",
                  strokeOpacity: lit ? 1 : 0.35,
                  transition: "fill .15s, stroke .15s",
                }}
              />
            </motion.svg>
          </motion.button>
        );
      })}
    </div>
  );
}
