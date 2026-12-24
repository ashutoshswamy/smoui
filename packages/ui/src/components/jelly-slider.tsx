import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from "motion/react";
import { ACCENT, corner, FILL3, INVERSE, ON_INVERSE, SPRING } from "./tokens";

export interface JellySliderProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  /** Text for the value bubble. Defaults to the number. */
  format?: (value: number) => string;
  /** Accessible name. */
  label: string;
  className?: string;
}

const T = 28; // thumb size
const STRETCH = 0.06; // how far past the ends the thumb may be pulled (fraction of the track)
/** Rubber band: past an end the thumb follows at a fraction of the pull, and never farther than STRETCH. */
const band = (f: number) => (f < 0 ? -Math.min(STRETCH, -f * 0.2) : f > 1 ? 1 + Math.min(STRETCH, (f - 1) * 0.2) : f);

/** Slider whose thumb chases the pointer on a spring, squashes with speed, stretches past the ends like rubber and lifts a value bubble. */
export function JellySlider({ value, defaultValue = 40, min = 0, max = 100, step = 1, onChange, format, label, className }: JellySliderProps) {
  const [inner, setInner] = useState(defaultValue);
  const v = value ?? inner;
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState(false);

  const w = useMotionValue(240);
  const p = useMotionValue((v - min) / (max - min));
  // loose while dragging so the thumb trails and overshoots a little, firm when it lands
  const sp = useSpring(p, reduce ? { duration: 0 } : drag ? { stiffness: 520, damping: 30 } : { stiffness: 700, damping: 38 });
  const spd = useSpring(useVelocity(sp), { stiffness: 400, damping: 40 });
  const x = useTransform([sp, w], ([a, b]: number[]) => a * (b - T));
  const fill = useTransform([sp, w], ([a, b]: number[]) => a * (b - T) + T / 2 - b);
  const sx = useTransform(spd, (s) => 1 + Math.min(Math.abs(s) * 0.5, 0.45));
  const sy = useTransform(sx, (s) => 1 / s);
  const lean = useTransform(spd, (s) => Math.max(-14, Math.min(14, s * 18))); // bubble leans into the move

  useEffect(() => {
    p.set((v - min) / (max - min));
  }, [v, min, max, p]);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(() => w.set(el.offsetWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);

  const commit = (n: number) => {
    const c = Math.min(max, Math.max(min, Math.round(n / step) * step));
    if (c === v) return;
    setInner(c);
    onChange?.(c);
  };
  const rest = () => p.set((v - min) / (max - min));
  const fromPointer = (e: React.PointerEvent) => {
    const r = track.current!.getBoundingClientRect();
    const f = (e.clientX - r.left - T / 2) / (r.width - T);
    commit(min + Math.min(1, Math.max(0, f)) * (max - min));
    // follow the raw pointer (smooth between steps, rubber past the ends); the value effect snaps it back on release
    p.set(reduce ? Math.min(1, Math.max(0, f)) : band(f));
  };
  const release = () => {
    setDrag(false);
    rest();
  };

  return (
    <div
      className={className}
      style={{ position: "relative", width: "100%", minWidth: 200, height: 56, paddingTop: 28, touchAction: "none", userSelect: "none", WebkitUserSelect: "none" }}
    >
      <div
        ref={track}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={v}
        aria-valuetext={format ? format(v) : undefined}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDrag(true);
          fromPointer(e);
        }}
        onPointerMove={(e) => drag && fromPointer(e)}
        onPointerUp={release}
        onPointerCancel={release}
        onKeyDown={(e) => {
          const d = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step }[e.key];
          if (d) { e.preventDefault(); commit(v + d); }
          if (e.key === "Home") commit(min);
          if (e.key === "End") commit(max);
        }}
        style={{ position: "relative", height: T, cursor: "grab", display: "flex", alignItems: "center" }}
      >
        <motion.div
          initial={false}
          animate={{ height: drag && !reduce ? 12 : 8 }}
          transition={SPRING.pop}
          style={{ position: "relative", width: "100%", borderRadius: 999, overflow: "hidden", background: FILL3 }}
        >
          <motion.div style={{ position: "absolute", inset: 0, borderRadius: 999, background: ACCENT, x: fill }} />
        </motion.div>
        <motion.div style={{ position: "absolute", left: 0, top: 0, x, width: T, height: T }}>
          <motion.span
            initial={false}
            animate={{ opacity: drag ? 1 : 0, y: drag ? -8 : 8, scale: drag ? 1 : 0.4 }}
            transition={SPRING.pop}
            style={{
              position: "absolute", bottom: "100%", left: "50%", x: "-50%", rotate: reduce ? 0 : lean, minWidth: 40, height: 28, padding: "0 10px", whiteSpace: "nowrap",
              borderRadius: corner(10), display: "grid", placeItems: "center", fontSize: 13, fontWeight: 600,
              fontVariantNumeric: "tabular-nums", background: INVERSE, color: ON_INVERSE,
              transformOrigin: "50% 100%", pointerEvents: "none",
            }}
          >
            {format ? format(v) : v}
          </motion.span>
          <motion.span
            initial={false}
            animate={{ scale: drag && !reduce ? 1.18 : 1 }}
            transition={SPRING.pop}
            style={{ display: "block" }}
          >
            <motion.span
              style={{ display: "block", width: T, height: T, borderRadius: 999, background: INVERSE, scaleX: reduce ? 1 : sx, scaleY: reduce ? 1 : sy }}
            />
          </motion.span>
        </motion.div>
      </div>
    </div>
  );
}
