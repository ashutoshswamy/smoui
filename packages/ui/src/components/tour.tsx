import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL3, LIFT, ON_ACCENT, SPRING, SURFACE } from "./tokens";
import { Portal } from "./overlay";

export interface TourStep {
  /** CSS selector of the element to spotlight. */
  target: string;
  title: string;
  body?: string;
}

export interface TourProps {
  steps: TourStep[];
  /** Content of the button that starts the tour. Omit and control with `open`. */
  trigger?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Called when the last step is finished. */
  onFinish?: () => void;
  triggerClassName?: string;
}

const PAD = 8, CARD = 300;

/** A product tour. A spotlight glides from one element to the next, stretching on springs, and a card with the step beside it. Arrow keys move, Escape ends. */
export function Tour({ steps, trigger, open: controlled, onOpenChange, onFinish, triggerClassName }: TourProps) {
  const [inner, setInner] = useState(false);
  const open = controlled ?? inner;
  const set = (v: boolean) => { setInner(v); onOpenChange?.(v); };
  const [i, setI] = useState(0);
  const [card, setCard] = useState<{ left: number; top: number } | null>(null);
  const reduce = useReducedMotion();
  const anchor = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0), w = useMotionValue(0), h = useMotionValue(0);
  const first = useRef(true);
  const step = steps[i];

  useEffect(() => { if (open) { setI(0); first.current = true; } }, [open]);

  useEffect(() => {
    if (!open || !step) return;
    const el = document.querySelector<HTMLElement>(step.target);
    if (!el) return;
    el.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    let raf = 0, timer = 0;
    const place = () => {
      const r = el.getBoundingClientRect();
      const t = { x: r.left - PAD, y: r.top - PAD, w: r.width + PAD * 2, h: r.height + PAD * 2 };
      if (first.current || reduce) { x.set(t.x); y.set(t.y); w.set(t.w); h.set(t.h); first.current = false; }
      else { animate(x, t.x, SPRING.lead); animate(y, t.y, SPRING.lead); animate(w, t.w, SPRING.trail); animate(h, t.h, SPRING.trail); }
      const below = t.y + t.h + 14 + 170 < window.innerHeight;
      setCard({ left: Math.max(12, Math.min(window.innerWidth - CARD - 12, t.x + t.w / 2 - CARD / 2)), top: below ? t.y + t.h + 14 : Math.max(12, t.y - 14 - 170) });
    };
    timer = window.setTimeout(place, reduce ? 0 : 280);
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const r = el.getBoundingClientRect(); x.set(r.left - PAD); y.set(r.top - PAD); w.set(r.width + PAD * 2); h.set(r.height + PAD * 2); }); };
    window.addEventListener("resize", on);
    return () => { clearTimeout(timer); cancelAnimationFrame(raf); window.removeEventListener("resize", on); };
  }, [open, i]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") set(false);
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") setI((n) => Math.max(0, n - 1));
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }); // eslint-disable-line react-hooks/exhaustive-deps

  const next = () => { if (i >= steps.length - 1) { set(false); onFinish?.(); } else setI(i + 1); };
  const d = useTransform([x, y, w, h], ([X, Y, W, H]: number[]) => {
    const r = 14, vw = typeof window === "undefined" ? 0 : window.innerWidth, vh = typeof window === "undefined" ? 0 : window.innerHeight;
    return `M0 0H${vw}V${vh}H0Z M${X + r} ${Y}H${X + W - r}A${r} ${r} 0 0 1 ${X + W} ${Y + r}V${Y + H - r}A${r} ${r} 0 0 1 ${X + W - r} ${Y + H}H${X + r}A${r} ${r} 0 0 1 ${X} ${Y + H - r}V${Y + r}A${r} ${r} 0 0 1 ${X + r} ${Y}Z`;
  });

  return (
    <>
      {trigger !== undefined && <motion.button ref={anchor} type="button" className={triggerClassName} onClick={() => set(true)} whileTap={{ scale: 0.96 }} transition={SPRING.pop}>{trigger}</motion.button>}
      <AnimatePresence>
        {open && step && (
          <Portal anchor={anchor} z={1100}>
            <motion.svg key="mask" aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => set(false)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "auto" }}>
              <motion.path d={d} fillRule="evenodd" fill="color-mix(in srgb, #000 56%, transparent)" />
            </motion.svg>
            {card && (
              <motion.div
                key="card" role="dialog" aria-label={step.title}
                initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1, left: card.left, top: card.top }} exit={{ opacity: 0, transition: { duration: 0.1 } }}
                transition={reduce ? { duration: 0 } : { left: SPRING.soft, top: SPRING.soft, default: SPRING.settle, opacity: { duration: 0.15 } }}
                style={{ position: "absolute", width: CARD, background: SURFACE, boxShadow: EDGE, borderRadius: corner(20), padding: 18, pointerEvents: "auto" }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={i} initial={{ opacity: 0, y: 6, filter: "blur(3px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -6, filter: "blur(3px)" }} transition={FADE_BLUR}>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>{step.title}</div>
                    {step.body && <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.55, opacity: 0.75 }}>{step.body}</p>}
                  </motion.div>
                </AnimatePresence>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 16 }}>
                  <span aria-label={`Step ${i + 1} of ${steps.length}`} style={{ display: "flex", gap: 5 }}>
                    {steps.map((_, k) => <motion.i key={k} animate={{ width: k === i ? 18 : 6, opacity: k === i ? 1 : 0.35 }} transition={SPRING.settle} style={{ height: 6, borderRadius: 3, background: k === i ? ACCENT : "currentColor" }} />)}
                  </span>
                  <span style={{ display: "flex", gap: 6 }}>
                    {i > 0 && <button type="button" onClick={() => setI(i - 1)} style={{ border: 0, borderRadius: corner(999), padding: "7px 12px", background: FILL3, color: "inherit", font: "inherit", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Back</button>}
                    <button type="button" onClick={next} autoFocus style={{ border: 0, borderRadius: corner(999), padding: "7px 14px", background: ACCENT, boxShadow: LIFT, color: ON_ACCENT, font: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>{i === steps.length - 1 ? "Done" : "Next"}</button>
                  </span>
                </div>
              </motion.div>
            )}
          </Portal>
        )}
      </AnimatePresence>
    </>
  );
}
