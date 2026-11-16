import { useEffect, useRef, useState } from "react";

/** Width of an element, kept current with ResizeObserver. Internal. */
export function useWidth<T extends HTMLElement>(initial = 360) {
  const ref = useRef<T>(null);
  const [w, setW] = useState(initial);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth || initial));
    ro.observe(el);
    setW(el.clientWidth || initial);
    return () => ro.disconnect();
  }, [initial]);
  return [ref, w] as const;
}

/** Smooth path through points (cardinal spline), clamped to a vertical range. Internal. */
export function smooth(pts: [number, number][], lo: number, hi: number) {
  const y = (v: number) => Math.min(hi, Math.max(lo, v));
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    d += `C${p1[0] + (p2[0] - p0[0]) / 6},${y(p1[1] + (p2[1] - p0[1]) / 6)} ${p2[0] - (p3[0] - p1[0]) / 6},${y(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]},${p2[1]}`;
  }
  return d;
}

/** Value formatter from a function or serializable prefix/suffix. Internal. */
export const fmtWith = (format?: (v: number) => string, prefix = "", suffix = "") =>
  format ?? ((v: number) => prefix + v.toLocaleString() + suffix);
