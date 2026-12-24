import type { ReactNode } from "react";
import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EDGE, FILL1, FILL2, SPRING } from "./tokens";
import { Icon } from "./icon";
import { useCorner } from "./style-provider";

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** One open at a time, or any number. */
  type?: "single" | "multiple";
  defaultOpen?: string[];
  className?: string;
}

/** Stacked disclosures. The plus turns to a cross, the answer unfolds on a spring with a soft blur-in, and a single open item hands over to the next. */
export function Accordion({ items, type = "single", defaultOpen = [], className }: AccordionProps) {
  const cornerOf = useCorner();
  const [open, setOpen] = useState<string[]>(defaultOpen);
  const reduce = useReducedMotion();
  const uid = useId();
  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : type === "single" ? [id] : [...o, id]));

  return (
    <div className={className} style={{ width: "100%", maxWidth: 420, display: "grid", gap: 6 }}>
      {items.map((it) => {
        const on = open.includes(it.id);
        return (
          <motion.div key={it.id} layout={!reduce} transition={reduce ? { duration: 0 } : SPRING.soft} animate={{ backgroundColor: on ? "rgba(128,128,128,0.12)" : "rgba(128,128,128,0.05)" }} style={{ borderRadius: cornerOf(20), overflow: "hidden", background: on ? FILL2 : FILL1, boxShadow: EDGE }}>
            <h3 style={{ margin: 0 }}>
              <button type="button" aria-expanded={on} aria-controls={`${uid}-${it.id}`} onClick={() => toggle(it.id)} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "16px 18px", border: 0, background: "transparent", color: "inherit", font: "inherit", fontSize: 15, fontWeight: 500, textAlign: "left", cursor: "pointer" }}>
                {it.title}
                <motion.span aria-hidden animate={{ rotate: on ? 135 : 0 }} transition={SPRING.pop} style={{ display: "grid", opacity: 0.7, flexShrink: 0 }}><Icon name="plus" size={18} strokeWidth={2} /></motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div id={`${uid}-${it.id}`} role="region" initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduce ? undefined : { height: 0, opacity: 0 }} transition={{ height: SPRING.calm, opacity: { duration: 0.25 } }} style={{ overflow: "hidden" }}>
                  <motion.div initial={reduce ? false : { y: -6, filter: "blur(3px)" }} animate={{ y: 0, filter: "blur(0px)" }} transition={{ ...SPRING.soft, filter: { duration: 0.25 } }} style={{ padding: "0 18px 18px", fontSize: 14, lineHeight: 1.6, opacity: 0.75 }}>{it.content}</motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
