import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";

export interface ProximityTextProps {
  text: string;
  /** Distance in px at which letters start to react. */
  radius?: number;
  /** Largest scale a letter reaches. */
  scale?: number;
  /** Opacity of letters the pointer is not near. Default 0.55; use 1 for a headline that should read at full strength. */
  restOpacity?: number;
  /** CSS padding around the text, which is also the reach beyond its edges. Default "0.4em 0.3em". */
  padding?: string;
  className?: string;
}

interface Mv { k: MotionValue<number> }

function Ch({ c, i, scale, rest, reg }: { c: string; i: number; scale: number; rest: number; reg: (i: number, el: HTMLElement | null, mv: Mv) => void }) {
  const k = useSpring(useMotionValue(0), { stiffness: 320, damping: 24 });
  const sy = useTransform(k, (v) => 1 + v * (scale - 1));
  const sx = useTransform(k, (v) => 1 + v * 0.1);
  const y = useTransform(k, (v) => -v * 2);
  const opacity = useTransform(k, (v) => rest + (1 - rest) * v);
  return (
    <motion.span ref={(el) => reg(i, el, { k })} style={{ display: "inline-block", whiteSpace: "pre", scaleX: sx, scaleY: sy, y, opacity, transformOrigin: "50% 80%" }}>
      {c === " " ? " " : c}
    </motion.span>
  );
}

/** Letters swell and lift as the cursor nears them, strongest right under the pointer, and settle back on springs. Words stay whole when the line wraps. */
export function ProximityText({ text, radius = 90, scale = 1.35, restOpacity = 0.55, padding = "0.4em 0.3em", className }: ProximityTextProps) {
  const reduce = useReducedMotion();
  const els = useRef<(HTMLElement | null)[]>([]);
  const mvs = useRef<Mv[]>([]);
  const reg = (i: number, el: HTMLElement | null, mv: Mv) => { els.current[i] = el; mvs.current[i] = mv; };
  const move = (e: React.PointerEvent) => {
    els.current.forEach((el, i) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      mvs.current[i].k.set(Math.max(0, 1 - d / radius) ** 1.6);
    });
  };
  const rest = () => mvs.current.forEach((m) => m.k.set(0));
  if (reduce) return <span className={className}>{text}</span>;
  return (
    <span className={className} aria-label={text} onPointerMove={move} onPointerLeave={rest} style={{ display: "inline-block", padding, cursor: "default" }}>
      <span aria-hidden>
        {(() => {
          let n = 0;
          return text.split(/( )/).map((w, wi) => w === " "
            ? <span key={wi} style={{ whiteSpace: "pre" }}> </span>
            : <span key={wi} style={{ display: "inline-block", whiteSpace: "nowrap" }}>{[...w].map((c) => { const i = n++; return <Ch key={i} c={c} i={i} scale={scale} rest={restOpacity} reg={reg} />; })}</span>);
        })()}
      </span>
    </span>
  );
}
