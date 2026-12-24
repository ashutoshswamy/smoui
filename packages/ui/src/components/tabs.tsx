import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL1, INVERSE, ON_INVERSE, SPRING } from "./tokens";
import { useStretchTrack } from "./stretch";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  defaultValue?: string;
  onChange?: (id: string) => void;
  className?: string;
}

/** Tabs whose thumb stretches to the chosen tab, whose panel slides in from the side you moved toward, and whose height springs to fit. Arrow keys move between tabs. */
export function Tabs({ tabs, defaultValue, onChange, className }: TabsProps) {
  const [active, setActive] = useState(defaultValue ?? tabs[0]?.id);
  const idx = Math.max(0, tabs.findIndex((t) => t.id === active));
  const prev = useRef(idx);
  const dir = idx >= prev.current ? 1 : -1;
  const track = useStretchTrack(idx);
  const reduce = useReducedMotion();
  const inner = useRef<HTMLDivElement>(null);
  const [h, setH] = useState<number | "auto">("auto");
  useEffect(() => { prev.current = idx; }, [idx]);
  useEffect(() => {
    const el = inner.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [active]);
  const pick = (i: number) => { const t = tabs[(i + tabs.length) % tabs.length]; setActive(t.id); onChange?.(t.id); };

  return (
    <div className={className} style={{ width: "100%", maxWidth: 420 }}>
      <div ref={track.container} role="tablist" onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); pick(idx + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); pick(idx - 1); } }} style={{ position: "relative", display: "flex", padding: 4, borderRadius: corner(999), background: FILL1, boxShadow: EDGE }}>
        <motion.span aria-hidden style={{ ...track.style, top: 4, bottom: 4, borderRadius: corner(999), background: INVERSE }} />
        {tabs.map((t, i) => (
          <button key={t.id} ref={track.item(i)} role="tab" id={`tab-${t.id}`} aria-selected={t.id === active} aria-controls={`panel-${t.id}`} tabIndex={t.id === active ? 0 : -1} type="button" onClick={() => pick(i)}
            style={{ position: "relative", flex: 1, padding: "9px 14px", border: 0, borderRadius: corner(999), background: "transparent", font: "inherit", fontSize: 14, fontWeight: 500, cursor: "pointer", color: t.id === active ? ON_INVERSE : "inherit", opacity: t.id === active ? 1 : 0.65, transition: "color .2s, opacity .2s", whiteSpace: "nowrap" }}>
            {t.label}
          </button>
        ))}
      </div>
      <motion.div initial={false} animate={{ height: h }} transition={reduce ? { duration: 0 } : SPRING.soft} style={{ overflow: "hidden", marginTop: 12 }}>
        <div ref={inner}>
          <AnimatePresence mode="popLayout" initial={false} custom={dir}>
            <motion.div
              key={active}
              role="tabpanel"
              id={`panel-${active}`}
              aria-labelledby={`tab-${active}`}
              custom={dir}
              initial={reduce ? false : { opacity: 0, x: dir * 28, filter: "blur(4px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={reduce ? undefined : { opacity: 0, x: dir * -28, filter: "blur(4px)" }}
              transition={{ default: SPRING.soft, opacity: { duration: 0.2 }, filter: { duration: 0.2 } }}
              style={{ padding: "4px 6px", fontSize: 14, lineHeight: 1.6 }}
            >
              {tabs[idx]?.content}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
