import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { useReducedMotion } from "motion/react";

export interface DotFieldProps {
  children?: ReactNode;
  /** Distance between dots, in px. */
  gap?: number;
  /** How far the pointer's push reaches, in px. */
  radius?: number;
  /** 0-2. How hard dots are shoved. */
  strength?: number;
  /** Resting dot radius, in px. */
  size?: number;
  className?: string;
}

/** A grid of dots that shrinks away from the pointer, swelling as it goes, then springs home. Drawn on one canvas, and it sleeps when nothing is moving. */
export function DotField({ children, gap = 24, radius = 120, strength = 1, size = 1.6, className }: DotFieldProps) {
  const box = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = box.current, c = cv.current, ctx = c?.getContext("2d");
    if (!el || !c || !ctx) return;
    let w = 0, h = 0, cols = 0, rows = 0, ox = new Float32Array(0), oy = new Float32Array(0), vx = new Float32Array(0), vy = new Float32Array(0);
    let mx = -1e4, my = -1e4, raf = 0, color = "currentColor";

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const k = j * cols + i, x = gap / 2 + i * gap + ox[k], y = gap / 2 + j * gap + oy[k];
        const near = Math.max(0, 1 - Math.hypot(x - mx, y - my) / radius);
        ctx.globalAlpha = 0.22 + 0.7 * near;
        ctx.beginPath();
        ctx.arc(x, y, size * (1 + 1.4 * near), 0, 6.2832);
        ctx.fill();
      }
    };

    const step = () => {
      let live = false;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const k = j * cols + i, hx = gap / 2 + i * gap, hy = gap / 2 + j * gap;
        const dx = hx - mx, dy = hy - my, d = Math.hypot(dx, dy) || 1;
        const push = d < radius ? (1 - d / radius) ** 2 * 26 * strength : 0;
        vx[k] += ((push * dx) / d - ox[k]) * 0.14; vy[k] += ((push * dy) / d - oy[k]) * 0.14;
        vx[k] *= 0.8; vy[k] *= 0.8;
        ox[k] += vx[k]; oy[k] += vy[k];
        if (Math.abs(vx[k]) + Math.abs(vy[k]) + Math.abs(ox[k]) + Math.abs(oy[k]) > 0.05) live = true;
      }
      draw();
      raf = live || mx > -1e3 ? requestAnimationFrame(step) : 0;
    };
    const wake = () => { if (!raf && !reduce) raf = requestAnimationFrame(step); };

    const size_ = () => {
      const r = el.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; h = r.height; cols = Math.ceil(w / gap); rows = Math.ceil(h / gap);
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ox = new Float32Array(cols * rows); oy = new Float32Array(cols * rows); vx = new Float32Array(cols * rows); vy = new Float32Array(cols * rows);
      color = getComputedStyle(c).color;
      draw();
    };
    const ro = new ResizeObserver(size_);
    ro.observe(el);
    size_();

    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; wake(); };
    const leave = () => { mx = my = -1e4; wake(); };
    const theme = () => { color = getComputedStyle(c).color; draw(); };
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
    window.addEventListener("smoui-theme", theme);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); window.removeEventListener("smoui-theme", theme); };
  }, [gap, radius, strength, size, reduce]);

  return (
    <div ref={box} className={className} style={{ position: "relative", overflow: "hidden" }}>
      <canvas ref={cv} aria-hidden style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", color: "inherit" }} />
      <div style={{ position: "relative" }}>{children}</div>
    </div>
  );
}
