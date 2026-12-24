import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { corner, FILL2, SPRING } from "./tokens";

export interface WheelPickerProps {
  items: string[];
  defaultIndex?: number;
  onChange?: (index: number, value: string) => void;
  /** Accessible name. */
  label: string;
  /** Row height in px. */
  itemHeight?: number;
  className?: string;
}

const VISIBLE = 5;

function Row({ y, i, h, text, on, onPick }: { y: MotionValue<number>; i: number; h: number; text: string; on: boolean; onPick: () => void }) {
  const d = useTransform(y, (v) => (i * h + v) / h); // signed distance from center, in rows
  const rotateX = useTransform(d, (v) => Math.max(-70, Math.min(70, v * -26)));
  const scale = useTransform(d, (v) => Math.max(0.7, 1 - Math.abs(v) * 0.12));
  const opacity = useTransform(d, (v) => Math.max(0.18, 1 - Math.abs(v) * 0.38));
  return (
    <motion.li
      role="presentation"
      onClick={onPick}
      style={{ height: h, display: "grid", placeItems: "center", fontSize: 20, fontWeight: on ? 600 : 500, rotateX, scale, opacity, cursor: "pointer", listStyle: "none" }}
    >
      {text}
    </motion.li>
  );
}

/** iOS-style wheel. Drag or flick and it coasts, then snaps to a row; rows tilt and fade away from the center. Arrow keys and the mouse wheel work. */
export function WheelPicker({ items, defaultIndex = 0, onChange, label, itemHeight = 42, className }: WheelPickerProps) {
  const reduce = useReducedMotion();
  const n = items.length;
  const h = itemHeight;
  const y = useMotionValue(-defaultIndex * h);
  const [idx, setIdx] = useState(defaultIndex);
  const last = useRef(defaultIndex);
  const clampI = (i: number) => Math.max(0, Math.min(n - 1, i));

  useMotionValueEvent(y, "change", (v) => {
    const i = clampI(Math.round(-v / h));
    if (i !== last.current) {
      last.current = i;
      setIdx(i);
      onChange?.(i, items[i]);
    }
  });
  const go = (i: number) => animate(y, -clampI(i) * h, reduce ? { duration: 0 } : SPRING.settle);
  useEffect(() => () => y.stop(), [y]);

  return (
    <div
      className={className}
      role="spinbutton"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={n - 1}
      aria-valuenow={idx}
      aria-valuetext={items[idx]}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowDown") { e.preventDefault(); go(idx + 1); }
        if (e.key === "ArrowUp") { e.preventDefault(); go(idx - 1); }
      }}
      onWheel={(e) => { e.preventDefault(); go(idx + Math.sign(e.deltaY)); }}
      style={{ position: "relative", height: h * VISIBLE, width: "100%", minWidth: 140, overflow: "hidden", perspective: 600, touchAction: "none", outlineOffset: 3, userSelect: "none" }}
    >
      <span aria-hidden style={{ position: "absolute", left: 0, right: 0, top: h * 2, height: h, borderRadius: corner(14), background: FILL2, pointerEvents: "none" }} />
      <motion.ul
        drag="y"
        dragConstraints={{ top: -(n - 1) * h, bottom: 0 }}
        dragElastic={0.18}
        dragTransition={{ power: 0.35, timeConstant: 220, bounceStiffness: 260, bounceDamping: 26, modifyTarget: (t: number) => Math.round(t / h) * h }}
        style={{ y, margin: 0, padding: 0, position: "absolute", left: 0, right: 0, top: h * 2, transformStyle: "preserve-3d", cursor: "grab" }}
        whileTap={{ cursor: "grabbing" }}
      >
        {items.map((t, i) => <Row key={t + i} y={y} i={i} h={h} text={t} on={i === idx} onPick={() => go(i)} />)}
      </motion.ul>
    </div>
  );
}
