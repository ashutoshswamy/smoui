import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { RollingNumber } from "./rolling-number";
import { ACCENT, FILL1, ON_ACCENT, SPRING, WARNING } from "./tokens";

export interface WaterLevelProps {
  /** Current amount, 0 to `max`. */
  value: number;
  max?: number;
  /** Rounded tank, or a round flask. */
  shape?: "tank" | "circle";
  /** Width in px. A tank is 1.3 times as tall. */
  size?: number;
  /** Unit for the line under the vessel ("L", "gal"). Left out, only the percentage shows. */
  unit?: string;
  /** Share of full (0 to 1) below which the water turns amber. */
  low?: number;
  /** Accessible name. */
  label?: string;
  className?: string;
}

const CREST = 14; // px of wave above the body
const WAVE = "M0 10 Q25 0 50 10 T100 10 T150 10 T200 10 V20 H0Z"; // two periods; sliding it by half is seamless

function Wave({ color, seconds, reverse, still, slosh }: { color: string; seconds: number; reverse?: boolean; still: boolean; slosh?: MotionValue<number> }) {
  return (
    <>
      <motion.div aria-hidden style={{ position: "absolute", left: 0, right: 0, top: -CREST + 1, height: CREST, overflow: "visible", scaleY: slosh ?? 1, transformOrigin: "bottom" }}>
        <motion.svg width="200%" height={CREST} viewBox="0 0 200 20" preserveAspectRatio="none" initial={false} animate={still ? { x: "-10%" } : { x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }} transition={still ? { duration: 0 } : { duration: seconds, ease: "linear", repeat: Infinity }} style={{ display: "block", fill: color }}>
          <path d={WAVE} />
        </motion.svg>
      </motion.div>
      <span aria-hidden style={{ position: "absolute", inset: 0, background: color }} />
    </>
  );
}

/** A vessel that fills with water. Two waves drift past each other, the surface sloshes when the level changes, the percentage rolls and flips to a light ink as the water passes behind it, and the water turns amber when it runs low. */
export function WaterLevel({ value, max = 100, shape = "tank", size = 150, unit, low, label = "Water level", className }: WaterLevelProps) {
  const reduce = useReducedMotion();
  const share = max > 0 ? Math.min(Math.max(value / max, 0), 1) : 0;
  const lv = useMotionValue(share);
  const slosh = useMotionValue(1);
  const y = useTransform(lv, (v) => `calc(${(1 - v) * 100}% + ${(1 - v) * CREST}px)`); // at empty the crest sits below the rim, not a sliver above it
  const counter = useTransform(lv, (v) => `calc(${-(1 - v) * 100}% - ${(1 - v) * CREST}px)`);
  const h = shape === "circle" ? size : Math.round(size * 1.3);
  const color = low !== undefined && share < low ? WARNING : ACCENT;
  const pct = Math.round(share * 100);

  const mounted = useRef(false);
  useEffect(() => {
    if (reduce) { lv.set(share); return; }
    const first = !mounted.current;
    mounted.current = true;
    const move = animate(lv, share, SPRING.calm);
    if (first) return () => move.stop(); // no slosh on the first paint
    slosh.set(2.2);
    const settle = animate(slosh, 1, { type: "spring", stiffness: 90, damping: 7 });
    return () => { move.stop(); settle.stop(); };
  }, [share, reduce]); // eslint-disable-line react-hooks/exhaustive-deps

  const text = (inverse: boolean) => (
    <span style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: inverse ? ON_ACCENT : "inherit", fontSize: size * 0.28, fontWeight: 700, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>
      <span style={{ display: "inline-flex", alignItems: "baseline" }}><RollingNumber value={pct} /><span style={{ fontSize: "0.55em", opacity: 0.7, marginLeft: 2 }}>%</span></span>
    </span>
  );

  return (
    <div className={className} style={{ display: "inline-grid", justifyItems: "center", gap: 10 }}>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={Math.min(Math.max(value, 0), max)}
        aria-valuetext={`${pct} percent${unit ? `, ${value} of ${max} ${unit}` : ""}`}
        style={{ position: "relative", width: size, height: h, borderRadius: shape === "circle" ? "50%" : size * 0.2, background: FILL1, overflow: "hidden", isolation: "isolate" }}
      >
        {text(false)}
        {[{ o: 0.35, s: 7, r: true }, { o: 1, s: 5, r: false }].map(({ o, s, r }, i) => (
          <motion.div key={i} aria-hidden style={{ position: "absolute", inset: 0, y, opacity: o }}>
            <Wave color={color} seconds={s} reverse={r} still={!!reduce} slosh={i ? slosh : undefined} />
          </motion.div>
        ))}
        <motion.div aria-hidden style={{ position: "absolute", inset: 0, y, overflow: "hidden" }}>
          <motion.div style={{ position: "absolute", inset: 0, y: counter }}>{text(true)}</motion.div>
        </motion.div>
      </div>
      {unit && <span style={{ fontSize: 13, fontVariantNumeric: "tabular-nums", opacity: 0.65 }}>{Math.round(value * 10) / 10} of {max} {unit}</span>}
    </div>
  );
}
