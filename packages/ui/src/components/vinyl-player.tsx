import { useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationFrame, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL2, FILL3, INVERSE, ON_INVERSE, SPRING } from "./tokens";
import { Glyph, RollTime, clamp, fmt, useDirection } from "./player";
import { MeshArt } from "./avatar";

export interface VinylPlayerProps {
  title: string;
  artist: string;
  /** Length in seconds. */
  duration: number;
  autoPlay?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  className?: string;
}

const CRUISE = 200; // deg/s, 33⅓ rpm
const FLICK_MAX = 1800;
const REST = 0, OUTER = 13, INNER = 29; // tonearm angles: parked, first groove, last groove

/**
 * A record you can touch. It spins up and down with real inertia, stops dead under your finger, and turning it scrubs the song:
 * one revolution per 1.8 seconds at normal speed, faster when you flick. Let go and it keeps the spin you gave it, then eases back.
 * The tonearm swings in and drops on play, creeps toward the label as the song goes, and lifts off on pause.
 * The record is also a slider for the keyboard: arrows seek 5 seconds, Shift 15, Space plays.
 */
export function VinylPlayer({ title, artist, duration, autoPlay = false, onPlayingChange, className }: VinylPlayerProps) {
  const [playing, setPlaying] = useState(autoPlay);
  const reduce = useReducedMotion();
  const time = useMotionValue(0);
  const angle = useMotionValue(0);
  const arm = useSpring(autoPlay ? OUTER : REST, reduce ? { duration: 0 } : { stiffness: 90, damping: 11, mass: 0.9 });
  const w = useRef({ omega: autoPlay ? CRUISE : 0, held: false, id: -1, last: 0, lastT: 0, vel: 0, cx: 0, cy: 0 });
  const live = useRef(playing); live.current = playing;
  const set = (p: boolean) => { setPlaying(p); onPlayingChange?.(p); };
  const fill = useTransform(time, (v) => (duration > 0 ? clamp(v / duration, 0, 1) : 0));
  const [sec, setSec] = useState(0);
  useMotionValueEvent(time, "change", (v) => { const s = Math.floor(v); if (s !== sec) setSec(s); });
  const dir = useDirection(sec);

  useAnimationFrame((_, delta) => {
    const s = w.current, dt = Math.min(delta / 1000, 0.05), playing = live.current;
    arm.set(playing ? OUTER + (INNER - OUTER) * clamp(time.get() / duration, 0, 1) : REST);
    if (s.held) { s.vel *= Math.exp(-dt / 0.05); return; }
    if (reduce) { if (playing) time.set(Math.min(duration, time.get() + dt)); }
    else {
      const target = playing ? CRUISE : 0;
      const tau = Math.abs(s.omega) > Math.abs(target) ? (playing ? 0.45 : 0.2) : 0.22;
      s.omega = target + (s.omega - target) * Math.exp(-dt / tau);
      if (Math.abs(s.omega - target) < 2) s.omega = target;
      angle.set(angle.get() + s.omega * dt);
      time.set(clamp(time.get() + (s.omega / CRUISE) * dt, 0, duration));
    }
    if (playing && time.get() >= duration) set(false);
  });

  const down = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || w.current.id !== -1) return;
    const r = e.currentTarget.getBoundingClientRect(), s = w.current;
    e.currentTarget.setPointerCapture(e.pointerId);
    s.id = e.pointerId; s.held = true; s.omega = 0; s.vel = 0;
    s.cx = r.left + r.width / 2; s.cy = r.top + r.height / 2;
    s.last = Math.atan2(e.clientY - s.cy, e.clientX - s.cx) * 180 / Math.PI;
    s.lastT = performance.now();
  };
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = w.current;
    if (!s.held || s.id !== e.pointerId) return;
    if (Math.hypot(e.clientX - s.cx, e.clientY - s.cy) < 10) return; // too close to the centre: angles jump
    const a = Math.atan2(e.clientY - s.cy, e.clientX - s.cx) * 180 / Math.PI;
    let d = a - s.last; d -= Math.round(d / 360) * 360;
    s.last = a;
    const now = performance.now(), dt = Math.max(now - s.lastT, 1) / 1000;
    s.lastT = now;
    s.vel += (clamp(d / dt, -FLICK_MAX, FLICK_MAX) - s.vel) * 0.35;
    const gain = 1 + 1.5 * (Math.max(0, Math.abs(s.vel) - CRUISE) / CRUISE) ** 1.5; // a hard flick crosses more of the song
    angle.set(angle.get() + d);
    time.set(clamp(time.get() + (d / CRUISE) * gain, 0, duration));
  };
  const up = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = w.current;
    if (!s.held || s.id !== e.pointerId) return;
    s.held = false; s.id = -1;
    s.omega = reduce || performance.now() - s.lastT > 60 ? 0 : s.vel; // let go at rest, and it stays at rest
  };
  const toggle = () => { if (!playing && time.get() >= duration) time.set(0); set(!playing); };
  const seekBy = (d: number) => time.set(clamp(time.get() + d, 0, duration));

  const round: React.CSSProperties = { border: 0, borderRadius: 999, cursor: "pointer", display: "grid", placeItems: "center", color: "inherit", background: "none" };
  const line: React.CSSProperties = { display: "inline-block", height: "1.25em", lineHeight: "1.25em" };
  const metal = "color-mix(in srgb, currentColor 42%, transparent)";

  return (
    <section aria-label={`${title}, ${artist}`} className={className} style={{ width: "100%", maxWidth: 380, borderRadius: corner(28), padding: 20, background: FILL2, boxShadow: EDGE }}>
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <div style={{ position: "relative", width: 132, height: 132, flexShrink: 0 }}>
          <motion.div
            role="slider" tabIndex={0} aria-label="Turn the record to scrub" aria-valuemin={0} aria-valuemax={Math.round(duration)} aria-valuenow={sec} aria-valuetext={`${fmt(sec)} of ${fmt(duration)}`}
            onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
            onKeyDown={(e) => {
              const big = e.shiftKey ? 15 : 5;
              if (e.key === "ArrowRight" || e.key === "ArrowUp") seekBy(big);
              else if (e.key === "ArrowLeft" || e.key === "ArrowDown") seekBy(-big);
              else if (e.key === " ") toggle();
              else return;
              e.preventDefault();
            }}
            title="Turn to scrub"
            style={{ width: "100%", height: "100%", borderRadius: 999, rotate: angle, cursor: "grab", touchAction: "none", userSelect: "none", background: `repeating-radial-gradient(circle at center, ${INVERSE} 0 2px, color-mix(in srgb, ${INVERSE} 84%, ${ON_INVERSE}) 2px 3px)`, display: "grid", placeItems: "center" }}
          >
            <span aria-hidden style={{ position: "relative", width: "36%", height: "36%", borderRadius: 999, overflow: "hidden", display: "grid", placeItems: "center" }}>
              <MeshArt seed={title} style={{ position: "absolute", inset: 0 }} />
              <span style={{ position: "relative", width: "13%", height: "13%", borderRadius: 99, background: INVERSE }} />
            </span>
          </motion.div>
          {/* Light stays put while the record turns under it. */}
          <span aria-hidden style={{ position: "absolute", inset: 0, borderRadius: 999, pointerEvents: "none", background: "conic-gradient(from 25deg, transparent 0 16%, rgba(255,255,255,.17) 23%, transparent 31% 66%, rgba(255,255,255,.12) 73%, transparent 81%)" }} />
          <motion.svg aria-hidden width="40" height="150" viewBox="0 0 40 150" style={{ position: "absolute", left: 120, top: -6, overflow: "visible", pointerEvents: "none", color: "inherit", rotate: arm, transformOrigin: "20px 20px" }}>
            <rect x="17.5" y="20" width="5" height="88" rx="2.5" fill={metal} />
            <rect x="17.5" y="100" width="5" height="30" rx="2.5" fill={metal} transform="rotate(14 20 104)" />
            <rect x="9" y="118" width="14" height="20" rx="3" fill={INVERSE} transform="rotate(14 20 104)" />
            <circle cx="20" cy="20" r="14" fill={FILL3} />
            <circle cx="20" cy="20" r="7" fill={metal} />
            <circle cx="20" cy="20" r="2.5" fill={INVERSE} />
          </motion.svg>
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <span style={{ position: "relative", display: "inline-grid", fontSize: 12, fontWeight: 500, opacity: 0.6, height: 16 }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={playing ? "on" : "off"} initial={reduce ? false : { opacity: 0, y: 6, filter: "blur(2px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -6, filter: "blur(2px)" }} transition={FADE_BLUR}>{playing ? "Now spinning" : "Paused"}</motion.span>
            </AnimatePresence>
          </span>
          <h3 style={{ margin: "6px 0 0", fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{title}</h3>
          <p style={{ margin: "2px 0 0", fontSize: 14, opacity: 0.65, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{artist}</p>
        </div>
      </div>

      <div aria-hidden style={{ marginTop: 22, height: 4, borderRadius: 999, background: FILL3, overflow: "hidden" }}>
        <motion.div style={{ height: "100%", width: "100%", background: ACCENT, transformOrigin: "left", scaleX: fill }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10, fontSize: 12, opacity: 0.65, fontVariantNumeric: "tabular-nums" }}>
        <RollTime seconds={sec} dir={dir} />
        <span style={line}>{fmt(duration)}</span>
      </div>

      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 14, marginTop: 10 }}>
        <motion.button type="button" aria-label="Restart" whileTap={{ scale: 0.9 }} transition={SPRING.pop} onClick={() => time.set(0)} style={{ ...round, width: 40, height: 40, background: FILL3 }}><Glyph k="prev" /></motion.button>
        <motion.button type="button" aria-label={playing ? "Pause" : "Play"} whileTap={{ scale: 0.92 }} transition={SPRING.pop} onClick={toggle} style={{ ...round, width: 52, height: 52, background: INVERSE, color: ON_INVERSE }}><Glyph k={playing ? "pause" : "play"} /></motion.button>
        <motion.button type="button" aria-label="Skip to end" whileTap={{ scale: 0.9 }} transition={SPRING.pop} onClick={() => time.set(Math.max(0, duration - 1))} style={{ ...round, width: 40, height: 40, background: FILL3 }}><Glyph k="next" /></motion.button>
      </div>
    </section>
  );
}
