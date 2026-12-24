import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { corner, SPRING } from "./tokens";

export interface LyricLine {
  /** Seconds when the line starts. */
  time: number;
  text: string;
}

export interface LyricsViewProps {
  lines: LyricLine[];
  /** Playhead in seconds. The line it falls in is the active one. */
  currentTime: number;
  /** A line was pressed. Seek to its time. */
  onSeek?: (seconds: number) => void;
  height?: number;
  /** Accessible name. */
  label?: string;
  className?: string;
}

/** Time-synced lyrics. The line being sung is large and sharp, the rest fade and blur with distance, the list glides to keep the active line centred, and pressing a line seeks to it. */
export function LyricsView({ lines, currentTime, onSeek, height = 320, label = "Lyrics", className }: LyricsViewProps) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLElement | null)[]>([]);
  const active = lines.reduce((a, l, i) => (l.time <= currentTime ? i : a), 0);

  useEffect(() => {
    const el = rows.current[active], c = box.current;
    if (!el || !c) return;
    c.scrollTo({ top: el.offsetTop - c.clientHeight / 2 + el.offsetHeight / 2, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  const mask = "linear-gradient(to bottom, transparent, #000 22%, #000 78%, transparent)";
  return (
    <div
      ref={box}
      role="region"
      aria-label={label}
      tabIndex={0}
      className={className}
      style={{ height, overflowY: "auto", padding: `${height / 2 - 24}px 20px`, scrollbarWidth: "none", WebkitMaskImage: mask, maskImage: mask, borderRadius: corner(20) }}
    >
      <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 10 }}>
        {lines.map((l, i) => {
          const d = Math.abs(i - active);
          return (
            <li key={`${l.time}-${i}`} ref={(el) => { rows.current[i] = el; }} aria-current={i === active ? "true" : undefined}>
              <motion.button
                type="button"
                onClick={() => onSeek?.(l.time)}
                initial={false}
                animate={{ opacity: i === active ? 1 : Math.max(0.18, 0.55 - d * 0.14), scale: i === active ? 1 : 0.94, filter: reduce ? "blur(0px)" : `blur(${i === active ? 0 : Math.min(d, 3) * 0.7}px)` }}
                transition={reduce ? { duration: 0 } : SPRING.calm}
                style={{ display: "block", width: "100%", padding: "4px 0", border: 0, background: "none", color: "inherit", font: "inherit", fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.2, textAlign: "left", cursor: onSeek ? "pointer" : "default", transformOrigin: "left center", borderRadius: corner(8) }}
              >
                {l.text}
              </motion.button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
