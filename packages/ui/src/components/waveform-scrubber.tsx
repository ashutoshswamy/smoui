import { useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, FILL3, INVERSE, ON_INVERSE, RING, SPRING } from "./tokens";

export interface WaveformScrubberProps {
  /** Seconds. */
  duration: number;
  /** Playhead in seconds. */
  value?: number;
  defaultValue?: number;
  /** Fires while you drag and on every key press. */
  onChange?: (seconds: number) => void;
  /** Bar heights from 0 to 1. Left out, a stable placeholder shape is drawn. */
  peaks?: number[];
  /** Accessible name. */
  label?: string;
  height?: number;
  className?: string;
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const BARS = 72;
const shape = (n: number) => Array.from({ length: n }, (_, i) => 0.2 + 0.8 * Math.abs(Math.sin(i * 0.37) * Math.cos(i * 0.113 + 1) * 0.7 + Math.sin(i * 1.7) * 0.3));

/** Audio seek bar drawn as a waveform. The played part fills with the accent, hovering previews a time, dragging scrubs, and arrow keys step five seconds. */
export function WaveformScrubber({ duration, value, defaultValue = 0, onChange, peaks, label = "Seek", height = 56, className }: WaveformScrubberProps) {
  const reduce = useReducedMotion();
  const [inner, setInner] = useState(defaultValue);
  const at = Math.min(Math.max(value ?? inner, 0), duration);
  const [hover, setHover] = useState<number | null>(null);
  const [drag, setDrag] = useState(false);
  const [key, setKey] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const bars = useMemo(() => (peaks?.length ? peaks : shape(BARS)), [peaks]);
  const pct = duration ? at / duration : 0;

  const seek = (s: number) => { const v = Math.min(Math.max(s, 0), duration); if (value === undefined) setInner(v); onChange?.(v); };
  const frac = (x: number) => { const r = box.current!.getBoundingClientRect(); return Math.min(Math.max((x - r.left) / r.width, 0), 1); };
  const bubbleAt = drag ? pct : hover;

  return (
    <div className={className} style={{ display: "grid", gap: 8, width: "100%", minWidth: 240 }}>
      <div
        ref={box}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={Math.round(duration)}
        aria-valuenow={Math.round(at)}
        aria-valuetext={`${clock(at)} of ${clock(duration)}`}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDrag(true); seek(frac(e.clientX) * duration); }}
        onPointerMove={(e) => { const f = frac(e.clientX); setHover(f); if (drag) seek(f * duration); }}
        onPointerUp={() => setDrag(false)}
        onPointerCancel={() => setDrag(false)}
        onPointerLeave={() => setHover(null)}
        onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setKey(true); }}
        onBlur={() => setKey(false)}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 15 : 5;
          if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); seek(at + step); }
          if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); seek(at - step); }
          if (e.key === "Home") { e.preventDefault(); seek(0); }
          if (e.key === "End") { e.preventDefault(); seek(duration); }
        }}
        style={{ position: "relative", height, borderRadius: corner(12), cursor: "pointer", touchAction: "none", outline: "none", boxShadow: RING(key) }}
      >
        {[FILL3, ACCENT].map((color, layer) => (
          <div
            key={layer}
            aria-hidden
            style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", gap: 2, pointerEvents: "none", ...(layer ? { clipPath: `inset(0 ${(1 - pct) * 100}% 0 0)` } : {}) }}
          >
            {bars.map((p, i) => (
              <motion.span
                key={i}
                initial={reduce ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={reduce ? { duration: 0 } : { ...SPRING.settle, delay: Math.min(i * 0.008, 0.5) }}
                style={{ flex: 1, minWidth: 1, height: `${Math.max(p, 0.08) * 100}%`, borderRadius: 2, background: color, transformOrigin: "center" }}
              />
            ))}
          </div>
        ))}
        {bubbleAt !== null && (
          <>
            <span aria-hidden style={{ position: "absolute", top: 0, bottom: 0, left: `${bubbleAt * 100}%`, width: 2, marginLeft: -1, borderRadius: 1, background: INVERSE, opacity: 0.5, pointerEvents: "none" }} />
            <span aria-hidden style={{ position: "absolute", bottom: "calc(100% + 6px)", left: `${bubbleAt * 100}%`, transform: "translateX(-50%)", padding: "3px 8px", borderRadius: corner(8), background: INVERSE, color: ON_INVERSE, fontSize: 12, fontWeight: 600, fontVariantNumeric: "tabular-nums", pointerEvents: "none", whiteSpace: "nowrap" }}>{clock(bubbleAt * duration)}</span>
          </>
        )}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontVariantNumeric: "tabular-nums", opacity: 0.65 }}>
        <span>{clock(at)}</span>
        <span>-{clock(duration - at)}</span>
      </div>
    </div>
  );
}
