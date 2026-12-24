import { useRef } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Avatar } from "./avatar";
import { Icon } from "./icon";
import type { IconName } from "./icons";
import { corner, FILL2, FILL3, SPRING } from "./tokens";

export interface FeedItem {
  id: string;
  /** Who did it. Gets a mesh avatar. */
  name: string;
  /** What they did, e.g. "commented on". */
  action: string;
  /** What it was done to, shown bold. */
  target?: string;
  time: string;
  /** Small badge on the avatar. */
  icon?: IconName;
  /** Extra content under the line, e.g. a quote. */
  detail?: ReactNode;
}

export interface ActivityFeedProps {
  items: FeedItem[];
  className?: string;
}

/** A vertical feed joined by a thin line. New items slide in at the top while the rest make room; the first load rises in item by item. */
export function ActivityFeed({ items, className }: ActivityFeedProps) {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const reduce = useReducedMotion();
  return (
    <ul ref={ref} className={className} aria-live="polite" style={{ listStyle: "none", margin: 0, padding: 0, width: "100%" }}>
      <AnimatePresence initial={false} mode="popLayout">
        {items.map((it, i) => (
          <motion.li
            key={it.id} layout={!reduce}
            initial={reduce ? false : { opacity: 0, y: -18, scale: 0.97 }} animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 14, scale: 1 }} exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
            transition={{ default: { ...SPRING.settle, delay: inView ? Math.min(i, 6) * 0.05 : 0 }, layout: SPRING.soft, opacity: { duration: 0.25 } }}
            style={{ position: "relative", display: "flex", gap: 14, padding: "0 0 18px" }}
          >
            {i < items.length - 1 && <span aria-hidden style={{ position: "absolute", left: 17, top: 40, bottom: 0, width: 2, borderRadius: 1, background: FILL2 }} />}
            <span style={{ position: "relative", flexShrink: 0, alignSelf: "flex-start" }}>
              <Avatar name={it.name} size={36} />
              {it.icon && <span aria-hidden style={{ position: "absolute", right: -4, bottom: -4, width: 18, height: 18, borderRadius: 99, background: "var(--smoui-surface, color-mix(in srgb, Canvas 90%, CanvasText))", display: "grid", placeItems: "center" }}><Icon name={it.icon} size={11} strokeWidth={2.4} /></span>}
            </span>
            <div style={{ flex: 1, minWidth: 0, paddingTop: 2 }}>
              <div style={{ fontSize: 14, lineHeight: 1.45 }}><b style={{ fontWeight: 600 }}>{it.name}</b> <span style={{ opacity: 0.65 }}>{it.action}</span>{it.target && <> <b style={{ fontWeight: 600 }}>{it.target}</b></>}</div>
              <div style={{ fontSize: 12.5, opacity: 0.5, marginTop: 1 }}>{it.time}</div>
              {it.detail && <div style={{ marginTop: 8, padding: "9px 12px", borderRadius: corner(14), background: FILL3, fontSize: 13.5, lineHeight: 1.5 }}>{it.detail}</div>}
            </div>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
