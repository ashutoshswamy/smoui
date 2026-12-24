import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FILL2, ON_ACCENT, SPRING } from "./tokens";
import { Icon } from "./icon";

export interface LiveCaptionsProps {
  /** The whole transcript. */
  text: string;
  wordsPerSecond?: number;
  autoPlay?: boolean;
  loop?: boolean;
  onEnd?: () => void;
  className?: string;
}

/** Words light up as they are spoken: said ones settle back, the current one is solid, the rest wait faintly. A play button scrubs the same clock. */
export function LiveCaptions({ text, wordsPerSecond = 3, autoPlay = true, loop = true, onEnd, className }: LiveCaptionsProps) {
  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);
  const [i, setI] = useState(autoPlay ? 0 : -1);
  const [on, setOn] = useState(autoPlay);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => setI((v) => {
      if (v + 1 < words.length) return v + 1;
      if (loop) return 0;
      setOn(false); onEnd?.(); return v;
    }), 1000 / wordsPerSecond);
    return () => clearInterval(t);
  }, [on, words.length, wordsPerSecond, loop]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className={className} style={{ display: "grid", gap: 14, maxWidth: 420 }}>
      <p aria-label={text} style={{ margin: 0, fontSize: 22, lineHeight: 1.4, fontWeight: 500, letterSpacing: "-0.01em" }}>
        {words.map((w, k) => {
          const state = k === i ? "now" : k < i ? "said" : "next";
          return (
            <motion.span key={k} aria-hidden initial={false} animate={{ opacity: state === "now" ? 1 : state === "said" ? 0.5 : 0.16, y: state === "now" && !reduce ? -1 : 0 }} transition={SPRING.fade}
              style={{ display: "inline-block", marginRight: "0.28em", padding: "0 0.14em", marginLeft: "-0.14em", borderRadius: corner(8), background: state === "now" ? ACCENT : "transparent", color: state === "now" ? ON_ACCENT : "inherit", transition: "background .15s, color .15s" }}>{w}</motion.span>
          );
        })}
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <motion.button type="button" aria-label={on ? "Pause captions" : "Play captions"} onClick={() => { if (!on && i >= words.length - 1) setI(-1); setOn(!on); }} whileTap={{ scale: 0.9 }} transition={SPRING.pop}
          style={{ border: 0, width: 36, height: 36, borderRadius: corner(999), background: FILL2, boxShadow: EDGE, color: "inherit", cursor: "pointer", display: "grid", placeItems: "center", padding: 0 }}><Icon name={on ? "pauseSolid" : "playSolid"} size={16} /></motion.button>
        <span aria-hidden style={{ position: "relative", flex: 1, height: 4, borderRadius: 99, background: FILL2, overflow: "hidden" }}>
          <motion.span initial={false} animate={{ scaleX: Math.max(0, i + 1) / words.length }} transition={SPRING.calm} style={{ position: "absolute", inset: 0, transformOrigin: "left", background: ACCENT, borderRadius: corner(999) }} />
        </span>
      </div>
    </div>
  );
}
