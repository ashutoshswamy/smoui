import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion } from "motion/react";
import type { AnimationPlaybackControls } from "motion/react";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL1, FILL2, FILL3, INVERSE, LIFT, ON_ACCENT, ON_INVERSE, SPRING } from "./tokens";
import { colors, hash, PALETTES } from "./mesh";
import { Icon } from "./icon";
import type { IconName } from "./icons";

export interface GenerationCardProps {
  defaultPrompt?: string;
  placeholder?: string;
  /** Seconds a generation takes. Default 3.6. */
  duration?: number;
  /**
   * Your real image: return a URL for this prompt. The card plays the same reveal over it.
   * Without it the card paints a seeded landscape as a stand-in. Cross-origin images need CORS headers.
   */
  source?: (prompt: string, seed: string) => string | Promise<string>;
  onGenerate?: (prompt: string, seed: string) => void;
  onDone?: (prompt: string, seed: string) => void;
  className?: string;
}

type Item = { seed: string; prompt: string };
const W = 480, H = 360;
const STEPS = [96, 64, 48, 32, 24, 16, 12, 8, 6, 4, 3, 2, 1];
const PHASES = ["Sketching", "Composing", "Refining", "Polishing"];

const rng = (seed: number) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

/** A seeded landscape: sky, a sun and three hill layers. Deterministic, so the same seed always paints the same picture. */
function paint(seed: string): HTMLCanvasElement {
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const x = c.getContext("2d")!, h = hash(seed), r = rng(h), { l, a, b, p } = colors(h % PALETTES);
  const sky = x.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, p); sky.addColorStop(0.7, l); sky.addColorStop(1, a);
  x.fillStyle = sky; x.fillRect(0, 0, W, H);
  const sx = W * (0.2 + 0.6 * r()), sy = H * (0.22 + 0.2 * r()), sr = W * (0.1 + 0.07 * r());
  const glow = x.createRadialGradient(sx, sy, 0, sx, sy, sr * 3); glow.addColorStop(0, l); glow.addColorStop(1, l + "00");
  x.fillStyle = glow; x.fillRect(0, 0, W, H);
  x.fillStyle = a; x.beginPath(); x.arc(sx, sy, sr, 0, 6.2832); x.fill();
  [[b, 0.5], [a, 0.8], ["#000", 0.38]].forEach(([col, al], i) => {
    const base = H * (0.52 + i * 0.15), amp = H * (0.05 + 0.05 * r()), f = 0.006 + 0.008 * r(), ph = r() * 6, ph2 = r() * 6;
    x.globalAlpha = al as number; x.fillStyle = col as string; x.beginPath(); x.moveTo(0, H);
    for (let px = 0; px <= W; px += 6) x.lineTo(px, base + Math.sin(px * f + ph) * amp + Math.sin(px * f * 2.3 + ph2) * amp * 0.4);
    x.lineTo(W, H); x.fill();
  });
  x.globalAlpha = 1;
  return c;
}

/** Cover-fits a loaded image onto a canvas the same size as the painted scene. */
function cover(img: HTMLImageElement): HTMLCanvasElement {
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const k = Math.max(W / img.naturalWidth, H / img.naturalHeight), w = img.naturalWidth * k, h = img.naturalHeight * k;
  c.getContext("2d")!.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
  return c;
}

/** Draws a scene at a block size: downsample, then upsample with no smoothing, then dust some speckle that thins as it sharpens. */
function render(cv: HTMLCanvasElement, scene: HTMLCanvasElement, block: number, noise: number, tmp: HTMLCanvasElement) {
  const x = cv.getContext("2d")!;
  if (block <= 1) { x.imageSmoothingEnabled = true; x.drawImage(scene, 0, 0); return; }
  const sw = Math.ceil(W / block), sh = Math.ceil(H / block);
  tmp.width = sw; tmp.height = sh;
  const t = tmp.getContext("2d")!; t.imageSmoothingEnabled = true; t.drawImage(scene, 0, 0, sw, sh);
  x.imageSmoothingEnabled = false; x.drawImage(tmp, 0, 0, sw, sh, 0, 0, sw * block, sh * block);
  if (noise > 0.01) {
    const n = Math.floor(sw * sh * noise * 0.35);
    for (let i = 0; i < n; i++) { x.globalAlpha = 0.25 + Math.random() * 0.4; x.fillStyle = Math.random() < 0.5 ? "#fff" : "#000"; x.fillRect(Math.floor(Math.random() * sw) * block, Math.floor(Math.random() * sh) * block, block, block); }
    x.globalAlpha = 1;
  }
}

