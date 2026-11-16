"use client";

import type { ReactNode } from "react";
import { useLayoutEffect, useRef, useState } from "react";

/**
 * Shows a demo at its real size, and shrinks it just enough to fit when the screen is too narrow for it, so nothing is cut off and nothing needs sideways scrolling.
 * Demos that are meant to run off the edge (marquees, carousels) are left alone: shrinking those to fit would make them useless.
 */
export function FitStage({ children }: { children: ReactNode }) {
  const inner = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(1);
  useLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    const measure = () => {
      const want = el.scrollWidth, have = el.clientWidth;
      const ratio = have / Math.max(1, want);
      setK(ratio >= 1 || ratio < 0.5 ? 1 : ratio);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    Array.from(el.children).forEach((c) => ro.observe(c));
    document.fonts?.ready.then(measure);
    const late = setTimeout(measure, 700); // demos that animate in settle after first paint
    return () => { ro.disconnect(); clearTimeout(late); };
  }, []);
  return (
    <div ref={inner} className="flex w-full" style={{ justifyContent: "safe center", alignItems: "center", transform: k < 1 ? `scale(${k})` : undefined, transformOrigin: "left center", height: "fit-content" }}>
      {children}
    </div>
  );
}
