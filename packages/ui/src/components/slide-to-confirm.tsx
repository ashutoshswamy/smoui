// Adapted from "Slide to Confirm" by Kokonut UI (https://kokonutui.com), MIT licence. Restyled with smoui tokens, no Tailwind or lucide dependency.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { corner, EDGE, FILL2, INVERSE, ON_INVERSE, POSITIVE, SPRING } from "./tokens";
import { Paths } from "./icon";
import { ICONS } from "./icons";

export interface SlideToConfirmProps {
  label?: string;
  confirmingLabel?: string;
  doneLabel?: string;
  /** The real work. Return a promise to keep the spinner up; a rejection sends the thumb home. */
  onConfirm?: () => Promise<unknown> | unknown;
  /** Rewind this many ms after done. `null` stays done. */
  resetAfter?: number | null;
  disabled?: boolean;
  className?: string;
}

const H = 56, INSET = 4, THUMB = H - INSET * 2, COMMIT = 0.9, OVER = 8;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
// past the ends the thumb follows less and less, so it stretches instead of stopping dead
const band = (raw: number, max: number) => (raw > max ? max + OVER * (1 - Math.exp(-(raw - max) / 40)) : raw < 0 ? -OVER * (1 - Math.exp(raw / 40)) : raw);

type Phase = "idle" | "dragging" | "confirming" | "done";

