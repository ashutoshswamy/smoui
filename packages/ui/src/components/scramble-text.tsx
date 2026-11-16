import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";

export interface ScrambleTextProps {
  text: string;
  /** Seconds to fully resolve. */
  duration?: number;
  /** Characters used while scrambling. */
  chars?: string;
  /** Re-run when the pointer enters. */
  replayOnHover?: boolean;
  className?: string;
}

/** Text decodes from noise into place when it enters view. */
export function ScrambleText({
  text,
  duration = 0.9,
  chars = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&",
  replayOnHover = true,
  className,
}: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const raf = useRef(0);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();

  const run = () => {
    const el = ref.current;
    if (!el || reduce) return;
    cancelAnimationFrame(raf.current);
    el.style.minWidth = `${el.offsetWidth}px`; // hold width so layout does not jitter
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / (duration * 1000), 1);
      const settled = Math.floor(p * text.length);
      el.textContent = text
        .split("")
        .map((c, i) => (c === " " || i < settled ? c : chars[Math.floor(Math.random() * chars.length)]))
        .join("");
      if (p < 1) raf.current = requestAnimationFrame(tick);
      else el.style.minWidth = "";
    };
    raf.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (inView) run();
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, text]);

  return (
    <span aria-label={text} className={className} onPointerEnter={replayOnHover ? run : undefined}>
      <span ref={ref} aria-hidden style={{ display: "inline-block", whiteSpace: "pre" }}>
        {text}
      </span>
    </span>
  );
}
