import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export interface ScratchRevealProps {
  /** What is underneath. It is in the page the whole time, so screen readers can read it. */
  children: ReactNode;
  /** Text printed on the cover. */
  label?: string;
  /** Two colours for the foil. */
  colors?: [string, string];
  /** Share of the foil that must be scratched away to clear the rest, 0 to 1. */
  threshold?: number;
  /** Brush width in px. */
  brush?: number;
  onReveal?: () => void;
  className?: string;
}

/** Scratch-off foil. Rub the cover away with a finger or pointer; once enough is gone the rest dissolves. Focus it and press Enter or Space to reveal without scratching. */
export function ScratchReveal({ children, label = "Scratch to reveal", colors = ["#b9bfd0", "#7e86a0"], threshold = 0.55, brush = 36, onReveal, className }: ScratchRevealProps) {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const checked = useRef(0);
  const size = useRef({ w: 0, h: 0 });

  const open = () => { if (done) return; setDone(true); onReveal?.(); };

  useEffect(() => {
    const w = wrap.current, c = canvas.current;
    if (!w || !c) return;
    const paint = () => {
      const r = w.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      size.current = { w: r.width, h: r.height };
      c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr);
      const ctx = c.getContext("2d")!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const g = ctx.createLinearGradient(0, 0, r.width, r.height);
      g.addColorStop(0, colors[0]); g.addColorStop(1, colors[1]);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = g; ctx.fillRect(0, 0, r.width, r.height);
      // fine speckle so the foil reads as a surface, not a flat fill
      for (let i = 0; i < r.width * r.height / 40; i++) { ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.12})`; ctx.fillRect(Math.random() * r.width, Math.random() * r.height, 1.5, 1.5); }
      ctx.fillStyle = "rgba(20,24,40,0.55)"; ctx.font = `600 15px ${getComputedStyle(c).fontFamily}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(label, r.width / 2, r.height / 2);
    };
    paint();
    const ro = new ResizeObserver(() => { if (!checked.current) paint(); });
    ro.observe(w);
    return () => ro.disconnect();
  }, [label, colors[0], colors[1]]); // eslint-disable-line react-hooks/exhaustive-deps

  const measure = () => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const { data } = ctx.getImageData(0, 0, c.width, c.height);
    let clear = 0, total = 0;
    for (let i = 3; i < data.length; i += 16) { total++; if (data[i] < 128) clear++; } // every 4th pixel
    if (clear / total >= threshold) open();
  };
  const draw = (e: React.PointerEvent) => {
    const c = canvas.current;
    if (!c || done) return;
    const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const ctx = c.getContext("2d")!;
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = brush; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(last.current?.x ?? x, last.current?.y ?? y); ctx.lineTo(x, y); ctx.stroke();
    last.current = { x, y };
    const now = performance.now();
    if (now - checked.current > 220) { checked.current = now; measure(); }
  };

  return (
    <div ref={wrap} className={className} style={{ position: "relative", overflow: "hidden", isolation: "isolate" }}>
      {children}
      <motion.canvas
        ref={canvas}
        role="button"
        tabIndex={done ? -1 : 0}
        aria-label={`${label}. Press Enter to reveal.`}
        aria-hidden={done}
        animate={{ opacity: done ? 0 : 1 }}
        transition={{ duration: reduce ? 0 : 0.5 }}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); last.current = null; draw(e); }}
        onPointerMove={(e) => e.buttons && draw(e)}
        onPointerUp={() => { last.current = null; measure(); }}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } }}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", touchAction: "none", cursor: done ? "default" : "crosshair", pointerEvents: done ? "none" : "auto", borderRadius: "inherit", zIndex: 1 }}
      />
    </div>
  );
}
