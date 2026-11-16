import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

export interface ScrollFillTextProps {
  text: string;
  /** Controlled progress 0-1. Without it, scroll position drives the fill. */
  progress?: number;
  /** For demos: loop the fill on its own, ignoring scroll. */
  autoplay?: boolean;
  className?: string;
}

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const a = i / n, b = (i + 1) / n;
  const opacity = useTransform(p, [a, b], [0.16, 1]);
  return <motion.span style={{ opacity, display: "inline-block" }}>{w}{" "}</motion.span>;
}

/** Words light up one by one as you scroll past, like reading ink onto the page. */
export function ScrollFillText({ text, progress, autoplay = false, className }: ScrollFillTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.45"] });
  const own = useMotionValue(0);
  const p = progress !== undefined || autoplay ? own : scrollYProgress;
  const words = text.split(" ");

  useEffect(() => {
    if (progress !== undefined) { own.set(progress); return; }
    if (!autoplay || reduce) return;
    const c = animate(own, [0, 1, 1, 0], { duration: 7, times: [0, 0.6, 0.85, 1], ease: "easeInOut", repeat: Infinity });
    return () => c.stop();
  }, [progress, autoplay, reduce, own]);

  if (reduce) return <p ref={ref} className={className} style={{ margin: 0 }}>{text}</p>;
  return (
    <p ref={ref} className={className} aria-label={text} style={{ margin: 0 }}>
      <span aria-hidden>{words.map((w, i) => <Word key={i} w={w} i={i} n={words.length} p={p} />)}</span>
    </p>
  );
}
