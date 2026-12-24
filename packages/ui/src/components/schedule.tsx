import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ACCENT, corner, FILL2, INK, LIFT, ON_ACCENT, SPRING, tone } from "./tokens";

export interface ScheduleEvent {
  id: string;
  title: string;
  /** "09:30", 24-hour. */
  start: string;
  end: string;
  /** Line under the title, e.g. a room. */
  where?: string;
}

export interface ScheduleProps {
  events: ScheduleEvent[];
  /** First and last hour shown. */
  from?: number;
  to?: number;
  /** Time for the "now" line, "11:20". Omit for the real time; "" hides it. */
  now?: string;
  /** Pixels per hour. */
  hour?: number;
  className?: string;
}

const mins = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + (m || 0); };
const fmt = (n: number) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;

/** A day view. Events rise into their slots, overlapping ones share the width, the open one grows to show its details, and a "now" line with a pulsing dot marks the time. */
export function Schedule({ events, from = 8, to = 18, now, hour = 60, className }: ScheduleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<string | null>(null);
  const clock = now ?? (() => { const d = new Date(); return fmt(d.getHours() * 60 + d.getMinutes()); })();
  const nowM = clock ? mins(clock) : -1;
  const y = (m: number) => ((m - from * 60) / 60) * hour;

  // greedy lane assignment so overlapping events sit side by side
  const sorted = [...events].sort((a, b) => mins(a.start) - mins(b.start));
  const lanes: number[] = [];
  const placed = sorted.map((e) => {
    let l = lanes.findIndex((end) => end <= mins(e.start));
    if (l < 0) { l = lanes.length; lanes.push(0); }
    lanes[l] = mins(e.end);
    return { e, l };
  });
  const group = (e: ScheduleEvent) => { const s = mins(e.start), en = mins(e.end); return placed.filter(({ e: o }) => mins(o.start) < en && mins(o.end) > s); };

  return (
    <div ref={ref} className={className} style={{ position: "relative", width: "100%", height: (to - from) * hour + 8, paddingTop: 8 }}>
      {Array.from({ length: to - from + 1 }, (_, i) => (
        <div key={i} aria-hidden style={{ position: "absolute", left: 0, right: 0, top: 8 + i * hour, height: 1, background: FILL2 }}>
          <span style={{ position: "absolute", left: 0, top: -9, width: 44, fontSize: 11.5, opacity: 0.5, fontVariantNumeric: "tabular-nums", background: "transparent" }}>{String(from + i).padStart(2, "0")}:00</span>
        </div>
      ))}
      <div style={{ position: "absolute", left: 52, right: 0, top: 8, bottom: 0 }}>
        {placed.map(({ e, l }, k) => {
          const g = group(e), cols = Math.max(...g.map((x) => x.l)) + 1;
          const top = y(mins(e.start)), h = Math.max(26, y(mins(e.end)) - top - 3), isOpen = open === e.id;
          return (
            <motion.button
              key={e.id} type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : e.id)}
              initial={reduce ? false : { opacity: 0, y: 14, scale: 0.96 }} animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 14, scale: 1, height: isOpen ? Math.max(h, 76) : h, zIndex: isOpen ? 3 : 1 }}
              whileHover={reduce ? undefined : { x: 2 }}
              transition={{ default: { ...SPRING.settle, delay: inView ? k * 0.06 : 0 }, height: SPRING.soft, opacity: { duration: 0.25 } }}
              style={{ position: "absolute", top, left: `calc(${(l / cols) * 100}% + ${l ? 3 : 0}px)`, width: `calc(${100 / cols}% - ${l ? 3 : 0}px)`, padding: "6px 10px", border: 0, borderRadius: corner(14), background: isOpen ? ACCENT : tone(l % 2 ? 22 : 32), boxShadow: LIFT, color: isOpen ? ON_ACCENT : INK, font: "inherit", textAlign: "left", cursor: "pointer", overflow: "hidden", transition: "background .2s, color .2s" }}
            >
              <span style={{ display: "block", fontSize: 13, fontWeight: 600, lineHeight: 1.25, whiteSpace: isOpen ? "normal" : "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{e.title}</span>
              <span style={{ display: "block", fontSize: 11.5, opacity: 0.75, marginTop: 1, fontVariantNumeric: "tabular-nums" }}>{e.start}–{e.end}{isOpen && e.where ? ` · ${e.where}` : ""}</span>
            </motion.button>
          );
        })}
        {nowM >= from * 60 && nowM <= to * 60 && (
          <div aria-label={`Now, ${clock}`} role="img" style={{ position: "absolute", left: -6, right: 0, top: y(nowM), height: 2, background: ACCENT, borderRadius: 1, zIndex: 4, pointerEvents: "none" }}>
            <span style={{ position: "absolute", left: 0, top: -4, width: 10, height: 10, borderRadius: 99, background: ACCENT }} />
            {!reduce && <motion.span aria-hidden animate={{ scale: [1, 2.8], opacity: [0.5, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }} style={{ position: "absolute", left: 0, top: -4, width: 10, height: 10, borderRadius: 99, background: ACCENT }} />}
          </div>
        )}
      </div>
    </div>
  );
}
