import type { ReactNode } from "react";
import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { corner, FILL2, INVERSE, ON_INVERSE, SPRING } from "./tokens";

export interface DockItem {
  label: string;
  icon: ReactNode;
  onClick?: () => void;
}

export interface DockProps {
  items: DockItem[];
  /** Resting icon size in px. */
  size?: number;
  /** Magnified icon size in px. */
  magnify?: number;
  className?: string;
}

/** Icon row that swells around the cursor, like a dock. */
export function Dock({ items, size = 48, magnify = 84, className }: DockProps) {
  const mouseX = useMotionValue(Infinity);
  const reduce = useReducedMotion();
  return (
    <div
      className={className}
      role="toolbar"
      style={{ display: "flex", alignItems: "flex-end", gap: 10, padding: 10, height: size + 20 }}
      onPointerMove={(e) => !reduce && mouseX.set(e.clientX)}
      onPointerLeave={() => mouseX.set(Infinity)}
    >
      {items.map((item) => (
        <DockIcon key={item.label} item={item} mouseX={mouseX} size={size} magnify={magnify} reduce={!!reduce} />
      ))}
    </div>
  );
}

function DockIcon({
  item,
  mouseX,
  size,
  magnify,
  reduce,
}: {
  item: DockItem;
  mouseX: MotionValue<number>;
  size: number;
  magnify: number;
  reduce: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [tip, setTip] = useState(false);
  const distance = useTransform(mouseX, (v) => {
    const r = ref.current?.getBoundingClientRect();
    return r ? v - (r.x + r.width / 2) : Infinity;
  });
  const width = useSpring(useTransform(distance, [-140, 0, 140], [size, magnify, size]), {
    stiffness: 320,
    damping: 24,
    mass: 0.4,
  });

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={item.label}
      onClick={item.onClick}
      whileTap={{ scale: 0.92 }}
      transition={SPRING.pop}
      onPointerEnter={() => setTip(true)}
      onPointerLeave={() => setTip(false)}
      onFocus={() => setTip(true)}
      onBlur={() => setTip(false)}
      style={{
        width: reduce ? size : width,
        aspectRatio: "1",
        position: "relative",
        display: "grid",
        placeItems: "center",
        borderRadius: "30%",
        border: 0,
        background: FILL2,
        color: "inherit",
        cursor: "pointer",
      }}
    >
      <span style={{ display: "grid", placeItems: "center", transform: "scale(1.2)" }}>{item.icon}</span>
      <motion.span
        aria-hidden
        initial={false}
        animate={{ opacity: tip ? 1 : 0, y: tip ? -8 : 2, scale: tip ? 1 : 0.8 }}
        transition={SPRING.fade}
        style={{
          position: "absolute",
          bottom: "100%",
          left: "50%",
          x: "-50%",
          whiteSpace: "nowrap",
          fontSize: 12,
          fontWeight: 500,
          padding: "5px 9px",
          borderRadius: corner(9),
          background: INVERSE,
          color: ON_INVERSE,
          pointerEvents: "none",
        }}
      >
        {item.label}
      </motion.span>
    </motion.button>
  );
}
