import { useRef } from "react";
import { AnimatePresence, motion, useAnimationFrame, useMotionValue, useReducedMotion } from "motion/react";
import { MeshArt } from "./avatar";
import { tone } from "./tokens";

export type OrbState = "idle" | "listening" | "thinking" | "speaking";

export interface AiOrbProps {
  state?: OrbState;
  /** Real audio level 0-1 for listening/speaking. Without it a gentle simulated level is used. */
  level?: number;
  size?: number;
  /** 0-7, mesh colors. */
  palette?: number;
  className?: string;
}

/** Per-state motion targets. The orb eases between these, so a state change is a change of mood and never a cut. */
const MOOD = {
  idle: { base: 1, amp: 0.035, spin: 9, squash: 0.0 },
  listening: { base: 1, amp: 0.17, spin: 28, squash: 0.03 },
  thinking: { base: 0.9, amp: 0.05, spin: 150, squash: 0.055 },
  speaking: { base: 1, amp: 0.13, spin: 44, squash: 0.05 },
} as const;

const ease = (dt: number, rate: number) => 1 - Math.exp(-dt * rate);

/** A living orb for voice and agent states. It breathes when idle, swells with sound when listening or speaking, and turns and tightens while thinking. Everything eases between states, and a fast-attack, slow-release envelope keeps a real mic level from jittering. */
export function AiOrb({ state = "idle", level, size = 120, palette = 6, className }: AiOrbProps) {
  const reduce = useReducedMotion();
  const sx = useMotionValue(1), sy = useMotionValue(1);
  const spin = useMotionValue(0);
  const back = useMotionValue(40);
  const cur = useRef({ ...MOOD.idle });
  const env = useRef(0);
  const t = useRef(0);
  const st = useRef(state), lv = useRef(level);
  st.current = state; lv.current = level;

  useAnimationFrame((_, ms) => {
    if (reduce) return;
    const dt = Math.min(ms, 64) / 1000;
    const k = (t.current += dt);
    const m = MOOD[st.current], c = cur.current, e = ease(dt, 4);
    c.base += (m.base - c.base) * e; c.amp += (m.amp - c.amp) * e; c.spin += (m.spin - c.spin) * e; c.squash += (m.squash - c.squash) * e;

    // Breath, voice or heartbeat, depending on state.
    const voice = 0.5 + 0.5 * Math.sin(k * 5.3) * Math.sin(k * 2.1 + 1) + 0.12 * Math.sin(k * 11);
    const raw = st.current === "idle" ? 0.5 + 0.5 * Math.sin(k * 1.4)
      : st.current === "thinking" ? 0.5 + 0.5 * Math.sin(k * 4.2)
      : Math.max(0, Math.min(1, lv.current ?? voice));
    env.current += (raw - env.current) * ease(dt, raw > env.current ? 20 : 5);

    const s = c.base + c.amp * env.current, w = c.squash * env.current * Math.sin(k * 3.1);
    sx.set(s * (1 + w)); sy.set(s * (1 - w));
    const d = dt * c.spin;
    spin.set(spin.get() + d);
    back.set(back.get() - d * 0.55);
  });

  const ripples = state === "listening" || state === "speaking";
  return (
    <div className={className} role="img" aria-label={`Assistant ${state}`} style={{ position: "relative", width: size * 1.7, height: size * 1.7, display: "grid", placeItems: "center" }}>
      <AnimatePresence>
        {ripples && !reduce && [0, 1, 2].map((i) => (
          <motion.span
            key={`${state}-${i}`} aria-hidden
            initial={{ scale: state === "listening" ? 1 : 1.7, opacity: 0 }}
            animate={{ scale: state === "listening" ? [1, 1.7] : [1.7, 1], opacity: [0, 0.3, 0] }}
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.8, ease: "easeOut" }}
            style={{ position: "absolute", width: size, height: size, borderRadius: 999, background: tone(35) }}
          />
        ))}
      </AnimatePresence>
      <motion.div style={{ position: "relative", width: size, height: size, borderRadius: 999, overflow: "hidden", scaleX: sx, scaleY: sy, willChange: "transform", isolation: "isolate", transform: "translateZ(0)" }}>
        <motion.div style={{ position: "absolute", inset: -size * 0.3, rotate: spin, willChange: "transform" }}>
          <MeshArt palette={palette} seed="orb" />
        </motion.div>
        {/* A second, counter-turning wash so the colours drift through each other. Plain opacity, not a blend mode: a blend over two moving layers repaints every frame. */}
        <motion.div aria-hidden style={{ position: "absolute", inset: -size * 0.3, rotate: back, opacity: 0.38, willChange: "transform" }}>
          <MeshArt palette={(palette + 3) % 8} seed="orb2" />
        </motion.div>
        <motion.span aria-hidden style={{ position: "absolute", inset: 0, borderRadius: 999, background: "radial-gradient(circle at 32% 28%, rgba(255,255,255,.55), transparent 55%)", mixBlendMode: "soft-light" }} />
      </motion.div>
    </div>
  );
}
