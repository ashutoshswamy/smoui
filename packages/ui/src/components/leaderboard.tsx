import { useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FILL2, SPRING } from "./tokens";
import { Avatar } from "./avatar";
import { Counter } from "./counter";
import { useCorner } from "./style-provider";

export interface LeaderboardRow {
  id: string;
  label: string;
  value: number;
  /** Photo URL. Without one, an avatar is generated from the label. */
  avatar?: string;
}
export interface LeaderboardProps {
  rows: LeaderboardRow[];
  /** Rows to show. Everything is ranked; the rest are hidden. */
  limit?: number;
  suffix?: string;
  className?: string;
}

/** Ranked bars. Rows are sorted by value, so when values change they slide into their new rank on a spring, bars regrow from the left and numbers count to their new value. */
export function Leaderboard({ rows, limit, suffix, className }: LeaderboardProps) {
  const cornerOf = useCorner();
  const reduce = useReducedMotion();
  const ranked = useMemo(() => [...rows].sort((a, b) => b.value - a.value).slice(0, limit ?? rows.length), [rows, limit]);
  const max = Math.max(1, ...ranked.map((r) => r.value));
  return (
    <ol className={className} style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8, width: "100%", maxWidth: 380 }}>
      {ranked.map((r, i) => (
        <motion.li key={r.id} layout={!reduce} transition={SPRING.soft} style={{ display: "grid", gridTemplateColumns: "20px 36px 1fr auto", alignItems: "center", gap: 12, padding: "8px 14px 8px 12px", borderRadius: cornerOf(16), background: FILL2, boxShadow: EDGE }}>
          <span aria-label={`Rank ${i + 1}`} style={{ fontSize: 13, fontWeight: 600, opacity: i === 0 ? 1 : 0.5, fontVariantNumeric: "tabular-nums" }}>{i + 1}</span>
          <Avatar name={r.label} src={r.avatar} size={36} />
          <span style={{ minWidth: 0 }}>
            <span style={{ display: "block", fontSize: 14, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.label}</span>
            <span aria-hidden style={{ display: "block", height: 6, marginTop: 6, borderRadius: 999, background: "color-mix(in srgb, currentColor 8%, transparent)", overflow: "hidden" }}>
              <motion.span initial={false} animate={{ scaleX: r.value / max }} transition={reduce ? { duration: 0 } : SPRING.calm} style={{ display: "block", height: "100%", borderRadius: corner(999), background: ACCENT, transformOrigin: "left" }} />
            </span>
          </span>
          <span style={{ fontSize: 14, fontWeight: 600, minWidth: 48, textAlign: "right" }}><Counter to={r.value} suffix={suffix} duration={0.8} /></span>
        </motion.li>
      ))}
    </ol>
  );
}
