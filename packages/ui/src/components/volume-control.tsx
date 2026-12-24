import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { ACCENT, corner, EDGE, FILL2, FILL3, RING, SPRING } from "./tokens";

export interface VolumeControlProps {
  /** 0 to 1. */
  value?: number;
  defaultValue?: number;
  onChange?: (volume: number) => void;
  /** Fires when the mute button flips. */
  onMuteChange?: (muted: boolean) => void;
  className?: string;
}

/** Speaker button and a volume track. Dragging or arrow keys set the level, the speaker icon follows it, and the button mutes and brings the old level back. */
export function VolumeControl({ value, defaultValue = 0.7, onChange, onMuteChange, className }: VolumeControlProps) {
  const reduce = useReducedMotion();
  const [inner, setInner] = useState(defaultValue);
  const [muted, setMuted] = useState(false);
  const [drag, setDrag] = useState(false);
  const [key, setKey] = useState<string | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const level = Math.min(Math.max(value ?? inner, 0), 1);
  const shown = muted ? 0 : level;

  const set = (v: number) => {
    const next = Math.round(Math.min(Math.max(v, 0), 1) * 100) / 100;
    if (value === undefined) setInner(next);
    if (muted && next > 0) { setMuted(false); onMuteChange?.(false); }
    onChange?.(next);
  };
  const frac = (x: number) => { const r = track.current!.getBoundingClientRect(); return (x - r.left) / r.width; };
  const flip = () => {
    if (!muted && level === 0) { set(0.5); return; }
    setMuted(!muted); onMuteChange?.(!muted);
  };
  const kb = (k: string) => ({
    onFocus: (e: React.FocusEvent<HTMLElement>) => { if (e.currentTarget.matches(":focus-visible")) setKey(k); },
    onBlur: () => setKey(null),
  });

  return (
    <div className={className} style={{ display: "inline-flex", alignItems: "center", gap: 6, minWidth: 200, height: 48, padding: "0 16px 0 6px", borderRadius: corner(999), background: FILL2, boxShadow: EDGE }}>
      <motion.button
        type="button"
        aria-label={shown === 0 ? "Unmute" : "Mute"}
        aria-pressed={shown === 0}
        onClick={flip}
        whileTap={{ scale: 0.88 }}
        transition={SPRING.pop}
        {...kb("m")}
        style={{ display: "grid", placeItems: "center", width: 36, height: 36, border: 0, borderRadius: 999, background: "none", color: "inherit", cursor: "pointer", padding: 0 }}
      >
        <Icon name={shown === 0 ? "speakerXMark" : "speakerWave"} size={20} />
      </motion.button>
      <div
        ref={track}
        role="slider"
        tabIndex={0}
        aria-label="Volume"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(shown * 100)}
        aria-valuetext={`${Math.round(shown * 100)} percent`}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDrag(true); set(frac(e.clientX)); }}
        onPointerMove={(e) => { if (drag) set(frac(e.clientX)); }}
        onPointerUp={() => setDrag(false)}
        onPointerCancel={() => setDrag(false)}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 0.2 : 0.05;
          if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); set(shown + step); }
          if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); set(shown - step); }
          if (e.key === "Home") { e.preventDefault(); set(0); }
          if (e.key === "End") { e.preventDefault(); set(1); }
        }}
        {...kb("s")}
        style={{ position: "relative", flex: 1, height: 36, display: "flex", alignItems: "center", cursor: "pointer", touchAction: "none", outline: "none", borderRadius: corner(12), boxShadow: RING(key === "s") }}
      >
        <span aria-hidden style={{ position: "relative", display: "block", width: "100%", height: 6, borderRadius: 3, background: FILL3, overflow: "hidden" }}>
          <motion.span initial={false} animate={{ scaleX: shown }} transition={drag || reduce ? { duration: 0 } : SPRING.calm} style={{ display: "block", height: "100%", background: ACCENT, transformOrigin: "left" }} />
        </span>
        <motion.span aria-hidden initial={false} animate={{ left: `${shown * 100}%`, scale: drag ? 1.25 : 1 }} transition={drag || reduce ? { duration: 0 } : SPRING.settle} style={{ position: "absolute", top: "50%", width: 16, height: 16, marginLeft: -8, marginTop: -8, borderRadius: 999, background: ACCENT, pointerEvents: "none" }} />
      </div>
    </div>
  );
}