/** Drag the thumb across to confirm. Ink follows it, floods the track on release, the label rolls to "Paying" and the ink turns green when it is done. Enter or Space confirms from the keyboard. */
export function SlideToConfirm({ label = "Slide to confirm", confirmingLabel = "Confirming", doneLabel = "Done", onConfirm = () => wait(1200), resetAfter = 2600, disabled = false, className }: SlideToConfirmProps) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [armed, setArmed] = useState(false);
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ pointer: 0, from: 0, moved: false });
  const run = useRef(0);
  const dragging = useRef(false);
  const confirm = useRef(onConfirm);
  confirm.current = onConfirm;

  const x = useMotionValue(0);
  const width = useMotionValue(0);
  const cover = useMotionValue(0);
  const max = () => Math.max(0, width.get() - THUMB - INSET * 2);
  const clip = useTransform([x, width, cover], ([v, w, c]: number[]) => `inset(0px ${(1 - c) * Math.max(0, w - v - INSET - THUMB / 2)}px 0px 0px round ${H}px)`);
  const inkOpacity = useTransform(x, (v) => Math.min(1, v / 20));
  const inkLabelOpacity = useTransform([x, width], ([v, w]: number[]) => Math.max(0, 1 - (v / Math.max(1, w - THUMB - INSET * 2)) * 1.6));
  const labelOpacity = useTransform([x, width], ([v, w]: number[]) => Math.max(0, 1 - (v / Math.max(1, w - THUMB - INSET * 2)) * 1.6));

  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const before = width.get();
      width.set(el.offsetWidth);
      if (before > 0 && x.get() >= before - THUMB - INSET * 2) x.set(el.offsetWidth - THUMB - INSET * 2);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [width, x]);
  useEffect(() => () => { run.current++; }, []);

  const spring = (velocity = 0) => (reduce ? { duration: 0.15 } : { type: "spring" as const, stiffness: 520, damping: 42, velocity });
  const settleBack = (velocity = 0) => {
    setArmed(false); setPhase("idle");
    animate(cover, 0, { duration: reduce ? 0 : 0.3 });
    animate(x, 0, spring(velocity));
  };
  const rewind = () => {
    setArmed(false); setPhase("idle");
    const d = reduce ? 0 : 0.6;
    animate(cover, 0, { duration: d * 0.6 });
    animate(x, 0, { duration: d, ease: [0.65, 0, 0.35, 1] });
  };
  const commit = async (velocity: number, glide = false) => {
    const me = ++run.current;
    const alive = () => run.current === me;
    setPhase("confirming"); setArmed(true);
    const landing = animate(x, max(), glide && !reduce ? { duration: 0.42, ease: [0.65, 0, 0.35, 1] } : spring(velocity));
    const flood = animate(cover, 1, { duration: reduce ? 0 : 0.36, ease: [0.23, 1, 0.32, 1] });
    try {
      await Promise.all([confirm.current(), wait(800), landing, flood]);
    } catch {
      if (alive()) settleBack();
      return;
    }
    if (!alive()) return;
    setPhase("done");
    if (resetAfter === null) return;
    await wait(resetAfter);
    if (alive()) rewind();
  };

  const down = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled || phase !== "idle" || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    x.stop();
    drag.current = { pointer: e.clientX, from: x.get(), moved: false };
    dragging.current = true;
    setPhase("dragging");
  };
  const move = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragging.current) return;
    const d = drag.current, delta = e.clientX - d.pointer;
    if (Math.abs(delta) > 4) d.moved = true;
    const raw = d.from + delta;
    x.set(band(raw, max()));
    const a = raw >= max() * COMMIT;
    if (a !== armed) setArmed(a);
  };
  const up = () => {
    if (!dragging.current) return;
    dragging.current = false;
    if (!drag.current.moved) return setPhase("idle");
    const v = x.getVelocity(), p = x.get() / Math.max(1, max());
    if (p >= COMMIT || (v > 900 && p > 0.45)) commit(v);
    else settleBack(v);
  };
  const click = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || phase !== "idle") return;
    if (e.detail === 0) return void commit(0, true); // Enter and Space
    if (drag.current.moved || reduce) return;
    await animate(x, 28, { duration: 0.18 }); // a tap shows which way to go
    animate(x, 0, spring());
  };

  const done = phase === "done", busy = phase === "confirming";
  const stage = busy ? "busy" : done ? "done" : "slide";
  const text = busy ? `${confirmingLabel}…` : done ? doneLabel : label;

  return (
    <div className={className} data-phase={phase} style={{ position: "relative", width: "100%", maxWidth: 340, userSelect: "none" }}>
      <div ref={track} style={{ position: "relative", height: H, borderRadius: corner(999), overflow: "hidden", background: FILL2, boxShadow: EDGE, opacity: disabled ? 0.5 : 1 }}>
        <motion.span aria-hidden style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingLeft: 24, fontSize: 14, fontWeight: 500, whiteSpace: "nowrap", opacity: labelOpacity }}>{label}</motion.span>
        <motion.div aria-hidden style={{ position: "absolute", inset: 0, background: done ? POSITIVE : INVERSE, transition: "background .3s", clipPath: clip, opacity: inkOpacity, color: done ? "#04140a" : ON_INVERSE }}>
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span key={stage}
              initial={reduce ? false : { opacity: 0, y: 8, filter: "blur(2px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={reduce ? undefined : { opacity: 0, y: -8, filter: "blur(2px)" }}
              transition={{ duration: 0.26 }}
              style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", paddingLeft: phase === "idle" || phase === "dragging" ? 24 : 0, paddingRight: phase === "idle" || phase === "dragging" ? 0 : 24, fontSize: 14, fontWeight: 500, whiteSpace: "nowrap" }}>
              {stage === "slide" ? <motion.span style={{ opacity: inkLabelOpacity }}>{text}</motion.span> : text}
            </motion.span>
          </AnimatePresence>
        </motion.div>
        <motion.button
          type="button"
          aria-label={`${label}. Press Enter to confirm.`}
          aria-disabled={disabled || phase !== "idle"}
          onClick={click} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up}
          style={{ x, position: "absolute", left: INSET, top: INSET, width: THUMB, height: THUMB, display: "grid", placeItems: "center", border: 0, borderRadius: corner(999), padding: 0, touchAction: "none", cursor: phase === "dragging" ? "grabbing" : disabled ? "default" : "grab", background: "var(--smoui-knob, Canvas)", color: "inherit", outlineOffset: 2 }}
        >
          <span style={{ position: "relative", width: 20, height: 20 }}>
            <motion.svg aria-hidden viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", inset: 0 }}
              animate={{ x: busy || done ? 6 : armed ? 2 : 0, opacity: busy || done ? 0 : 1, filter: busy || done ? "blur(2px)" : "blur(0px)" }} transition={SPRING.fade}>
              <Paths name="arrowRight" />
            </motion.svg>
            <motion.svg aria-hidden viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={POSITIVE} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", inset: 0 }}
              animate={{ opacity: done ? 1 : 0, scale: done ? 1 : 0.5 }} transition={SPRING.pop}>
              <Paths name="check" />
            </motion.svg>
            <AnimatePresence>
              {busy && (
                <motion.svg aria-hidden viewBox="0 0 24 24" width="24" height="24" fill="none" strokeWidth="2.5" strokeLinecap="round" style={{ position: "absolute", left: -2, top: -2 }}
                  initial={{ opacity: 0 }} animate={{ opacity: 1, rotate: 360 }} exit={{ opacity: 0, transition: { duration: 0.15 } }} transition={{ rotate: { duration: 0.7, repeat: Infinity, ease: "linear" }, opacity: { duration: 0.2, delay: 0.1 } }}>
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.15" />
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeDasharray="14 43" />
                </motion.svg>
              )}
            </AnimatePresence>
          </span>
        </motion.button>
      </div>
      <span aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{busy && `${confirmingLabel}…`}{done && doneLabel}</span>
    </div>
  );
}
