import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { FILL1 } from "./tokens";

export interface GlassLensProps {
  children: ReactNode;
  /** Magnification at rest. */
  zoom?: number;
  /** Magnification while pressed. */
  zoomPressed?: number;
  /** Lens diameter in px. */
  size?: number;
  className?: string;
}

/** A magnifier that drifts after the cursor like a drop of water. It grows when you enter, zooms further when you press. */
export function GlassLens({ children, zoom = 1.7, zoomPressed = 2.4, size = 150, className }: GlassLensProps) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [dim, setDim] = useState({ w: 320, h: 200 });
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 180, damping: 17 });
  const y = useSpring(my, { stiffness: 180, damping: 17 });
  const z = useSpring(zoom, { stiffness: 300, damping: 22 });
  const on = useSpring(0, { stiffness: 380, damping: 24 });
  const lx = useTransform(x, (v) => v - size / 2);
  const ly = useTransform(y, (v) => v - size / 2);
  const cx = useTransform([x, z], ([v, k]: number[]) => size / 2 - v * k);
  const cy = useTransform([y, z], ([v, k]: number[]) => size / 2 - v * k);
  const scale = useTransform(on, (v) => Math.max(0, v));

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setDim({ w: el.offsetWidth, h: el.offsetHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const move = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <div
      ref={box}
      className={className}
      onPointerEnter={(e) => { if (reduce) return; move(e); x.jump(mx.get()); y.jump(my.get()); on.set(1); }}
      onPointerMove={(e) => !reduce && move(e)}
      onPointerLeave={() => { on.set(0); z.set(zoom); }}
      onPointerDown={() => z.set(zoomPressed)}
      onPointerUp={() => z.set(zoom)}
      style={{ position: "relative", overflow: "hidden", cursor: reduce ? "default" : "none", touchAction: "pan-y" }}
    >
      {children}
      {!reduce && (
        <motion.div
          aria-hidden
          style={{ position: "absolute", left: 0, top: 0, x: lx, y: ly, width: size, height: size, borderRadius: 999, overflow: "hidden", scale, pointerEvents: "none", background: "var(--smoui-surface, Canvas)" }}
        >
          <motion.div style={{ position: "absolute", left: 0, top: 0, width: dim.w, height: dim.h, x: cx, y: cy, scale: z, transformOrigin: "0 0" }}>{children}</motion.div>
          <span style={{ position: "absolute", inset: 0, borderRadius: 999, background: FILL1 }} />
        </motion.div>
      )}
    </div>
  );
}
