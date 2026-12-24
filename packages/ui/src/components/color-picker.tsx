import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { corner, EDGE, FILL1, FILL2, MONO, SPRING } from "./tokens";

export interface ColorPickerProps {
  value?: string;
  defaultValue?: string;
  onChange?: (hex: string) => void;
  /** Swatches shown under the picker. */
  swatches?: string[];
  className?: string;
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
function hsv2hex(h: number, s: number, v: number) {
  const f = (n: number) => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); };
  return "#" + [f(5), f(3), f(1)].map((x) => Math.round(x * 255).toString(16).padStart(2, "0")).join("");
}
function hex2hsv(hex: string): [number, number, number] | null {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const n = parseInt(m[1], 16), r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), d = mx - Math.min(r, g, b);
  const h = d === 0 ? 0 : mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, mx === 0 ? 0 : d / mx, mx];
}

const W = 260, H = 160;

/** Saturation/brightness field and hue strip with jelly thumbs that chase the pointer on springs. Edit the hex, pick a swatch, or use the arrow keys. */
export function ColorPicker({ value, defaultValue = "#5b6cff", onChange, swatches = ["#ff4d6d", "#ff9f0a", "#ffd23f", "#34d17a", "#3ec9ff", "#5b6cff", "#c69bff", "#ff6ad5"], className }: ColorPickerProps) {
  const start = hex2hsv(value ?? defaultValue) ?? [230, 0.64, 1];
  const [hsv, setHsv] = useState<[number, number, number]>(start);
  const [text, setText] = useState((value ?? defaultValue).toLowerCase());
  const field = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const drag = useRef<"sv" | "h" | null>(null);
  const sx = useSpring(useMotionValue(start[1] * W), { stiffness: 900, damping: 50 });
  const sy = useSpring(useMotionValue((1 - start[2]) * H), { stiffness: 900, damping: 50 });
  const hx = useSpring(useMotionValue((start[0] / 360) * W), { stiffness: 900, damping: 50 });
  const hex = hsv2hex(...hsv);

  const commit = (n: [number, number, number], jump = false) => {
    setHsv(n);
    const h = hsv2hex(...n);
    setText(h);
    sx.set(n[1] * W); sy.set((1 - n[2]) * H); hx.set((n[0] / 360) * W);
    if (jump) { sx.jump(n[1] * W); sy.jump((1 - n[2]) * H); hx.jump((n[0] / 360) * W); }
    onChange?.(h);
  };
  useEffect(() => { if (value) { const n = hex2hsv(value); if (n) { setHsv(n); setText(value.toLowerCase()); sx.set(n[1] * W); sy.set((1 - n[2]) * H); hx.set((n[0] / 360) * W); } } }, [value]); // eslint-disable-line react-hooks/exhaustive-deps

  const move = (e: React.PointerEvent) => {
    if (drag.current === "sv" && field.current) {
      const r = field.current.getBoundingClientRect();
      commit([hsv[0], clamp((e.clientX - r.left) / r.width), clamp(1 - (e.clientY - r.top) / r.height)]);
    } else if (drag.current === "h" && strip.current) {
      const r = strip.current.getBoundingClientRect();
      commit([clamp((e.clientX - r.left) / r.width) * 360, hsv[1], hsv[2]]);
    }
  };
  const key = (which: "sv" | "h") => (e: React.KeyboardEvent) => {
    const d = e.shiftKey ? 0.1 : 0.02;
    const k: Record<string, [number, number]> = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
    const m = k[e.key];
    if (!m) return;
    e.preventDefault();
    if (which === "sv") commit([hsv[0], clamp(hsv[1] + m[0] * d), clamp(hsv[2] + m[1] * d)]);
    else commit([clamp(hsv[0] / 360 + m[0] * d) * 360, hsv[1], hsv[2]]);
  };
  const thumb = { position: "absolute", left: 0, top: 0, width: 22, height: 22, marginLeft: -11, marginTop: -11, borderRadius: 999, pointerEvents: "none" } as const;

  return (
    <div className={className} style={{ display: "grid", gap: 14, width: W + 28, padding: 14, borderRadius: corner(26), background: FILL1, boxShadow: EDGE, userSelect: "none" }}>
      <div
        ref={field}
        role="slider"
        tabIndex={0}
        aria-label="Saturation and brightness"
        aria-valuetext={`Saturation ${Math.round(hsv[1] * 100)}%, brightness ${Math.round(hsv[2] * 100)}%`}
        aria-valuenow={Math.round(hsv[2] * 100)}
        onKeyDown={key("sv")}
        onPointerDown={(e) => { drag.current = "sv"; e.currentTarget.setPointerCapture(e.pointerId); move(e); }}
        onPointerMove={move}
        onPointerUp={() => (drag.current = null)}
        style={{ position: "relative", width: W, height: H, borderRadius: corner(16), cursor: "crosshair", touchAction: "none", background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(${hsv[0]} 100% 50%)`, outlineOffset: 3 }}
      >
        <motion.span aria-hidden style={{ ...thumb, x: sx, y: sy, background: hex, boxShadow: "0 0 0 3px #fff, 0 0 0 4px rgba(0,0,0,.25)" }} />
      </div>
      <div
        ref={strip}
        role="slider"
        tabIndex={0}
        aria-label="Hue"
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={Math.round(hsv[0])}
        onKeyDown={key("h")}
        onPointerDown={(e) => { drag.current = "h"; e.currentTarget.setPointerCapture(e.pointerId); move(e); }}
        onPointerMove={move}
        onPointerUp={() => (drag.current = null)}
        style={{ position: "relative", width: W, height: 14, borderRadius: 999, cursor: "pointer", touchAction: "none", background: "linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)", outlineOffset: 3 }}
      >
        <motion.span aria-hidden style={{ ...thumb, top: 7, x: hx, background: `hsl(${hsv[0]} 100% 50%)`, boxShadow: "0 0 0 3px #fff, 0 0 0 4px rgba(0,0,0,.25)" }} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <motion.span aria-hidden animate={{ backgroundColor: hex }} transition={{ duration: 0.15 }} style={{ width: 40, height: 40, borderRadius: corner(14), flexShrink: 0 }} />
        <input
          value={text}
          aria-label="Hex color"
          spellCheck={false}
          onChange={(e) => { setText(e.target.value); const n = hex2hsv(e.target.value); if (n) commit(n); }}
          onBlur={() => setText(hex)}
          style={{ flex: 1, minWidth: 0, height: 40, padding: "0 12px", border: 0, borderRadius: corner(12), background: FILL2, boxShadow: EDGE, color: "inherit", font: "inherit", fontSize: 14, fontFamily: MONO, outline: "none" }}
        />
      </div>
      <div role="group" aria-label="Swatches" style={{ display: "flex", justifyContent: "space-between" }}>
        {swatches.map((s) => (
          <motion.button key={s} type="button" aria-label={s} whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.85 }} transition={SPRING.pop} onClick={() => { const n = hex2hsv(s); if (n) commit(n); }} style={{ width: 24, height: 24, border: 0, borderRadius: corner(999), background: s, cursor: "pointer", padding: 0 }} />
        ))}
      </div>
    </div>
  );
}
