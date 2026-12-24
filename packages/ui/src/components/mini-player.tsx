import { useState } from "react";
import { AnimatePresence, motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL2, FILL3, INVERSE, ON_ACCENT, ON_INVERSE, SPRING } from "./tokens";
import { Glyph } from "./player";

/** Three bars that bounce out of step while playing and fall to a dot-height rest when paused. */
function Bars({ on, reduce }: { on: boolean; reduce: boolean | null }) {
  return (
    <span aria-hidden style={{ display: "inline-flex", alignItems: "flex-end", gap: 3, height: 18 }}>
      {[0, 1, 2].map((k) => (
        <motion.span key={k} initial={false} animate={{ scaleY: on && !reduce ? [0.3, 1, 0.45, 0.85, 0.3] : on ? 0.7 : 0.22 }} transition={on && !reduce ? { duration: 1.1 + k * 0.17, repeat: Infinity, ease: "easeInOut", delay: k * 0.12 } : SPRING.settle} style={{ width: 4, height: "100%", borderRadius: 2, background: "currentColor", transformOrigin: "bottom" }} />
      ))}
    </span>
  );
}

export interface MiniTrack { title: string; artist: string; /** Seconds. */ duration: number }

export interface MiniPlayerProps {
  tracks: MiniTrack[];
  autoPlay?: boolean;
  onTrackChange?: (index: number) => void;
  className?: string;
}

/** A compact player pill. The play button wears a progress ring, the title slides in the direction you skip, and the bars on the art settle when the music stops. When a track ends the next one starts. */
export function MiniPlayer({ tracks, autoPlay = false, onTrackChange, className }: MiniPlayerProps) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [playing, setPlaying] = useState(autoPlay);
  const time = useMotionValue(0);
  const reduce = useReducedMotion();
  const t = tracks[i];
  const go = (n: number, d: 1 | -1) => { const j = (n + tracks.length) % tracks.length; setDir(d); setI(j); time.set(0); onTrackChange?.(j); };
  useAnimationFrame((_, delta) => {
    if (!playing) return;
    const v = time.get() + delta / 1000;
    if (v >= t.duration) go(i + 1, 1); else time.set(v);
  });
  const R = 22, C = 2 * Math.PI * R;
  const offset = useTransform(time, (v) => C * (1 - Math.min(1, v / t.duration)));
  const round: React.CSSProperties = { border: 0, borderRadius: 999, cursor: "pointer", display: "grid", placeItems: "center", color: "inherit", background: "none", width: 36, height: 36 };

  return (
    <div role="group" aria-label="Player" className={className} style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", maxWidth: 360, borderRadius: corner(999), padding: 8, background: FILL2, boxShadow: EDGE }}>
      <span aria-hidden style={{ display: "grid", placeItems: "center", width: 48, height: 48, flexShrink: 0, borderRadius: 999, background: ACCENT, color: ON_ACCENT }}>
        <Bars on={playing} reduce={reduce} />
      </span>
      <div style={{ position: "relative", flex: 1, minWidth: 0, height: 40, overflow: "hidden" }}>
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.div key={i} aria-live="polite" initial={reduce ? false : { y: dir * 18, opacity: 0, filter: "blur(4px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} exit={reduce ? undefined : { y: dir * -18, opacity: 0, filter: "blur(4px)" }} transition={FADE_BLUR} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <span style={{ fontSize: 14, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.title}</span>
            <span style={{ fontSize: 12, opacity: 0.65, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.artist}</span>
          </motion.div>
        </AnimatePresence>
      </div>
      <motion.button type="button" aria-label="Previous track" whileTap={{ scale: 0.88 }} transition={SPRING.pop} onClick={() => go(i - 1, -1)} style={round}><Glyph k="prev" size={18} /></motion.button>
      <motion.button type="button" aria-label={playing ? "Pause" : "Play"} whileTap={{ scale: 0.92 }} transition={SPRING.pop} onClick={() => setPlaying((p) => !p)} style={{ ...round, position: "relative", width: 48, height: 48, background: INVERSE, color: ON_INVERSE }}>
        <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}>
          <circle cx="24" cy="24" r={R} fill="none" stroke={FILL3} strokeWidth="3" opacity="0.5" />
          <motion.circle cx="24" cy="24" r={R} fill="none" stroke={ACCENT} strokeWidth="3" strokeLinecap="round" strokeDasharray={C} style={{ strokeDashoffset: offset }} />
        </svg>
        <Glyph k={playing ? "pause" : "play"} size={18} />
      </motion.button>
      <motion.button type="button" aria-label="Next track" whileTap={{ scale: 0.88 }} transition={SPRING.pop} onClick={() => go(i + 1, 1)} style={{ ...round, marginRight: 8 }}><Glyph k="next" size={18} /></motion.button>
    </div>
  );
}
