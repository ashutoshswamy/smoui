import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FILL2, FILL3, POSITIVE, SPRING } from "./tokens";
import { Counter } from "./counter";
import { Icon } from "./icon";
import { fmtWith } from "./size";

export interface GoalStatProps {
  label: string;
  value: number;
  goal: number;
  prefix?: string;
  suffix?: string;
  /** Short line under the numbers, e.g. "9 days left". Replaced by "Goal reached" once met. */
  note?: string;
  className?: string;
}

/** A number chasing a target. The ring fills to the share done while the figure beside it counts up, and it turns green and ticks when the goal is met. */
export function GoalStat({ label, value, goal, prefix = "", suffix = "", note, className }: GoalStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const share = goal > 0 ? Math.min(1, value / goal) : 0;
  const done = value >= goal;
  const fmt = fmtWith(undefined, prefix, suffix);
  const R = 40, C = 2 * Math.PI * R;
  return (
    <div ref={ref} className={className} style={{ display: "flex", alignItems: "center", gap: 20, padding: 20, borderRadius: corner(28), background: FILL2, boxShadow: EDGE, minWidth: 280 }}>
      <div role="img" aria-label={`${label}: ${Math.round(share * 100)} percent of goal`} style={{ position: "relative", width: 100, height: 100, flex: "none" }}>
        <svg aria-hidden viewBox="0 0 100 100" width="100" height="100" style={{ rotate: "-90deg", color: done ? POSITIVE : ACCENT, transition: "color .4s" }}>
          <circle cx="50" cy="50" r={R} fill="none" stroke={FILL3} strokeWidth="10" />
          <motion.circle cx="50" cy="50" r={R} fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" strokeDasharray={C} initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: inView ? C * (1 - share) : C }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 70, damping: 20, delay: 0.1 }} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>
          {done ? <motion.span initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={SPRING.pop} style={{ display: "grid", color: POSITIVE }}><Icon name="check" size={34} strokeWidth={2.5} /></motion.span> : <Counter to={Math.round(share * 100)} suffix="%" />}
        </div>
      </div>
      <div style={{ minWidth: 0 }}>
        <p style={{ margin: 0, fontSize: 13, opacity: 0.65 }}>{label}</p>
        <p style={{ margin: "2px 0 0", fontSize: 28, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.1 }}><Counter to={value} prefix={prefix} suffix={suffix} tabular={false} /></p>
        <p style={{ margin: "4px 0 0", fontSize: 13, opacity: 0.65 }}>of {fmt(goal)}</p>
        <p style={{ margin: "8px 0 0", fontSize: 13, fontWeight: 500, color: done ? POSITIVE : "inherit", opacity: done ? 1 : 0.8 }}>{done ? "Goal reached" : note ?? `${fmt(goal - value)} to go`}</p>
      </div>
    </div>
  );
}
