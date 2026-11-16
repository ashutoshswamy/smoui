import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

export interface StarfieldProps {
  count?: number;
  /** Drift speed multiplier. 0 holds the stars still and keeps only the twinkle. */
  speed?: number;
  /** How far the field leans away from the pointer, in px. */
  parallax?: number;
  height?: number | string;
  className?: string;
}

interface Star { x: number; y: number; z: number; tw: number; ph: number }

/** A field of stars on a canvas. Near stars drift faster and lean further from the pointer than far ones, each twinkles on its own beat, and it uses the text color so it follows the theme. It stops drawing off-screen and draws one still frame under reduced motion. */
export function Starfield({ count = 140, speed = 1, parallax = 24, height = 280, className }: StarfieldProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    let w = 0, h = 0, raf = 0, visible = true, last = performance.now();
    let tx = 0, ty = 0, px = 0, py = 0;
    const stars: Star[] = Array.from({ length: count }, (_, i) => ({ x: Math.random(), y: Math.random(), z: 0.2 + 0.8 * ((i * 0.618) % 1), tw: 0.6 + Math.random() * 1.6, ph: Math.random() * 6.28 }));
    const size = () => {
      const r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      px += (tx - px) * 0.06; py += (ty - py) * 0.06;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = getComputedStyle(cv).color;
      for (const s of stars) {
        if (!reduce) { s.x -= dt * 0.012 * speed * s.z; if (s.x < 0) s.x += 1; }
        const a = reduce ? 0.7 * s.z : (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(now / 1000 * s.tw + s.ph))) * s.z;
        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.arc(s.x * w + px * s.z, s.y * h + py * s.z, 0.5 + s.z * 1.1, 0, 6.283);
        ctx.fill();
      }
    };
    const loop = (now: number) => { if (visible) draw(now); raf = requestAnimationFrame(loop); };
    const move = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); tx = -((e.clientX - r.left) / r.width - 0.5) * parallax; ty = -((e.clientY - r.top) / r.height - 0.5) * parallax; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    const ro = new ResizeObserver(() => { size(); if (reduce) draw(performance.now()); });
    size(); io.observe(cv); ro.observe(cv);
    if (reduce) draw(performance.now()); else { raf = requestAnimationFrame(loop); window.addEventListener("pointermove", move); }
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); window.removeEventListener("pointermove", move); };
  }, [count, speed, parallax, reduce]);

  return <canvas ref={ref} aria-hidden className={className} style={{ display: "block", width: "100%", height, color: "inherit" }} />;
}
