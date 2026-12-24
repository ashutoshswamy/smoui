import type { ReactNode } from "react";
import { useState } from "react";
import { Reorder, useDragControls, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL2, FILL3, SPRING } from "./tokens";

export interface ReorderItem {
  id: string;
  label: ReactNode;
  description?: ReactNode;
}
export interface ReorderListProps {
  items: ReorderItem[];
  /** Called with the new order of ids after each move. */
  onChange?: (ids: string[]) => void;
  className?: string;
}

function Row({ item, index, count, move, said }: { item: ReorderItem; index: number; count: number; move: (from: number, to: number) => void; said: (s: string) => void }) {
  const controls = useDragControls();
  const reduce = useReducedMotion();
  const [lifted, setLifted] = useState(false);
  return (
    <Reorder.Item
      value={item}
      dragListener={false}
      dragControls={controls}
      onDragStart={() => setLifted(true)}
      onDragEnd={() => setLifted(false)}
      whileDrag={reduce ? undefined : { scale: 1.02 }}
      transition={SPRING.soft}
      style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px 10px 8px", borderRadius: corner(16), background: lifted ? FILL3 : FILL2, boxShadow: EDGE, listStyle: "none", position: "relative", zIndex: lifted ? 1 : 0, transition: "background-color .2s" }}
    >
      <button
        type="button"
        aria-label={`Reorder ${typeof item.label === "string" ? item.label : "item"}. Position ${index + 1} of ${count}. Arrow up and down move it.`}
        onPointerDown={(e) => controls.start(e)}
        onKeyDown={(e) => {
          const d = e.key === "ArrowUp" ? -1 : e.key === "ArrowDown" ? 1 : 0;
          if (!d || index + d < 0 || index + d >= count) return;
          e.preventDefault();
          move(index, index + d);
          said(`Moved to position ${index + d + 1} of ${count}.`);
          // the row re-renders in its new slot; keep focus on its handle
          const el = e.currentTarget;
          requestAnimationFrame(() => el.focus());
        }}
        style={{ display: "grid", gridTemplateColumns: "repeat(2, 4px)", gap: 3, padding: 10, border: 0, background: "none", color: "inherit", cursor: "grab", touchAction: "none", borderRadius: corner(8) }}
      >
        {Array.from({ length: 6 }, (_, i) => <span key={i} aria-hidden style={{ width: 4, height: 4, borderRadius: 999, background: "currentColor", opacity: 0.4 }} />)}
      </button>
      <span style={{ minWidth: 0 }}>
        <span style={{ display: "block", fontWeight: 600, fontSize: 14 }}>{item.label}</span>
        {item.description && <span style={{ display: "block", fontSize: 13, opacity: 0.65 }}>{item.description}</span>}
      </span>
    </Reorder.Item>
  );
}

/** A list you reorder by its grip. Neighbours slide aside on a spring, the lifted row brightens, and the keyboard works too: focus the grip and press arrow up or down. Moves are announced. */
export function ReorderList({ items: initial, onChange, className }: ReorderListProps) {
  const [items, setItems] = useState(initial);
  const [note, setNote] = useState("");
  const apply = (next: ReorderItem[]) => { setItems(next); onChange?.(next.map((i) => i.id)); };
  const move = (from: number, to: number) => {
    const next = items.slice();
    next.splice(to, 0, next.splice(from, 1)[0]);
    apply(next);
  };
  return (
    <div className={className} style={{ width: "100%", maxWidth: 360 }}>
      <Reorder.Group axis="y" values={items} onReorder={apply} style={{ display: "grid", gap: 6, margin: 0, padding: 0 }}>
        {items.map((it, i) => <Row key={it.id} item={it} index={i} count={items.length} move={move} said={setNote} />)}
      </Reorder.Group>
      <p role="status" aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>{note}</p>
    </div>
  );
}
