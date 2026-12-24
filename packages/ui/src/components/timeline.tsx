import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, FILL3, INVERSE, ON_INVERSE, SPRING } from "./tokens";
import { ICONS } from "./icons";

export interface TimelineItem {
  title: string;
  time?: string;
  description?: string;
  icon?: ReactNode;
}

export interface TimelineProps {
  items: TimelineItem[];
  /** Index of the step in progress. Earlier ones are filled, later ones are outlined. Defaults to all done. */
  current?: number;
  className?: string;
}

/** A vertical timeline. As it scrolls into view the connector draws down, nodes pop in, and the current step pulses. */
export function Timeline({ items, current, className }: TimelineProps) {
  const reduce = useReducedMotion();
  const cur = current ?? items.length;
  return (
    <ol className={className} style={{ listStyle: "none", margin: 0, padding: 0, width: "100%", maxWidth: 380 }}>
      {items.map((it, i) => {
        const done = i < cur, now = i === cur;
        return (
          <li key={it.title} style={{ position: "relative", display: "flex", gap: 16, paddingBottom: i === items.length - 1 ? 0 : 26 }} aria-current={now ? "step" : undefined}>
            {i < items.length - 1 && (
              <span aria-hidden style={{ position: "absolute", left: 13, top: 30, bottom: 2, width: 2, borderRadius: 1, background: FILL3, overflow: "hidden" }}>
                <motion.span initial={reduce ? false : { scaleY: 0 }} whileInView={{ scaleY: done ? 1 : 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ ...SPRING.calm, delay: 0.15 + i * 0.12 }} style={{ display: "block", width: "100%", height: "100%", background: ACCENT, transformOrigin: "top" }} />
              </span>
            )}
            <span style={{ position: "relative", width: 28, height: 28, flexShrink: 0 }}>
              {now && !reduce && <motion.span aria-hidden animate={{ scale: [1, 1.8], opacity: [0.45, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }} style={{ position: "absolute", inset: 0, borderRadius: corner(999), background: ACCENT }} />}
              <motion.span
                initial={reduce ? false : { scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ ...SPRING.pop, delay: i * 0.12 }}
                style={{ position: "relative", display: "grid", placeItems: "center", width: 28, height: 28, borderRadius: 999, background: done ? INVERSE : now ? ACCENT : FILL3, color: done ? ON_INVERSE : now ? "var(--smoui-on-accent, Canvas)" : "inherit" }}
              >
                {it.icon ?? (done ? <svg aria-hidden viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d={ICONS.check[0].d} /></svg> : <span style={{ width: 8, height: 8, borderRadius: 999, background: "currentColor", opacity: now ? 1 : 0.4 }} />)}
              </motion.span>
            </span>
            <motion.div initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(3px)" }} whileInView={{ opacity: i > cur ? 0.5 : 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ default: { ...SPRING.soft, delay: 0.08 + i * 0.12 }, opacity: { duration: 0.3, delay: 0.08 + i * 0.12 }, filter: { duration: 0.3, delay: 0.08 + i * 0.12 } }} style={{ paddingTop: 3 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span style={{ fontSize: 15, fontWeight: 600 }}>{it.title}</span>
                {it.time && <span style={{ fontSize: 12, opacity: 0.55 }}>{it.time}</span>}
              </div>
              {it.description && <p style={{ margin: "4px 0 0", fontSize: 13, lineHeight: 1.5, opacity: 0.7 }}>{it.description}</p>}
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}