function Thumb({ scene, on, onPick, label }: { scene: HTMLCanvasElement; on: boolean; onPick: () => void; label: string }) {
  const r = useRef<HTMLCanvasElement>(null);
  useEffect(() => { r.current?.getContext("2d")?.drawImage(scene, 0, 0, 56, 42); }, [scene]);
  return (
    <motion.button type="button" aria-label={label} aria-pressed={on} onClick={onPick} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: on ? 1.08 : 1, opacity: on ? 1 : 0.6 }} whileTap={{ scale: 0.92 }} transition={SPRING.pop} style={{ border: 0, padding: 0, width: 28, height: 21, borderRadius: corner(6), overflow: "hidden", cursor: "pointer", background: FILL3, display: "block" }}>
      <canvas ref={r} width={56} height={42} style={{ width: "100%", height: "100%", display: "block" }} />
    </motion.button>
  );
}

/**
 * A prompt, a picture, and a reveal that works in pixels: coarse blocks sharpen step by step while speckle thins out.
 * Press the round button to generate, press it again mid-way to stop, and it turns into Redo once a picture is up.
 * Earlier pictures collect as thumbnails you can flip back to.
 */
export function GenerationCard({ defaultPrompt = "A lighthouse at dusk", placeholder = "Describe a picture", duration = 3.6, source, onGenerate, onDone, className }: GenerationCardProps) {
  const reduce = useReducedMotion();
  const [prompt, setPrompt] = useState(defaultPrompt);
  const [items, setItems] = useState<Item[]>([]);
  const [cur, setCur] = useState(-1);
  const [working, setWorking] = useState(false);
  const [phase, setPhase] = useState(0);
  const [pct, setPct] = useState(0);
  const cv = useRef<HTMLCanvasElement>(null);
  const tmp = useRef<HTMLCanvasElement | null>(null);
  const scenes = useRef(new Map<string, HTMLCanvasElement>());
  const job = useRef<{ seed: string; ctl?: AnimationPlaybackControls; n: number } | null>(null);
  const counter = useRef(0);
  const lastDraw = useRef({ step: -1, at: 0 });
  const p = useMotionValue(0);

  const sceneFor = (seed: string) => { let s = scenes.current.get(seed); if (!s) { s = paint(seed); scenes.current.set(seed, s); } return s; };
  const draw = (seed: string, step: number, noise: number) => { const c = cv.current; if (!c) return; if (!tmp.current) tmp.current = document.createElement("canvas"); render(c, sceneFor(seed), STEPS[Math.min(step, STEPS.length - 1)], noise, tmp.current); };

  useMotionValueEvent(p, "change", (v) => {
    const j = job.current; if (!j) return;
    const e = v * v * (3 - 2 * v), step = Math.min(STEPS.length - 1, Math.floor(e * STEPS.length));
    const now = performance.now(), d = lastDraw.current;
    if (step !== d.step || now - d.at > 90) { d.step = step; d.at = now; draw(j.seed, step, 1 - e); }
    const pc = Math.round(v * 100); setPct((o) => (o === pc ? o : pc)); setPhase(Math.min(3, Math.floor(v * 4)));
  });

  // Show the selected finished picture when nothing is generating.
  useEffect(() => { if (!working && cur >= 0 && items[cur]) draw(items[cur].seed, STEPS.length - 1, 0); }, [cur, working, items]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => job.current?.ctl?.stop(), []);

  const stop = () => { job.current?.ctl?.stop(); job.current = null; setWorking(false); };
  const go = async () => {
    const text = prompt.trim(); if (!text || working) return;
    const seed = `${text}#${++counter.current}`, token = { seed, n: counter.current } as NonNullable<typeof job.current>;
    job.current = token; setWorking(true); setPct(0); setPhase(0); p.set(0); lastDraw.current = { step: -1, at: 0 };
    onGenerate?.(text, seed);
    try {
      if (source) {
        const url = await source(text, seed);
        const img = new Image(); img.crossOrigin = "anonymous"; img.src = url; await img.decode();
        scenes.current.set(seed, cover(img));
      }
    } catch { /* fall back to the painted stand-in */ }
    if (job.current !== token) return;
    token.ctl = animate(p, 1, {
      duration: reduce ? 0.2 : duration, ease: "linear",
      onComplete: () => {
        if (job.current !== token) return;
        job.current = null; setWorking(false);
        setItems((a) => { const n = [...a, { seed, prompt: text }].slice(-4); setCur(n.length - 1); return n; });
        onDone?.(text, seed);
      },
    });
  };

  const shown = items[cur];
  const dirty = !shown || shown.prompt !== prompt.trim();
  const icon: IconName = working ? "stopSolid" : dirty ? "arrowUp" : "refresh";
  const label = working ? "Stop" : dirty ? "Generate" : "Redo";
  const idle = !working && !shown;
  const submit = (e: FormEvent) => { e.preventDefault(); if (working) stop(); else go(); };

  return (
    <form onSubmit={submit} className={className} style={{ width: "100%", maxWidth: 340, display: "grid", gap: 8, padding: 8, borderRadius: corner(30), background: FILL2, boxShadow: EDGE }}>
      <div style={{ position: "relative", aspectRatio: `${W} / ${H}`, borderRadius: corner(22), overflow: "hidden", background: FILL2, boxShadow: EDGE }}>
        <canvas ref={cv} width={W} height={H} aria-label={shown && !working ? `Generated picture: ${shown.prompt}` : undefined} role={shown && !working ? "img" : undefined} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", opacity: idle ? 0 : 1 }} />
        <AnimatePresence>
          {idle && (
            <motion.div key="idle" exit={{ opacity: 0 }} style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", backgroundImage: `radial-gradient(circle, ${FILL3} 1.2px, transparent 1.4px)`, backgroundSize: "18px 18px" }}>
              <span style={{ display: "grid", justifyItems: "center", gap: 6, opacity: 0.55, fontSize: 13 }}><Icon name="photo" size={30} strokeWidth={1.4} />Your picture appears here</span>
            </motion.div>
          )}
          {working && (
            <motion.div key="status" initial={{ opacity: 0, y: -6, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.9 }} transition={SPRING.pop} style={{ position: "absolute", left: 10, top: 10, height: 28, padding: "0 12px 0 10px", borderRadius: corner(999), background: INVERSE, color: ON_INVERSE, display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12, fontVariantNumeric: "tabular-nums" }}>
              <motion.i aria-hidden animate={reduce ? undefined : { scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }} transition={{ duration: 1, repeat: Infinity }} style={{ width: 6, height: 6, borderRadius: 99, background: "currentColor" }} />
              <span style={{ position: "relative", display: "inline-grid", minWidth: 62 }}>
                <AnimatePresence mode="popLayout" initial={false}><motion.span key={phase} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={FADE_BLUR}>{PHASES[phase]}</motion.span></AnimatePresence>
              </span>
              <span style={{ opacity: 0.6, minWidth: 28, textAlign: "right" }}>{pct}%</span>
            </motion.div>
          )}
        </AnimatePresence>
        {items.length > 1 && !working && (
          <div style={{ position: "absolute", left: 10, bottom: 10, display: "flex", gap: 6, padding: 5, borderRadius: corner(11), background: INVERSE }}>
            {items.map((it, i) => <Thumb key={it.seed} scene={sceneFor(it.seed)} on={i === cur} onPick={() => { setCur(i); setPrompt(it.prompt); }} label={`Picture ${i + 1}: ${it.prompt}`} />)}
          </div>
        )}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, height: 52, padding: "0 6px 0 18px", borderRadius: corner(999), background: FILL1, boxShadow: EDGE }}>
        <input value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder={placeholder} aria-label="Prompt" disabled={working} style={{ flex: 1, minWidth: 0, border: 0, outline: "none", background: "transparent", color: "inherit", font: "inherit", fontSize: 15, opacity: working ? 0.5 : 1 }} />
        <motion.button type="submit" aria-label={label} disabled={!working && !prompt.trim()} whileTap={{ scale: 0.88 }} transition={SPRING.pop} style={{ border: 0, flex: "none", width: 40, height: 40, borderRadius: corner(999), background: ACCENT, boxShadow: LIFT, color: ON_ACCENT, cursor: "pointer", display: "grid", placeItems: "center", opacity: !working && !prompt.trim() ? 0.35 : 1, transition: "opacity .2s" }}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={icon} initial={reduce ? false : { opacity: 0, scale: 0.4, rotate: -40 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.4, rotate: 40 }} transition={SPRING.pop} style={{ display: "grid" }}><Icon name={icon} size={icon === "stopSolid" ? 18 : 20} strokeWidth={2.2} /></motion.span>
          </AnimatePresence>
        </motion.button>
      </div>
    </form>
  );
}
