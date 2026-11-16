import { animate, useMotionValue, useReducedMotion, useTransform, type MotionStyle } from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { SPRING } from "./tokens";

/**
 * Two edges of a span on springs. The edge facing the move is stiff, the other
 * lags, so the span stretches across and settles at the new size.
 * The first call after `reset()` snaps instead of animating.
 */
export function useStretch() {
  const a = useMotionValue(0);
  const b = useMotionValue(0);
  const reduce = useReducedMotion();
  const ready = useRef(false);
  return {
    a,
    b,
    to(start: number, end: number) {
      if (reduce || !ready.current) {
        a.set(start);
        b.set(end);
        ready.current = true;
        return;
      }
      const fwd = end > b.get();
      animate(a, start, fwd ? SPRING.trail : SPRING.lead);
      animate(b, end, fwd ? SPRING.lead : SPRING.trail);
    },
    reset() {
      ready.current = false;
    },
  };
}

/**
 * A stretching highlight that marks one selected child. Placed before first
 * paint, re-measured on resize and font load, hidden until measured.
 * Give the container `position: relative`, register children with `item(i)`,
 * and spread `style` on an absolutely positioned motion element.
 */
export function useStretchTrack(active: number, axis: "x" | "y" = "x") {
  const s = useStretch();
  const els = useRef<(HTMLElement | null)[]>([]);
  const box = useRef<HTMLElement | null>(null);
  const [ready, setReady] = useState(false);
  const seen = useRef(false);
  const size = useTransform([s.a, s.b], ([a, b]: number[]) => b - a);

  const place = useCallback(
    (snap: boolean) => {
      const el = els.current[active];
      if (!el) return;
      if (snap) s.reset();
      const st = axis === "x" ? el.offsetLeft : el.offsetTop;
      s.to(st, st + (axis === "x" ? el.offsetWidth : el.offsetHeight));
      seen.current = true;
      setReady(true);
    },
    [active, axis], // eslint-disable-line react-hooks/exhaustive-deps
  );

  useLayoutEffect(() => place(!seen.current), [place]);
  useEffect(() => {
    const snap = () => place(true);
    const ro = box.current && new ResizeObserver(snap);
    if (box.current && ro) ro.observe(box.current);
    document.fonts?.ready.then(snap);
    return () => ro?.disconnect();
  }, [place]);

  return {
    item: (i: number) => (el: HTMLElement | null) => {
      els.current[i] = el;
    },
    container: (el: HTMLElement | null) => {
      box.current = el;
    },
    style: (axis === "x"
      ? { position: "absolute", left: 0, top: 0, bottom: 0, x: s.a, width: size, opacity: ready ? 1 : 0 }
      : { position: "absolute", left: 0, right: 0, top: 0, y: s.a, height: size, opacity: ready ? 1 : 0 }) as MotionStyle,
  };
}
