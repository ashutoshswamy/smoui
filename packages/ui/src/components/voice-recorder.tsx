import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL1, FILL2, FILL3, LIFT, NEGATIVE, ON_ACCENT, SPRING } from "./tokens";
import { Icon } from "./icon";
import type { IconName } from "./icons";

export interface VoiceRecorderProps {
  /** 0-1 live input level. Without it the waveform plays a made-up voice. */
  level?: number;
  bars?: number;
  onStart?: () => void;
  /** Seconds recorded, when recording stops. */
  onStop?: (seconds: number) => void;
  onSend?: (seconds: number) => void;
  onDiscard?: () => void;
  className?: string;
}

type Mode = "idle" | "recording" | "review";
const REST = 0.12, TICK = 70;
const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s) % 60).padStart(2, "0")}`;

/** Record, review, send. Recording scrolls a live waveform in from the right; review squeezes the whole take into the row and a playhead sweeps it. */
export function VoiceRecorder({ level, bars = 36, onStart, onStop, onSend, onDiscard, className }: VoiceRecorderProps) {
  const [mode, setMode] = useState<Mode>("idle");
  const [secs, setSecs] = useState(0);
  const [length, setLength] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [head, setHead] = useState(0);
  const reduce = useReducedMotion();
  const els = useRef<(HTMLSpanElement | null)[]>([]);
  const pEls = useRef<(HTMLSpanElement | null)[]>([]);
  const played = useRef<HTMLDivElement>(null);
  const take = useRef<number[]>([]);
  const at = useRef(0);
  const lv = useRef(level);
  const main = useRef<HTMLButtonElement>(null);
  useEffect(() => { lv.current = level; }, [level]);

  const paint = (v: readonly number[]) => [els.current, pEls.current].forEach((to) => to.forEach((b, i) => { if (b) b.style.transform = `scaleY(${(v[i] ?? REST).toFixed(3)})`; }));

  // Recording: one rAF loop writes straight to the bars, so a frame never re-renders React.
  useEffect(() => {
    if (mode !== "recording") return;
    take.current = []; at.current = Date.now(); setSecs(0);
    const win = Array.from({ length: bars }, () => REST);
    let phase = 0, last = performance.now(), raf = 0, on = true, gate = 0, until = 0;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 100); last = now; phase += dt / TICK;
      while (phase >= 1) {
        phase -= 1;
        let s: number;
        if (lv.current !== undefined) s = Math.max(REST, Math.min(1, lv.current));
        else {
          if (now >= until) { on = !on; until = now + (on ? 600 + Math.random() * 1400 : 150 + Math.random() * 400); }
          gate += ((on ? 1 : 0) - gate) * 0.35;
          s = REST + gate * Math.abs(Math.sin(now / 1000 * Math.PI * 4.4)) * (0.65 + Math.random() * 0.35) * (1 - REST);
        }
        win.shift(); win.push(s); take.current.push(s);
      }
      paint(win); raf = requestAnimationFrame(tick);
    };
    if (reduce) { paint(win.map((_, i) => 0.25 + 0.5 * Math.abs(Math.sin(i * 0.55)))); take.current = [0.4]; }
    else raf = requestAnimationFrame(tick);
    const t = setInterval(() => setSecs((Date.now() - at.current) / 1000), 250);
    return () => { cancelAnimationFrame(raf); clearInterval(t); };
  }, [mode, bars, reduce]);

  // Review: fit the take into the row; idle: lay flat.
  useEffect(() => {
    if (mode === "recording") return;
    const v = mode === "review" ? Array.from({ length: bars }, (_, i) => {
      const a = Math.floor((i / bars) * take.current.length), b = Math.max(a + 1, Math.floor(((i + 1) / bars) * take.current.length));
      return Math.max(REST, ...take.current.slice(a, b));
    }) : Array.from({ length: bars }, () => REST);
    paint(v);
  }, [mode, bars]); // eslint-disable-line react-hooks/exhaustive-deps

  // Playback is a sweep, no audio: it marks where your own player is.
  useEffect(() => {
    const el = played.current;
    if (!playing || !el) return;
    const total = Math.max(length, 1) * 1000, t0 = performance.now() - (head > 0 && head < length ? (head / length) * total : 0);
    let raf = 0, shown = -1;
    const tick = (now: number) => {
      const p = Math.min((now - t0) / total, 1);
      el.style.clipPath = `inset(0 ${((1 - p) * 100).toFixed(2)}% 0 0)`;
      const pos = p * length;
      if (Math.floor(pos) !== shown) { shown = Math.floor(pos); setHead(pos); }
      if (p < 1) raf = requestAnimationFrame(tick); else { setPlaying(false); setHead(length); }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]); // eslint-disable-line react-hooks/exhaustive-deps

  const press = () => {
    if (mode === "idle") { setMode("recording"); onStart?.(); }
    else if (mode === "recording") {
      const s = Math.max((Date.now() - at.current) / 1000, take.current.length * (TICK / 1000));
      setLength(s); setHead(0); setPlaying(false);
      if (played.current) played.current.style.clipPath = "inset(0 100% 0 0)";
      setMode("review"); onStop?.(s);
    } else {
      if (!playing && head >= length && played.current) { played.current.style.clipPath = "inset(0 100% 0 0)"; setHead(0); }
      setPlaying(!playing);
    }
  };
  const finish = (sent: boolean) => { setPlaying(false); setMode("idle"); main.current?.focus(); if (sent) onSend?.(length); else onDiscard?.(); };

  const face: IconName = mode === "idle" ? "mic" : mode === "recording" ? "stopSolid" : playing ? "pauseSolid" : "playSolid";
  const label = mode === "idle" ? "Start recording" : mode === "recording" ? "Stop recording" : playing ? "Pause" : "Play recording";
  const row = { display: "flex", alignItems: "center", gap: 2, height: "100%" } as const;
  return (
    <div className={className} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 10, padding: 8 }}>
      <motion.button ref={main} type="button" aria-label={label} onClick={press} whileTap={{ scale: 0.93 }} transition={SPRING.pop}
        style={{ position: "relative", width: 60, height: 60, borderRadius: corner(20), border: 0, cursor: "pointer", color: mode === "recording" ? ON_ACCENT : "inherit", background: mode === "recording" ? NEGATIVE : mode === "review" ? FILL3 : FILL2, boxShadow: EDGE, display: "grid", placeItems: "center", transition: "background .2s, color .2s" }}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={face} initial={reduce ? false : { opacity: 0, scale: 0.4, filter: "blur(3px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4, filter: "blur(3px)" }} transition={FADE_BLUR} style={{ display: "grid" }}>
            <Icon name={face} size={24} strokeWidth={2} />
          </motion.span>
        </AnimatePresence>
      </motion.button>
      <span role="status" style={{ fontVariantNumeric: "tabular-nums", fontSize: 14, opacity: mode === "idle" ? 0.4 : 0.8, display: "inline-flex", alignItems: "center", gap: 8 }}>
        <motion.i aria-hidden animate={{ opacity: mode === "recording" ? 1 : 0, scale: mode === "recording" ? 1 : 0.4 }} style={{ width: 6, height: 6, borderRadius: 99, background: NEGATIVE }} />
        {clock(mode === "recording" ? secs : mode === "review" ? (playing || head > 0 ? head : length) : 0)}
      </span>
      <div aria-hidden style={{ position: "relative", width: bars * 5, height: 32, overflow: "hidden", maskImage: mode === "recording" ? "linear-gradient(to right, transparent, black 18%, black 92%, transparent)" : undefined, WebkitMaskImage: mode === "recording" ? "linear-gradient(to right, transparent, black 18%, black 92%, transparent)" : undefined }}>
        <div style={row}>{Array.from({ length: bars }, (_, i) => <span key={i} ref={(e) => { els.current[i] = e; }} style={{ width: 3, height: "100%", flex: "none", borderRadius: 99, background: mode === "recording" ? ACCENT : FILL3, transform: `scaleY(${REST})`, transition: mode === "recording" || reduce ? undefined : `transform .5s cubic-bezier(.23,1,.32,1) ${(bars - i) * 6}ms, background .3s` }} />)}</div>
        <div ref={played} style={{ ...row, position: "absolute", inset: 0, clipPath: "inset(0 100% 0 0)", opacity: mode === "review" ? 1 : 0, color: ACCENT }}>
          {Array.from({ length: bars }, (_, i) => <span key={i} ref={(e) => { pEls.current[i] = e; }} style={{ width: 3, height: "100%", flex: "none", borderRadius: 99, background: "currentColor", transform: `scaleY(${REST})` }} />)}
        </div>
      </div>
      <div style={{ height: 30, display: "flex", alignItems: "center" }}>
        <AnimatePresence initial={false} mode="popLayout">
          {mode === "review" ? (
            <motion.div key="acts" initial={reduce ? false : { opacity: 0, y: 4, filter: "blur(2px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, filter: "blur(2px)" }} transition={FADE_BLUR} style={{ display: "flex", gap: 6 }}>
              <button type="button" onClick={() => finish(false)} style={{ border: 0, background: FILL1, boxShadow: EDGE, color: "inherit", font: "inherit", fontSize: 13, height: 30, padding: "0 12px", borderRadius: corner(10), cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4 }}><Icon name="xMark" size={14} strokeWidth={2} />Discard</button>
              <button type="button" onClick={() => finish(true)} style={{ border: 0, background: ACCENT, boxShadow: LIFT, color: ON_ACCENT, font: "inherit", fontSize: 13, fontWeight: 500, height: 30, padding: "0 12px", borderRadius: corner(10), cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4 }}>Send<Icon name="arrowUp" size={14} strokeWidth={2} /></button>
            </motion.div>
          ) : (
            <motion.span key="cap" initial={reduce ? false : { opacity: 0, filter: "blur(2px)" }} animate={{ opacity: 0.7, filter: "blur(0px)" }} exit={{ opacity: 0, filter: "blur(2px)" }} transition={FADE_BLUR} style={{ fontSize: 13 }}>{mode === "recording" ? "Listening..." : "Click to speak"}</motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
