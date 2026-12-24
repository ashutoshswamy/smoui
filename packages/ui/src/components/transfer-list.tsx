import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { ACCENT, corner, EDGE, FILL1, FILL2, ON_ACCENT, SPRING, SURFACE } from "./tokens";

export interface TransferItem {
  id: string;
  label: string;
}

export interface TransferListProps {
  items: TransferItem[];
  /** Ids that start in the right-hand list. */
  defaultChosen?: string[];
  onChange?: (chosen: string[]) => void;
  availableTitle?: string;
  chosenTitle?: string;
  className?: string;
}

/** Two lists and arrows between them. Tick items, press an arrow, and they fly across to the other list while both close the gap. */
export function TransferList({ items, defaultChosen = [], onChange, availableTitle = "Available", chosenTitle = "Chosen", className }: TransferListProps) {
  const [chosen, setChosen] = useState(defaultChosen);
  const [ticked, setTicked] = useState<string[]>([]);
  const uid = useId();
  const reduce = useReducedMotion();
  const left = items.filter((i) => !chosen.includes(i.id)), right = items.filter((i) => chosen.includes(i.id));
  const tl = ticked.filter((t) => left.some((i) => i.id === t)), tr = ticked.filter((t) => right.some((i) => i.id === t));
  const set = (c: string[]) => { setChosen(c); onChange?.(c); };
  const tick = (id: string) => setTicked((t) => (t.includes(id) ? t.filter((x) => x !== id) : [...t, id]));

  const List = ({ title, list }: { title: string; list: TransferItem[] }) => (
    <div style={{ flex: 1, minWidth: 0, borderRadius: corner(20), background: FILL1, boxShadow: EDGE, padding: 8, minHeight: 200 }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 8px 8px", fontSize: 13, fontWeight: 600 }}>{title}<span style={{ opacity: 0.5, fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>{list.length}</span></div>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 4 }}>
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((it) => {
            const on = ticked.includes(it.id);
            return (
              <motion.li key={it.id} layout={!reduce} layoutId={`${uid}-${it.id}`} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={{ layout: SPRING.soft, opacity: { duration: 0.15 } }}>
                <button type="button" role="checkbox" aria-checked={on} onClick={() => tick(it.id)} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", border: 0, borderRadius: corner(12), padding: "9px 10px", background: on ? FILL2 : "transparent", color: "inherit", font: "inherit", fontSize: 14, textAlign: "left", cursor: "pointer", transition: "background .15s" }}>
                  <span aria-hidden style={{ width: 18, height: 18, borderRadius: corner(6), background: on ? ACCENT : SURFACE, color: ON_ACCENT, display: "grid", placeItems: "center", flexShrink: 0, transition: "background .15s" }}>
                    <motion.span animate={{ scale: on ? 1 : 0 }} transition={SPRING.pop} style={{ display: "grid" }}><Icon name="check" size={12} strokeWidth={3.2} /></motion.span>
                  </span>
                  {it.label}
                </button>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </div>
  );

  const arrow = (dir: "right" | "left", n: number, run: () => void) => (
    <motion.button type="button" aria-label={dir === "right" ? "Move chosen to the right" : "Move chosen to the left"} disabled={!n} onClick={run} whileTap={{ scale: 0.9 }} animate={{ opacity: n ? 1 : 0.3 }} transition={SPRING.pop}
      style={{ width: 38, height: 38, border: 0, borderRadius: corner(14), background: n ? ACCENT : FILL2, boxShadow: EDGE, color: n ? ON_ACCENT : "inherit", display: "grid", placeItems: "center", cursor: n ? "pointer" : "default" }}>
      <Icon name={dir === "right" ? "chevronRight" : "chevronLeft"} size={18} strokeWidth={2.4} />
    </motion.button>
  );

  return (
    <div className={className} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%" }}>
      {List({ title: availableTitle, list: left })}
      <div style={{ display: "grid", gap: 8 }}>
        {arrow("right", tl.length, () => { set([...chosen, ...tl]); setTicked((t) => t.filter((x) => !tl.includes(x))); })}
        {arrow("left", tr.length, () => { set(chosen.filter((c) => !tr.includes(c))); setTicked((t) => t.filter((x) => !tr.includes(x))); })}
      </div>
      {List({ title: chosenTitle, list: right })}
    </div>
  );
}
