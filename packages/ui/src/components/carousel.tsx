import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { corner, EDGE, FILL2, INVERSE, LIFT, ON_INVERSE, SPRING } from "./tokens";
import { Icon } from "./icon";
import { useStretchTrack } from "./stretch";
import { useWidth } from "./size";

export interface CarouselProps {
  items: ReactNode[];
  /** Slide width in px. */
  slideWidth?: number;
  gap?: number;
  onChange?: (index: number) => void;
  className?: string;
}

function Slide({ i, step, sw, W, x, children }: { i: number; step: number; sw: number; W: number; x: MotionValue<number>; children: ReactNode }) {
  const d = useTransform(x, (v) => Math.min(1, Math.abs((i * step + v - (W - sw) / 2) / step)));
  const scale = useTransform(d, (v) => 1 - v * 0.08);
  const opacity = useTransform(d, (v) => 1 - v * 0.5);
  return <motion.div style={{ width: sw, flexShrink: 0, scale, opacity }}>{children}</motion.div>;
}

/** Drag or flick through slides: they coast, then snap to centre on a spring while the ones beside shrink and dim. Arrows, dots and the arrow keys work too. */
export function Carousel({ items, slideWidth = 240, gap = 14, onChange, className }: CarouselProps) {
  const reduce = useReducedMotion();
  const [box, W] = useWidth<HTMLDivElement>(360);
  const x = useMotionValue(0);
  const [idx, setIdx] = useState(0);
  const n = items.length, step = slideWidth + gap;
  const at = (i: number) => (W - slideWidth) / 2 - i * step;
  const dots = useStretchTrack(idx);

  useEffect(() => { x.set(at(idx)); }, [W]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = (i: number, velocity = 0) => {
    const c = Math.max(0, Math.min(n - 1, i));
    setIdx(c);
    onChange?.(c);
    animate(x, at(c), reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 28, velocity });
  };

  return (
    <div className={className} style={{ width: "100%" }}>
      <div
        ref={box}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label={`Slide ${idx + 1} of ${n}`}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(idx + 1); if (e.key === "ArrowLeft") go(idx - 1); }}
        style={{ position: "relative", overflow: "hidden", padding: "8px 0", outline: "none", touchAction: "pan-y" }}
      >
        <motion.div
          drag={reduce ? false : "x"}
          dragConstraints={{ left: at(n - 1), right: at(0) }}
          dragElastic={0.12}
          dragMomentum={false}
          onDragEnd={(_, info) => go(Math.round(((W - slideWidth) / 2 - (x.get() + info.velocity.x * 0.18)) / step), info.velocity.x)}
          style={{ x, display: "flex", gap, cursor: "grab" }}
          whileTap={{ cursor: "grabbing" }}
        >
          {items.map((it, i) => <Slide key={i} i={i} step={step} sw={slideWidth} W={W} x={x}>{it}</Slide>)}
        </motion.div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, marginTop: 14 }}>
        <motion.button type="button" aria-label="Previous slide" disabled={idx === 0} onClick={() => go(idx - 1)} whileTap={{ scale: 0.88 }} transition={SPRING.pop} style={{ display: "grid", placeItems: "center", width: 36, height: 36, border: 0, borderRadius: corner(999), background: FILL2, boxShadow: EDGE, color: "inherit", cursor: "pointer", opacity: idx === 0 ? 0.35 : 1 }}><Icon name="chevronLeft" size={18} strokeWidth={2} /></motion.button>
        <div ref={dots.container} style={{ position: "relative", display: "flex", gap: 8, padding: "0 2px" }}>
          <motion.span aria-hidden style={{ ...dots.style, borderRadius: 999, background: INVERSE }} />
          {items.map((_, i) => <button key={i} ref={dots.item(i)} type="button" aria-label={`Go to slide ${i + 1}`} aria-current={i === idx} onClick={() => go(i)} style={{ position: "relative", width: 8, height: 8, padding: 0, border: 0, borderRadius: 999, background: FILL2, cursor: "pointer" }} />)}
        </div>
        <motion.button type="button" aria-label="Next slide" disabled={idx === n - 1} onClick={() => go(idx + 1)} whileTap={{ scale: 0.88 }} transition={SPRING.pop} style={{ display: "grid", placeItems: "center", width: 36, height: 36, border: 0, borderRadius: corner(999), background: INVERSE, boxShadow: LIFT, color: ON_INVERSE, cursor: "pointer", opacity: idx === n - 1 ? 0.35 : 1 }}><Icon name="chevronRight" size={18} strokeWidth={2} /></motion.button>
      </div>
    </div>
  );
}
