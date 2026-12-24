import { useState } from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from "motion/react";
import { ACCENT, EDGE, FILL2, NEGATIVE, ON_ACCENT, SPRING } from "./tokens";
import { Icon } from "./icon";

export interface VoiceWaveProps {
  /** Controlled state. */
  listening?: boolean;
  defaultListening?: boolean;
  onChange?: (listening: boolean) => void;
  /** 0-1 live input level, from an AnalyserNode for instance. Without it the bars play a gentle made-up voice. */
  level?: number;
  bars?: number;
  className?: string;
}

function Bar({ i, on, level }: { i: number; on: boolean; level?: number }) {
  const s = useMotionValue(0.18);
  useAnimationFrame((t) => {
    if (!on) { s.set(s.get() + (0.18 - s.get()) * 0.2); return; }
    const amp = level ?? 0.35 + 0.65 * Math.abs(Math.sin(t / 520) * Math.sin(t / 1300 + 1));
    const wob = 0.5 + 0.5 * Math.sin(t / (110 + i * 37) + i * 1.9);
    s.set(0.18 + 0.82 * amp * wob);
  });
  return <motion.span aria-hidden style={{ width: 4, height: 28, borderRadius: 999, background: "currentColor", scaleY: s, display: "block" }} />;
}

/** A mic that opens into a live voice meter. Tap to listen, tap again to stop. Feed it a real level, or let it play the part. */
export function VoiceWave({ listening, defaultListening = false, onChange, level, bars = 7, className }: VoiceWaveProps) {
  const [own, setOwn] = useState(defaultListening);
  const reduce = useReducedMotion();
  const on = listening ?? own;
  return (
    <motion.button
      layout
      type="button"
      className={className}
      aria-pressed={on}
      aria-label={on ? "Stop listening" : "Start listening"}
      onClick={() => { setOwn(!on); onChange?.(!on); }}
      whileTap={{ scale: 0.97 }}
      transition={SPRING.settle}
      style={{ border: 0, padding: 4, borderRadius: 999, background: FILL2, boxShadow: EDGE, color: "inherit", font: "inherit", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 0, overflow: "hidden" }}
    >
      <motion.span layout="position" style={{ width: 48, height: 48, borderRadius: 999, background: on ? NEGATIVE : ACCENT, color: ON_ACCENT, display: "grid", placeItems: "center", flex: "none", transition: "background .2s" }}>
        <Icon name={on ? "stopSolid" : "mic"} size={22} strokeWidth={2} />
      </motion.span>
      <motion.span
        layout="position"
        initial={false}
        animate={{ width: on ? bars * 8 + 28 : 0, opacity: on ? 1 : 0 }}
        transition={reduce ? { duration: 0 } : SPRING.soft}
        style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 4, overflow: "hidden" }}
      >
        {Array.from({ length: bars }, (_, i) => <Bar key={i} i={i} on={on && !reduce} level={level} />)}
      </motion.span>
    </motion.button>
  );
}
