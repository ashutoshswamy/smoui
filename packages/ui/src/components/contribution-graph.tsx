import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { corner, FILL2, INVERSE, ON_INVERSE, SPRING, tone } from "./tokens";

export interface ContributionDay {
  /** YYYY-MM-DD. */
  date: string;
  value: number;
}

export interface ContributionGraphProps {
  data: ContributionDay[];
  /** Weeks to show, ending with the week of `end`. Default 26. */
  weeks?: number;
  /** Last day shown, YYYY-MM-DD. Default: the latest date in the data. */
  end?: string;
  /** What a value counts, for the tooltip. Default "contributions". */
  unit?: string;
  className?: string;
}

const DAY = 86400000, CELL = 12, GAP = 3, MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const utc = (s: string) => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); };
const key = (t: number) => new Date(t).toISOString().slice(0, 10);
const LEVELS = [FILL2, tone(24), tone(44), tone(68), tone(100)];

/** A calendar of days as squares, darker for busier ones. They pop in column by column; point at one for its date and count. */
export function ContributionGraph({ data, weeks = 26, end, unit = "contributions", className }: ContributionGraphProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hot, setHot] = useState<{ c: number; r: number } | null>(null);

  const { cols, level, byDate, months } = useMemo(() => {
    const map = new Map(data.map((d) => [d.date, d.value]));
    const last = utc(end ?? data.reduce((m, d) => (d.date > m ? d.date : m), data[0]?.date ?? "1970-01-01"));
    const lastSun = last - new Date(last).getUTCDay() * DAY, first = lastSun - (weeks - 1) * 7 * DAY;
    const vals = [...map.values()].filter((v) => v > 0).sort((a, b) => a - b);
    const q = (p: number) => vals[Math.min(vals.length - 1, Math.floor(p * vals.length))] ?? 1;
    const cut = [q(0.25), q(0.5), q(0.75)];
    const level = (v: number) => (v <= 0 ? 0 : v <= cut[0] ? 1 : v <= cut[1] ? 2 : v <= cut[2] ? 3 : 4);
    const cols = Array.from({ length: weeks }, (_, c) => Array.from({ length: 7 }, (_, r) => { const t = first + (c * 7 + r) * DAY; return t > last ? null : key(t); }));
    const months: { c: number; m: string }[] = []; let prev = -1;
    cols.forEach((col, c) => { const d = col.find(Boolean); if (!d) return; const m = new Date(utc(d)).getUTCMonth(); if (m !== prev) { months.push({ c, m: MONTHS[m] }); prev = m; } });
    return { cols, level, byDate: map, months };
  }, [data, weeks, end]);

  const total = [...byDate.values()].reduce((s, v) => s + v, 0);
  const hd = hot ? cols[hot.c][hot.r] : null;
  return (
    <div ref={ref} className={className} style={{ maxWidth: "100%", overflowX: "auto", paddingBottom: 4 }}>
      <div role="img" aria-label={`${total} ${unit} over ${weeks} weeks`} onPointerLeave={() => setHot(null)} style={{ position: "relative", width: 28 + weeks * (CELL + GAP), paddingTop: 20 }}>
        {months.map((m) => <span key={m.c} style={{ position: "absolute", left: 28 + m.c * (CELL + GAP), top: 0, fontSize: 11, opacity: 0.55 }}>{m.m}</span>)}
        {["Mon", "Wed", "Fri"].map((d, i) => <span key={d} style={{ position: "absolute", left: 0, top: 20 + (1 + i * 2) * (CELL + GAP) - 1, fontSize: 10, opacity: 0.5, lineHeight: `${CELL}px` }}>{d}</span>)}
        <div style={{ display: "flex", gap: GAP, marginLeft: 28 }}>
          {cols.map((col, c) => (
            <div key={c} style={{ display: "grid", gap: GAP }}>
              {col.map((d, r) => d === null ? <span key={r} style={{ width: CELL, height: CELL }} /> : (
                <motion.span key={r} onPointerEnter={() => setHot({ c, r })} initial={reduce ? false : { scale: 0, opacity: 0 }} animate={inView ? { scale: hot && hot.c === c && hot.r === r ? 1.35 : 1, opacity: 1 } : {}} transition={{ scale: SPRING.pop, opacity: { duration: 0.2, delay: reduce ? 0 : c * 0.014 } }} style={{ width: CELL, height: CELL, borderRadius: 3.5, background: LEVELS[level(byDate.get(d) ?? 0)] }} />
              ))}
            </div>
          ))}
        </div>
        <AnimatePresence>
          {hot && hd && (
            <div key="tip" style={{ position: "absolute", left: 28 + hot.c * (CELL + GAP) + CELL / 2, top: 20 + hot.r * (CELL + GAP) - 8, transform: "translate(-50%, -100%)", zIndex: 5, pointerEvents: "none" }}>
              <motion.div initial={{ opacity: 0, y: 4, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={SPRING.pop} style={{ background: INVERSE, color: ON_INVERSE, borderRadius: corner(10), padding: "6px 10px", fontSize: 12, whiteSpace: "nowrap" }}>
                <b>{byDate.get(hd) ?? 0}</b> {unit}, {new Date(utc(hd)).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })}
              </motion.div>
            </div>
          )}
        </AnimatePresence>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 4, marginTop: 10, fontSize: 11, opacity: 0.6 }}>
          Less{LEVELS.map((l, i) => <span key={i} aria-hidden style={{ width: CELL, height: CELL, borderRadius: 3.5, background: l }} />)}More
        </div>
      </div>
    </div>
  );
}
