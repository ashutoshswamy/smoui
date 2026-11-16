import { motion, useReducedMotion } from "motion/react";
import { StatCard, type StatCardProps } from "./stat-card";
import { SPRING } from "./tokens";

export interface KpiGridProps {
  items: StatCardProps[];
  /** Fixed column count. Left out, tiles wrap to fit (at least 200px each). */
  columns?: number;
  /** Heading above the grid. */
  title?: string;
  className?: string;
}

/** A row of headline numbers. Tiles rise in one after another when scrolled into view, then each value counts up, its delta turns with its sign and its trend line draws. */
export function KpiGrid({ items, columns, title, className }: KpiGridProps) {
  const reduce = useReducedMotion();
  return (
    <section className={className} aria-label={title} style={{ display: "grid", gap: 14, width: "100%" }}>
      {title && <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>{title}</h3>}
      <div style={{ display: "grid", gap: 12, gridTemplateColumns: columns ? `repeat(${columns}, minmax(0, 1fr))` : "repeat(auto-fit, minmax(200px, 1fr))" }}>
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={reduce ? { duration: 0 } : { ...SPRING.fade, delay: i * 0.06 }}
            style={{ display: "grid" }}
          >
            <StatCard {...item} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
