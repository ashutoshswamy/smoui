import { useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { Avatar } from "./avatar";
import { Icon } from "./icon";
import { ACCENT, corner, EDGE, FILL1, FILL2, INVERSE, LIFT, NEGATIVE, ON_ACCENT, ON_INVERSE, SPRING } from "./tokens";
import { useCorner } from "./style-provider";

export interface SwipeItem {
  id: string;
  title: string;
  subtitle?: string;
  time?: string;
}

export interface SwipeListProps {
  items: SwipeItem[];
  /** Called when a row is archived or deleted. */
  onAction?: (id: string, action: "archive" | "delete") => void;
  className?: string;
}

const REVEAL = 140;

function Row({ item, onAct }: { item: SwipeItem; onAct: (a: "archive" | "delete") => void }) {
  const cornerOf = useCorner();
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const archive = useTransform(x, [0, 90], [0, 1]);
  const del = useTransform(x, [-90, 0], [1, 0]);
  const ref = useRef<HTMLDivElement>(null);
  const settle = (to: number) => animate(x, to, reduce ? { duration: 0 } : SPRING.soft);
  const fire = (a: "archive" | "delete") => { animate(x, a === "archive" ? 520 : -520, { duration: reduce ? 0 : 0.22 }).then(() => onAct(a)); };

  return (
    <motion.li layout={!reduce} exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0, marginBottom: 0, transition: { duration: 0.25 } }} style={{ position: "relative", listStyle: "none", marginBottom: 6, borderRadius: cornerOf(18), overflow: "hidden" }}>
      <motion.div aria-hidden style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 20px", background: FILL2 }}>
        <motion.span style={{ opacity: archive, display: "inline-flex", alignItems: "center", gap: 6, color: ACCENT, fontSize: 13, fontWeight: 600 }}><Icon name="check" size={18} strokeWidth={2.4} />Archive</motion.span>
        <motion.span style={{ opacity: del, display: "inline-flex", alignItems: "center", gap: 6, color: NEGATIVE, fontSize: 13, fontWeight: 600 }}>Delete<Icon name="xMark" size={18} strokeWidth={2.4} /></motion.span>
      </motion.div>
      <motion.div
        ref={ref} drag={reduce ? false : "x"} dragConstraints={{ left: 0, right: 0 }} dragElastic={{ left: 0.5, right: 0.5 }} dragMomentum={false}
        onDragEnd={(_, i) => {
          const o = i.offset.x, v = i.velocity.x;
          if (o > REVEAL || v > 700) fire("archive"); else if (o < -REVEAL || v < -700) fire("delete"); else settle(0);
        }}
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === "Delete" || e.key === "Backspace") fire("delete"); else if (e.key === "e" || e.key === "E") fire("archive"); }}
        aria-label={`${item.title}. Press E to archive, Delete to remove.`}
        style={{ x, position: "relative", display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: "var(--smoui-surface, color-mix(in srgb, Canvas 90%, CanvasText))", borderRadius: corner(18), cursor: "grab", touchAction: "pan-y", userSelect: "none" }}
      >
        <Avatar name={item.title} size={38} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.title}</div>
          {item.subtitle && <div style={{ fontSize: 13, opacity: 0.6, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.subtitle}</div>}
        </div>
        {item.time && <span style={{ fontSize: 12, opacity: 0.5, flexShrink: 0 }}>{item.time}</span>}
      </motion.div>
    </motion.li>
  );
}

/** A message list you clear by swiping. Right archives, left deletes; the action shows as the row slides, a quick flick is enough, and the gap closes behind it. An undo pill brings the last one back. */
export function SwipeList({ items: initial, onAction, className }: SwipeListProps) {
  const [items, setItems] = useState(initial);
  const [undo, setUndo] = useState<{ item: SwipeItem; index: number; action: string } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const reduce = useReducedMotion();

  const act = (id: string, action: "archive" | "delete") => {
    const index = items.findIndex((i) => i.id === id);
    setUndo({ item: items[index], index, action });
    setItems((l) => l.filter((i) => i.id !== id));
    onAction?.(id, action);
    clearTimeout(timer.current); timer.current = setTimeout(() => setUndo(null), 4500);
  };
  const restore = () => { if (!undo) return; setItems((l) => { const n = [...l]; n.splice(Math.min(undo.index, n.length), 0, undo.item); return n; }); setUndo(null); };

  return (
    <div className={className} style={{ width: "100%" }}>
      <ul style={{ margin: 0, padding: 0 }}>
        <AnimatePresence initial={false}>
          {items.map((it) => <Row key={it.id} item={it} onAct={(a) => act(it.id, a)} />)}
        </AnimatePresence>
      </ul>
      {items.length === 0 && <div style={{ padding: 24, textAlign: "center", fontSize: 14, opacity: 0.55, background: FILL1, boxShadow: EDGE, borderRadius: corner(18) }}>All clear.</div>}
      <div style={{ minHeight: 48, marginTop: 8, display: "flex", justifyContent: "center" }}>
        <AnimatePresence>
          {undo && (
            <motion.div key="undo" initial={reduce ? false : { opacity: 0, y: 12, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.95 }} transition={SPRING.settle}
              style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "8px 8px 8px 16px", borderRadius: corner(999), background: INVERSE, color: ON_INVERSE, fontSize: 13.5 }}>
              <span>{undo.action === "archive" ? "Archived" : "Deleted"} “{undo.item.title}”</span>
              <button type="button" onClick={restore} style={{ border: 0, borderRadius: corner(999), padding: "6px 12px", background: ACCENT, boxShadow: LIFT, color: ON_ACCENT, font: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Undo</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
