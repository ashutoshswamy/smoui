// Stroke model and ink rendering adapted from the Signature Pad in Kokonut UI (https://kokonutui.com,
// @dorianbaffier, MIT licence). Restyled to smoui tokens; no Tailwind or icon library needed.
import type { KeyboardEvent, PointerEvent } from "react";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { corner, EDGE, FILL2, FILL3 } from "./tokens";

// The pen tip trails the pointer on a spring, which irons out the jitter of a hand on a trackpad.
// Units are px and seconds; the simulation runs at a fixed step.
const STEP = 1 / 240;
const TIP_STIFFNESS = 2600;
const TIP_DAMPING = 78;
// Line width follows speed, like a nib: slow is heavy, fast is light.
const MAX_WIDTH = 3.6;
const MIN_WIDTH = 1.1;
const SPEED_FOR_MIN = 1800;
const WIDTH_EASE = 0.08;
const MIN_GAP = 0.6; // a new point is laid down once the tip has moved this far
const TAPER = 7; // strokes start and end thin, over this many points
const CLEAR_MS = 420;
const INK_LIGHT_THEME = "#1e3a8a"; // ballpoint blue
const INK_DARK_THEME = "#aebcff";

interface Point { x: number; y: number; w: number }
type Stroke = Point[];

const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);

function taperedWidth(stroke: Stroke, i: number, open: boolean) {
  const n = stroke.length;
  const start = Math.min(1, (i + 1) / TAPER);
  const end = open ? 1 : Math.min(1, (n - i) / TAPER);
  return stroke[i].w * (0.35 + 0.65 * Math.min(start, end));
}

/** Adds a quad to the path, wound the same way as `arc`, so one fill unions them. */
function quad(ctx: CanvasRenderingContext2D, pts: number[]) {
  let area = 0;
  for (let k = 0; k < 8; k += 2) {
    const j = (k + 2) % 8;
    area += pts[k] * pts[j + 1] - pts[j] * pts[k + 1];
  }
  const order = area >= 0 ? [0, 2, 4, 6] : [6, 4, 2, 0];
  ctx.moveTo(pts[order[0]], pts[order[0] + 1]);
  for (let k = 1; k < 4; k++) ctx.lineTo(pts[order[k]], pts[order[k] + 1]);
  ctx.closePath();
}

/** Draws points [from, to) of a stroke as rounded segments, filled as one shape so the joins show no seams. */
function paint(ctx: CanvasRenderingContext2D, stroke: Stroke, from: number, to: number, open: boolean) {
  ctx.beginPath();
  for (let i = Math.max(from, 0); i < to; i++) {
    const p = stroke[i];
    const w = stroke.length === 1 && !open ? p.w * 0.8 : taperedWidth(stroke, i, open); // a lone dot gets a little more ink
    if (i > 0) {
      const q = stroke[i - 1];
      const qw = taperedWidth(stroke, i - 1, open);
      const dx = p.x - q.x, dy = p.y - q.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len;
      quad(ctx, [q.x + (nx * qw) / 2, q.y + (ny * qw) / 2, p.x + (nx * w) / 2, p.y + (ny * w) / 2, p.x - (nx * w) / 2, p.y - (ny * w) / 2, q.x - (nx * qw) / 2, q.y - (ny * qw) / 2]);
    }
    ctx.moveTo(p.x + w / 2, p.y);
    ctx.arc(p.x, p.y, w / 2, 0, Math.PI * 2);
  }
  ctx.fill();
}

