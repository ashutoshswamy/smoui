import { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export interface StreamingTextProps {
  text: string;
  /** Characters per second. */
  speed?: number;
  /** Change this value to replay the stream. */
  replayKey?: string | number;
  className?: string;
}

/** Types text out like a streamed reply, with a blinking caret. */
export function StreamingText({ text, speed = 45, replayKey, className }: StreamingTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const wrap = useRef<HTMLSpanElement>(null);
  const inView = useInView(wrap, { once: true });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      el.textContent = text;
      return;
    }
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const n = Math.min(text.length, Math.floor(((now - start) / 1000) * speed));
      el.textContent = text.slice(0, n);
      if (n < text.length) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, text, speed, reduce, replayKey]);

  return (
    <span ref={wrap} className={className} aria-label={text}>
      <span ref={ref} aria-hidden>{reduce ? text : ""}</span>
      <motion.span
        aria-hidden
        animate={reduce ? undefined : { opacity: [1, 1, 0, 0] }}
        transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
        style={{ display: "inline-block", width: "0.08em", height: "1em", marginLeft: 2, background: "currentColor", verticalAlign: "text-bottom" }}
      />
    </span>
  );
}
