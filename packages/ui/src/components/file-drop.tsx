import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { Paths } from "./icon";
import { ICONS } from "./icons";
import { corner, EDGE, FADE_BLUR, FILL1, FILL2, FILL3, INVERSE, POSITIVE, SPRING } from "./tokens";

export interface FileDropProps {
  /** Called with the chosen file. Return a promise to drive the ring from `onProgress`; without it, progress is simulated. */
  onFile?: (file: File, onProgress: (fraction: number) => void) => Promise<void> | void;
  /** `accept` attribute, e.g. "image/*,.pdf". */
  accept?: string;
  /** Largest file in bytes. Bigger files are refused. */
  maxSize?: number;
  /** Idle helper line. */
  hint?: string;
  className?: string;
}

const fmt = (b: number) => (b >= 1e6 ? (b / 1e6).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1e3)) + " KB");
const short = (n: string) => (n.length > 24 ? n.slice(0, 12) + "…" + n.slice(-9) : n);
const C = 2 * Math.PI * 33;

type Phase = "idle" | "upload" | "done" | "error";

/** Drop zone that wakes as a file nears, swallows it, shows the upload on a ring and floods green when done. Also click or Enter to browse. */
export function FileDrop({ onFile, accept, maxSize, hint = "Drop a file here or click to browse", className }: FileDropProps) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [over, setOver] = useState(false);
  const [msg, setMsg] = useState<{ t: string; s: string }>({ t: "Drop your file here", s: hint });
  const input = useRef<HTMLInputElement>(null);
  const depth = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const run = useRef(0);
  const total = useRef(0);
  const p = useMotionValue(0);
  const pct = useTransform(p, (v) => Math.round(v * 100));
  const sub = useTransform(p, (v) => `${fmt(v * total.current)} of ${fmt(total.current)}`);
  const dash = useTransform(p, (v) => C * (1 - v));

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { if (phase === "idle") setMsg((m) => ({ ...m, s: hint })); }, [hint, phase]);

  const idle = () => { setPhase("idle"); setMsg({ t: "Drop your file here", s: hint }); p.set(0); };
  const fail = (text: string) => {
    setPhase("error");
    setMsg({ t: text, s: "Try another file" });
    timer.current = setTimeout(idle, 2200);
  };

  async function take(file?: File) {
    if (!file || phase === "upload") return;
    clearTimeout(timer.current);
    if (maxSize && file.size > maxSize) return fail("File too large");
    if (accept) {
      const ok = accept.split(",").some((a) => {
        a = a.trim().toLowerCase();
        return a.startsWith(".") ? file.name.toLowerCase().endsWith(a) : a.endsWith("/*") ? file.type.startsWith(a.slice(0, -1)) : file.type === a;
      });
      if (!ok) return fail("Unsupported file type");
    }
    const me = ++run.current;
    total.current = file.size;
    p.set(0);
    setPhase("upload");
    setMsg({ t: `Uploading ${short(file.name)}`, s: "" });
    try {
      if (onFile) {
        const r = onFile(file, (f) => me === run.current && animate(p, Math.min(1, Math.max(0, f)), SPRING.calm));
        if (r) await r;
        animate(p, 1, SPRING.calm);
        await new Promise((res) => setTimeout(res, 350));
      } else {
        // simulated: quick start, a stall in the middle, then it runs home
        await animate(p, [0, 0.49, 0.59, 1], { duration: reduce ? 0.01 : 2.1, times: [0, 0.35, 0.6, 1], ease: "linear" });
      }
    } catch {
      return me === run.current ? fail("Upload failed") : undefined;
    }
    if (me !== run.current) return;
    setPhase("done");
    setMsg({ t: "Upload complete", s: `${short(file.name)} · ${fmt(file.size)}` });
    timer.current = setTimeout(idle, 2600);
  }

  const awake = over && phase !== "upload" && phase !== "done";
  const ring = phase === "upload";
  const ok = phase === "done";

  return (
    <motion.div
      className={className}
      role="button"
      tabIndex={0}
      aria-label="Upload a file. Drop it here, or press Enter to choose one."
      animate={{ scale: awake ? 1.025 : 1 }}
      transition={SPRING.settle}
      whileTap={{ scale: 0.975 }}
      onClick={() => phase !== "upload" && input.current?.click()}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); input.current?.click(); } }}
      onDragEnter={(e) => { e.preventDefault(); depth.current++; setOver(true); }}
      onDragOver={(e) => e.preventDefault()}
      onDragLeave={() => { if (--depth.current <= 0) { depth.current = 0; setOver(false); } }}
      onDrop={(e) => { e.preventDefault(); depth.current = 0; setOver(false); take(e.dataTransfer.files[0]); }}
      style={{ position: "relative", width: "100%", maxWidth: 296, height: 216, borderRadius: corner(28), background: FILL1, boxShadow: EDGE, overflow: "hidden", cursor: "pointer", outlineOffset: 3 }}
    >
      <motion.span aria-hidden initial={false} animate={{ opacity: awake ? 1 : 0 }} transition={{ duration: 0.2 }} style={{ position: "absolute", inset: 0, background: FILL2, pointerEvents: "none" }} />
      <motion.div
        animate={{ y: awake ? -5 : 0, scale: ring ? 1.1 : ok ? 0.88 : 1 }}
        transition={SPRING.pop}
        style={{ position: "absolute", left: "50%", top: 38, width: 72, height: 72, marginLeft: -36, borderRadius: 999, background: FILL2 }}
      >
        <motion.span aria-hidden initial={false} animate={{ scale: ok ? 1 : 0 }} transition={SPRING.settle} style={{ position: "absolute", inset: 0, borderRadius: corner(999), background: POSITIVE }} />
        <motion.svg viewBox="0 0 72 72" fill="none" strokeWidth="3" strokeLinecap="round" aria-hidden initial={false} animate={{ opacity: ring ? 1 : 0 }} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", rotate: -90 }}>
          <circle cx="36" cy="36" r="33" stroke={FILL3} />
          <motion.circle cx="36" cy="36" r="33" stroke={INVERSE} strokeDasharray={C} style={{ strokeDashoffset: dash }} />
        </motion.svg>
        <AnimatePresence initial={false}>
          {phase === "idle" || phase === "error" ? (
            <motion.span key="arrow" initial={{ opacity: 0, y: -12, scale: 0.6 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.6 }} transition={FADE_BLUR} style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
              <motion.svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden animate={awake && !reduce ? { y: [0, -4, 0] } : { y: 0 }} transition={awake ? { duration: 0.9, repeat: Infinity } : SPRING.fade}>
                <Paths name={phase === "error" ? "xMark" : "arrowUp"} />
              </motion.svg>
            </motion.span>
          ) : ring ? (
            <motion.span key="pct" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} transition={FADE_BLUR} style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: 19, fontWeight: 600, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>
              <motion.span>{pct}</motion.span>
            </motion.span>
          ) : (
            <motion.svg key="ok" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#04140a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden style={{ position: "absolute", left: 21, top: 21 }}>
              <motion.path d={ICONS.check[0].d} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.3, delay: 0.1 }} />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.div>

      <div aria-live="polite" style={{ position: "absolute", left: 16, right: 16, top: 128, textAlign: "center", pointerEvents: "none" }}>
        <div style={{ position: "relative", height: 24, overflow: "hidden" }}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={msg.t} initial={reduce ? false : { y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={reduce ? undefined : { y: -16, opacity: 0 }} transition={FADE_BLUR} style={{ display: "block", lineHeight: "24px", fontSize: 16, fontWeight: 600, letterSpacing: "-0.015em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {msg.t}
            </motion.span>
          </AnimatePresence>
        </div>
        <div style={{ position: "relative", height: 20, overflow: "hidden", marginTop: 3 }}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={ring ? "live" : msg.s} initial={reduce ? false : { y: 14, opacity: 0 }} animate={{ y: 0, opacity: 0.6 }} exit={reduce ? undefined : { y: -14, opacity: 0 }} transition={FADE_BLUR} style={{ display: "block", lineHeight: "20px", fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontVariantNumeric: "tabular-nums" }}>
              {ring ? <motion.span>{sub}</motion.span> : msg.s}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
      <input ref={input} type="file" hidden tabIndex={-1} aria-hidden accept={accept} onChange={(e) => { take(e.target.files?.[0]); e.target.value = ""; }} />
    </motion.div>
  );
}