/** The signature as standalone SVG, one filled outline per stroke, in the light-theme ink so it reads on a white document. */
function toSvg(strokes: Stroke[], width: number, height: number, ink: string) {
  const paths = strokes
    .map((stroke) => {
      if (stroke.length === 1) {
        const [p] = stroke;
        return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(p.w * 0.4).toFixed(2)}"/>`;
      }
      const left: string[] = [], right: string[] = [];
      for (let i = 0; i < stroke.length; i++) {
        const p = stroke[i], q = stroke[Math.max(i - 1, 0)], r = stroke[Math.min(i + 1, stroke.length - 1)];
        const dx = r.x - q.x, dy = r.y - q.y;
        const len = Math.hypot(dx, dy) || 1;
        const w = taperedWidth(stroke, i, false) / 2;
        left.push(`${(p.x - (dy / len) * w).toFixed(1)} ${(p.y + (dx / len) * w).toFixed(1)}`);
        right.push(`${(p.x + (dy / len) * w).toFixed(1)} ${(p.y - (dx / len) * w).toFixed(1)}`);
      }
      return `<path d="M${left.join("L")}L${right.reverse().join("L")}Z"/>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.round(width)} ${Math.round(height)}" fill="${ink}">${paths}</svg>`;
}

export interface SignaturePadHandle {
  undo: () => void;
  redo: () => void;
  clear: () => void;
  /** Standalone SVG, or null when empty. */
  toSvg: () => string | null;
  /** Transparent PNG data URL at 2x, or null when empty. */
  toPng: () => string | null;
}

export interface SignaturePadProps {
  /** Called after each stroke, undo or clear, with the signature as SVG, or null once it is empty. */
  onChange?: (svg: string | null) => void;
  /** Accessible name of the drawing area. */
  label?: string;
  /** Height of the drawing area in px. */
  height?: number;
  /** Ink colour: one colour, or one for light and one for dark surfaces. Also used in the export, where the light one is used. */
  ink?: string | { light: string; dark: string };
  className?: string;
}

/** Signature pad. Undo and redo walk back and forth through strokes, the signature scales with the pad when it is resized, and a ref gives you `clear`, `undo`, `redo`, `toSvg` and `toPng` for forms. The pen tip trails the pointer on a spring, so strokes have the swing of ink, and line width follows speed like a nib. Pressure counts on a stylus. Undo takes back a stroke, Clear lifts the ink off in reverse. Ctrl/Cmd+Z and Backspace work while it has focus. Exports clean SVG. */
export const SignaturePad = forwardRef<SignaturePadHandle, SignaturePadProps>(function SignaturePad({ onChange, label = "Signature", height = 200, ink, className }, ref) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [count, setCount] = useState(0);
  const [drawing, setDrawing] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [redoCount, setRedoCount] = useState(0);
  const reduce = useReducedMotion();

  const sim = useRef({
    strokes: [] as Stroke[], redo: [] as Stroke[], painted: 0, held: false, pressure: 0.5, usesPressure: false,
    targetX: 0, targetY: 0, x: 0, y: 0, vx: 0, vy: 0, width: MAX_WIDTH,
    raf: 0, last: 0, carry: 0, reduceMotion: false, clearing: false, ink: INK_LIGHT_THEME, size: { width: 0, height: 0 },
  });
  const latest = useRef({ onChange });
  latest.current = { onChange };
  sim.current.reduceMotion = !!reduce;
  const inks = typeof ink === "string" ? { light: ink, dark: ink } : { light: ink?.light ?? INK_LIGHT_THEME, dark: ink?.dark ?? INK_DARK_THEME };
  const inkRef = useRef(inks);
  inkRef.current = inks;

  /** Ink follows the text colour: dark ink on a light surface, light ink on a dark one. */
  const inkNow = () => {
    const m = wrapRef.current ? getComputedStyle(wrapRef.current).color.match(/[\d.]+/g) : null;
    if (!m) return inkRef.current.light;
    const [r, g, b] = m.map(Number);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b > 140 ? inkRef.current.dark : inkRef.current.light;
  };
  const context = useCallback(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) ctx.fillStyle = sim.current.ink;
    return ctx ?? null;
  }, []);

  /** Repaints every stroke, or only the first `fraction` of all the ink. */
  const redraw = useCallback((fraction = 1) => {
    const ctx = context();
    const s = sim.current;
    if (!ctx) return;
    ctx.clearRect(0, 0, s.size.width, s.size.height);
    const total = s.strokes.reduce((sum, st) => sum + st.length, 0);
    let budget = Math.round(total * fraction);
    for (let k = 0; k < s.strokes.length && budget > 0; k++) {
      const stroke = s.strokes[k];
      paint(ctx, stroke, 0, Math.min(stroke.length, budget), s.held && k === s.strokes.length - 1);
      budget -= stroke.length;
    }
  }, [context]);

  const emit = useCallback(() => {
    const s = sim.current;
    setCount(s.strokes.length);
    setRedoCount(s.redo.length);
    latest.current.onChange?.(s.strokes.length ? toSvg(s.strokes, s.size.width, s.size.height, inkRef.current.light) : null);
  }, []);

  // Size the canvas to its box at the screen's pixel density, and re-ink when the theme flips.
  useEffect(() => {
    const wrap = wrapRef.current, canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const s = sim.current;
    const fit = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const { width: pw, height: ph } = s.size;
      s.size = { width: rect.width, height: rect.height };
      // Resized: carry the signature along instead of leaving it stranded at its old coordinates.
      if (pw && ph && (pw !== rect.width || ph !== rect.height)) {
        const sx = rect.width / pw, sy = rect.height / ph, sw = (sx + sy) / 2;
        for (const st of [...s.strokes, ...s.redo]) for (const pt of st) { pt.x *= sx; pt.y *= sy; pt.w *= sw; }
      }
      s.ink = inkNow();
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
      redraw();
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    const mo = new MutationObserver(fit);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    scheme.addEventListener("change", fit);
    return () => { ro.disconnect(); mo.disconnect(); scheme.removeEventListener("change", fit); cancelAnimationFrame(s.raf); s.raf = 0; };
  }, [redraw]); // eslint-disable-line react-hooks/exhaustive-deps

  // One step of the pen: the tip springs towards the pointer and lays down a point once it has travelled far enough, sized by speed.
  const stepPen = useCallback(() => {
    const s = sim.current;
    s.vx += ((s.targetX - s.x) * TIP_STIFFNESS - s.vx * TIP_DAMPING) * STEP;
    s.vy += ((s.targetY - s.y) * TIP_STIFFNESS - s.vy * TIP_DAMPING) * STEP;
    s.x += s.vx * STEP;
    s.y += s.vy * STEP;
    const speed = Math.hypot(s.vx, s.vy);
    const pressure = s.usesPressure ? 0.45 + s.pressure * 0.9 : 1;
    const goal = (MAX_WIDTH - (MAX_WIDTH - MIN_WIDTH) * clamp(speed / SPEED_FOR_MIN, 0, 1)) * pressure;
    s.width += (goal - s.width) * WIDTH_EASE;
    const stroke = s.strokes.at(-1), prev = stroke?.at(-1);
    if (stroke && prev && Math.hypot(s.x - prev.x, s.y - prev.y) >= MIN_GAP) stroke.push({ x: s.x, y: s.y, w: s.width });
    return speed;
  }, []);

  const stopSettling = useCallback(() => {
    const s = sim.current;
    if (!s.raf) return false;
    cancelAnimationFrame(s.raf);
    s.raf = 0; s.last = 0; s.carry = 0;
    return true;
  }, []);

  const tick = useCallback((now: number) => {
    const s = sim.current;
    s.raf = 0;
    s.carry += s.last ? Math.min((now - s.last) / 1000, 0.05) : STEP;
    s.last = now;
    let speed = 0;
    while (s.carry >= STEP) { speed = stepPen(); s.carry -= STEP; }
    const ctx = context(), stroke = s.strokes.at(-1);
    if (ctx && stroke) {
      paint(ctx, stroke, s.painted - 1, stroke.length, true); // only the new ink; the point before it is repainted to join up
      s.painted = stroke.length;
    }
    const caughtUp = Math.hypot(s.targetX - s.x, s.targetY - s.y) < 0.3 && speed < 5;
    if (s.held || !caughtUp) { s.raf = requestAnimationFrame(tick); return; }
    // The pen has lifted and caught up: close the stroke with its tail taper and report the signature.
    s.last = 0;
    redraw();
    emit();
  }, [context, emit, redraw, stepPen]);

  const local = (e: PointerEvent) => {
    const r = wrapRef.current?.getBoundingClientRect();
    return r ? { x: e.clientX - r.left, y: e.clientY - r.top } : { x: 0, y: 0 };
  };
  const down = (e: PointerEvent<HTMLCanvasElement>) => {
    const s = sim.current;
    if (clearing || (e.pointerType === "mouse" && e.button !== 0)) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    if (stopSettling()) emit(); // still settling the last stroke: finish it at once
    const p = local(e);
    s.held = true;
    s.usesPressure = e.pointerType === "pen";
    s.pressure = e.pressure || 0.5;
    s.x = s.targetX = p.x; s.y = s.targetY = p.y; s.vx = s.vy = 0; s.width = MAX_WIDTH;
    s.redo = [];
    s.strokes.push([{ x: p.x, y: p.y, w: MAX_WIDTH }]);
    s.painted = 0;
    redraw();
    setDrawing(true);
    s.raf = requestAnimationFrame(tick);
  };
  const move = (e: PointerEvent<HTMLCanvasElement>) => {
    const s = sim.current;
    if (!s.held) return;
    const p = local(e);
    s.targetX = p.x; s.targetY = p.y;
    if (s.usesPressure) s.pressure = e.pressure;
    if (s.reduceMotion) { s.x = p.x; s.y = p.y; s.vx = s.vy = 0; } // no trailing tip: the ink goes exactly where the pointer is
  };
  const up = () => {
    const s = sim.current;
    if (!s.held) return;
    s.held = false;
    setDrawing(false);
    if (!s.raf) s.raf = requestAnimationFrame(tick);
  };

  const undo = useCallback(() => {
    const s = sim.current;
    if (s.held || s.clearing || !s.strokes.length) return;
    stopSettling(); // otherwise the settling pen would keep inking the stroke before it
    s.redo.push(s.strokes.pop()!);
    redraw();
    emit();
  }, [emit, redraw, stopSettling]);

  const redo = useCallback(() => {
    const s = sim.current;
    if (s.held || s.clearing || !s.redo.length) return;
    s.strokes.push(s.redo.pop()!);
    redraw();
    emit();
  }, [emit, redraw]);

  // The ink lifts off in the reverse of the order it went down.
  const clear = useCallback(() => {
    const s = sim.current;
    if (s.held || s.clearing || !s.strokes.length) return;
    stopSettling();
    const done = () => { s.strokes = []; s.redo = []; s.clearing = false; redraw(); setClearing(false); emit(); };
    if (s.reduceMotion) { done(); return; }
    s.clearing = true;
    setClearing(true);
    const start = performance.now();
    const frame = (now: number) => {
      const t = clamp((now - start) / CLEAR_MS, 0, 1);
      redraw(1 - (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2));
      if (t < 1) s.raf = requestAnimationFrame(frame);
      else { s.raf = 0; done(); }
    };
    s.raf = requestAnimationFrame(frame);
  }, [emit, redraw, stopSettling]);

  useImperativeHandle(ref, () => ({
    undo, redo, clear,
    toSvg: () => { const s = sim.current; return s.strokes.length ? toSvg(s.strokes, s.size.width, s.size.height, inkRef.current.light) : null; },
    toPng: () => {
      const s = sim.current;
      if (!s.strokes.length) return null;
      const c = document.createElement("canvas");
      c.width = Math.round(s.size.width * 2); c.height = Math.round(s.size.height * 2);
      const ctx = c.getContext("2d")!;
      ctx.scale(2, 2);
      ctx.fillStyle = inkRef.current.light;
      s.strokes.forEach((st) => paint(ctx, st, 0, st.length, false));
      return c.toDataURL("image/png");
    },
  }), [undo, redo, clear]);

  const keys = (e: KeyboardEvent<HTMLDivElement>) => {
    const mod = e.metaKey || e.ctrlKey, k = e.key.toLowerCase();
    if (k === "z" && mod && e.shiftKey) { e.preventDefault(); redo(); }
    else if (k === "y" && mod) { e.preventDefault(); redo(); }
    else if (k === "z" && mod) { e.preventDefault(); undo(); }
    else if (e.key === "Backspace" || e.key === "Delete") { e.preventDefault(); clear(); }
  };

  const empty = count === 0 && !drawing;
  const btn = { border: 0, borderRadius: corner(999), background: FILL2, boxShadow: EDGE, color: "inherit", font: "inherit", fontSize: 13, fontWeight: 600, padding: "6px 14px", cursor: "pointer", transition: "opacity .15s" } as const;
  return (
    // keyboard shortcuts for undo and clear while the pad has focus
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div className={className} onKeyDown={keys} style={{ width: "100%", maxWidth: 380, borderRadius: corner(24), background: FILL2, boxShadow: EDGE, overflow: "hidden", userSelect: "none" }}>
      <div ref={wrapRef} style={{ position: "relative", height }}>
        {/* the line to sign on */}
        <div aria-hidden style={{ position: "absolute", left: 24, right: 24, bottom: 48, display: "flex", alignItems: "flex-end", gap: 8, paddingBottom: 6, pointerEvents: "none" }}>
          <span style={{ fontSize: 14, opacity: empty ? 0.4 : 0, filter: empty ? "none" : "blur(2px)", transition: "opacity .2s, filter .2s" }}>Sign here</span>
          <span style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 2, borderRadius: 2, background: FILL3 }} />
        </div>
        <canvas
          ref={canvasRef}
          role="img"
          tabIndex={0}
          aria-label={`${label}${count ? `, ${count} stroke${count === 1 ? "" : "s"}` : ", empty"}. Draw with a pointer. Backspace clears, Control Z undoes, Control Shift Z redoes.`}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onLostPointerCapture={up}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", cursor: "crosshair", touchAction: "none" }}
        />
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "10px 16px 14px" }}>
        <p aria-live="polite" style={{ margin: 0, fontSize: 13, opacity: 0.6, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{count ? "Signed" : "Draw your signature"}</p>
        <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
          <button type="button" onClick={undo} disabled={!count || clearing} style={{ ...btn, opacity: !count || clearing ? 0.4 : 1, cursor: !count || clearing ? "default" : "pointer" }}>Undo</button>
          <button type="button" onClick={redo} disabled={!redoCount || clearing} style={{ ...btn, opacity: !redoCount || clearing ? 0.4 : 1, cursor: !redoCount || clearing ? "default" : "pointer" }}>Redo</button>
          <button type="button" onClick={clear} disabled={!count || clearing} style={{ ...btn, opacity: !count || clearing ? 0.4 : 1, cursor: !count || clearing ? "default" : "pointer" }}>Clear</button>
        </div>
      </div>
    </div>
  );
});
