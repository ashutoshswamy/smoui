import { useRef, useState } from "react";
import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import { ACCENT, corner, FILL2, FILL3, NEGATIVE, POSITIVE, SPRING } from "./tokens";

export interface PatternLockProps {
  /** Called with the dots in the order they were connected (0 to 8, row by row). Return false to reject: the pattern flashes red and clears. */
  onComplete?: (pattern: number[]) => boolean | void | Promise<boolean | void>;
  /** Fewest dots that count as a pattern. */
  minLength?: number;
  /** Accessible name. */
  label?: string;
  className?: string;
}

const N = 3, GAP = 84, PAD = 36, SIZE = PAD * 2 + GAP * (N - 1);
const at = (i: number) => ({ x: PAD + (i % N) * GAP, y: PAD + Math.floor(i / N) * GAP });
type Phase = "idle" | "ok" | "bad";

/** Connect-the-dots lock. Drag across the grid and the line follows your finger, dots wake as you reach them, and a skipped dot in the middle is joined automatically. A wrong answer shakes and clears. Keyboard: arrows move, Space connects a dot, Enter confirms, Escape clears. */
export function PatternLock({ onComplete, minLength = 4, label = "Pattern lock", className }: PatternLockProps) {
  const [path, setPath] = useState<number[]>([]);
  const [tip, setTip] = useState<{ x: number; y: number } | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [cursor, setCursor] = useState(0);
  const [note, setNote] = useState("Draw a pattern");
  const box = useRef<HTMLDivElement>(null);
  const down = useRef(false);
  const shake = useAnimationControls();
  const reduce = useReducedMotion();
  const colour = phase === "bad" ? NEGATIVE : phase === "ok" ? POSITIVE : ACCENT;

  const add = (p: number[], i: number) => {
    if (p.includes(i)) return p;
    const last = p[p.length - 1];
    if (last === undefined) return [i];
    // A dot sitting exactly between the last one and this one is joined too.
    const a = at(last), b = at(i), mid = [(a.x + b.x) / 2, (a.y + b.y) / 2];
    const between = Array.from({ length: N * N }, (_, k) => k).find((k) => !p.includes(k) && k !== i && at(k).x === mid[0] && at(k).y === mid[1]);
    return between !== undefined ? [...p, between, i] : [...p, i];
  };
  const finish = async (p: number[]) => {
    if (!p.length) return;
    let ok = p.length >= minLength;
    if (ok) { try { ok = (await onComplete?.(p)) !== false; } catch { ok = false; } }
    setPhase(ok ? "ok" : "bad");
    setNote(ok ? "Pattern accepted" : p.length < minLength ? `Connect at least ${minLength} dots` : "That pattern did not match");
    if (!ok && !reduce) shake.start({ x: [0, -9, 8, -5, 3, 0], transition: { duration: 0.4 } });
    setTimeout(() => { setPath([]); setTip(null); setPhase("idle"); }, ok ? 700 : 650);
  };
  const local = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * SIZE, y: ((e.clientY - r.top) / r.height) * SIZE };
  };
  const hit = (pt: { x: number; y: number }) => Array.from({ length: N * N }, (_, i) => i).find((i) => Math.hypot(at(i).x - pt.x, at(i).y - pt.y) < 26);
  const feed = (e: React.PointerEvent) => {
    const pt = local(e);
    setTip(pt);
    const i = hit(pt);
    if (i !== undefined) setPath((p) => add(p, i));
  };

  return (
    <div className={className} style={{ display: "inline-grid", justifyItems: "center", gap: 10 }}>
      <motion.div
        ref={box}
        role="group"
        aria-label={label}
        animate={shake}
        onPointerDown={(e) => { if (phase !== "idle") return; down.current = true; e.currentTarget.setPointerCapture(e.pointerId); setPath([]); setNote("Drawing"); feed(e); }}
        onPointerMove={(e) => down.current && feed(e)}
        onPointerUp={() => { if (!down.current) return; down.current = false; setTip(null); finish(path); }}
        onPointerCancel={() => { down.current = false; setPath([]); setTip(null); }}
        style={{ position: "relative", width: SIZE, height: SIZE, maxWidth: "100%", aspectRatio: "1", touchAction: "none", borderRadius: corner(28), background: FILL2 }}
      >
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} width="100%" height="100%" aria-hidden style={{ position: "absolute", inset: 0 }}>
          <polyline points={[...path.map((i) => `${at(i).x},${at(i).y}`), ...(tip && path.length && down.current ? [`${tip.x},${tip.y}`] : [])].join(" ")} fill="none" stroke={colour} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" style={{ transition: "stroke .2s" }} />
        </svg>
        {Array.from({ length: N * N }, (_, i) => {
          const on = path.includes(i), p = at(i);
          return (
            <button
              key={i}
              type="button"
              aria-label={`Dot ${i + 1}${on ? `, connected ${path.indexOf(i) + 1}` : ""}`}
              tabIndex={cursor === i ? 0 : -1}
              onFocus={() => setCursor(i)}
              onKeyDown={(e) => {
                const move: Record<string, number> = { ArrowLeft: i % N ? i - 1 : i, ArrowRight: i % N < N - 1 ? i + 1 : i, ArrowUp: i >= N ? i - N : i, ArrowDown: i < N * (N - 1) ? i + N : i };
                if (e.key in move) { e.preventDefault(); (box.current?.querySelectorAll("button")[move[e.key]] as HTMLElement).focus(); }
                else if (e.key === " ") { e.preventDefault(); setPath((q) => add(q, i)); }
                else if (e.key === "Enter") { e.preventDefault(); finish(path); }
                else if (e.key === "Escape") { setPath([]); setNote("Draw a pattern"); }
              }}
              style={{ position: "absolute", left: `${(p.x / SIZE) * 100}%`, top: `${(p.y / SIZE) * 100}%`, width: 44, height: 44, marginLeft: -22, marginTop: -22, border: 0, background: "none", padding: 0, display: "grid", placeItems: "center", color: "inherit", cursor: "pointer", borderRadius: 999 }}
            >
              <motion.span aria-hidden initial={false} animate={{ scale: on ? 2.4 : 0, opacity: on ? 0.22 : 0 }} transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "absolute", width: 14, height: 14, borderRadius: 999, background: colour }} />
              <motion.span aria-hidden initial={false} animate={{ scale: on ? 1.25 : 1, background: on ? colour : FILL3 }} transition={reduce ? { duration: 0 } : SPRING.pop} style={{ width: 14, height: 14, borderRadius: 999, display: "block", background: FILL3 }} />
            </button>
          );
        })}
      </motion.div>
      <span role="status" aria-live="polite" style={{ fontSize: 13, opacity: 0.7, color: phase === "bad" ? NEGATIVE : undefined, minHeight: 18 }}>{note}</span>
    </div>
  );
}
