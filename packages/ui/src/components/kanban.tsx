import { useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { motion, useMotionValue, useReducedMotion } from "motion/react";
import { Avatar } from "./avatar";
import { Icon } from "./icon";
import { ACCENT, corner, EDGE, FILL1, FILL2, FILL3, LIFT, NEGATIVE, ON_ACCENT, SPRING, SURFACE } from "./tokens";
import { useCorner } from "./style-provider";

export interface KanbanCard {
  id: string;
  title: string;
  /** A line or two under the title. */
  description?: string;
  /** Labels. `tag` is the same thing for a single one. */
  tags?: string[];
  tag?: string;
  /** Three signal bars: low, medium or high. */
  priority?: "low" | "medium" | "high";
  /** Free text, like "Fri" or "Dec 12". */
  due?: string;
  /** Names for mesh avatars. `assignee` is the same thing for one. */
  assignees?: string[];
  assignee?: string;
}

export interface KanbanColumn {
  id: string;
  title: string;
  cards: KanbanCard[];
  /** Work-in-progress limit. The count turns red when the column goes over it. */
  limit?: number;
}

export interface KanbanProps {
  columns: KanbanColumn[];
  onChange?: (columns: KanbanColumn[]) => void;
  /** Adds an "Add card" button at the foot of each column. */
  addable?: boolean;
  className?: string;
}

type Hint = { col: string; index: number } | null;
const LEVEL = { low: 1, medium: 2, high: 3 } as const;

function Priority({ level }: { level: keyof typeof LEVEL }) {
  return (
    <span role="img" aria-label={`${level} priority`} style={{ display: "inline-flex", alignItems: "flex-end", gap: 2, height: 12 }}>
      {[5, 8, 12].map((h, i) => <span key={h} style={{ width: 3, height: h, borderRadius: 2, background: "currentColor", opacity: i < LEVEL[level] ? 0.85 : 0.2 }} />)}
    </span>
  );
}

function Body({ card }: { card: KanbanCard }) {
  const tags = card.tags ?? (card.tag ? [card.tag] : []);
  const people = card.assignees ?? (card.assignee ? [card.assignee] : []);
  return (
    <>
      {(tags.length > 0 || card.priority) && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 10 }}>
          <span style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {tags.slice(0, 2).map((t) => <span key={t} style={{ padding: "3px 10px", borderRadius: corner(999), background: FILL2, boxShadow: EDGE, fontSize: 12, fontWeight: 600 }}>{t}</span>)}
          </span>
          {card.priority && <Priority level={card.priority} />}
        </div>
      )}
      <p style={{ margin: 0, fontSize: 15, fontWeight: 600, lineHeight: 1.35, letterSpacing: "-0.01em", textWrap: "balance" }}>{card.title}</p>
      {card.description && <p style={{ margin: "6px 0 0", fontSize: 13, lineHeight: 1.5, opacity: 0.65, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{card.description}</p>}
      {(card.due || people.length > 0) && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginTop: 14, minHeight: 24 }}>
          <span style={{ fontSize: 12, fontWeight: 600, opacity: 0.6 }}>{card.due ?? ""}</span>
          {people.length > 0 && (
            <span role="img" aria-label={`Assigned to ${people.join(", ")}`} style={{ display: "inline-flex", alignItems: "center" }}>
              {people.slice(0, 3).map((n, i) => <span key={n} style={{ display: "block", lineHeight: 0, marginLeft: i ? -8 : 0, borderRadius: corner(999), boxShadow: `0 0 0 2px ${SURFACE}` }}><Avatar name={n} size={24} /></span>)}
              {people.length > 3 && <span style={{ marginLeft: -8, display: "grid", placeItems: "center", minWidth: 24, height: 24, padding: "0 5px", boxSizing: "border-box", borderRadius: corner(999), background: FILL3, boxShadow: `0 0 0 2px ${SURFACE}`, fontSize: 11, fontWeight: 600 }}>+{people.length - 3}</span>}
            </span>
          )}
        </div>
      )}
    </>
  );
}

function Card({ card, col, dragging, onStart, onMove, onDrop, onKey }: {
  card: KanbanCard;
  col: string;
  dragging: boolean;
  onStart: (id: string, h: number) => void;
  onMove: (id: string, x: number, y: number) => void;
  onDrop: (id: string, from: string, x: number, y: number) => void;
  onKey: (e: KeyboardEvent<HTMLElement>, id: string, from: string) => void;
}) {
  const cornerOf = useCorner();
  const reduce = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const ref = useRef<HTMLDivElement>(null);
  return (
    <motion.div
      ref={ref}
      layout={!reduce}
      layoutId={card.id}
      drag={!reduce}
      dragMomentum={false}
      dragElastic={0.08}
      whileDrag={{ scale: 1.03, rotate: 1.5, cursor: "grabbing" }}
      whileTap={reduce ? undefined : { scale: 0.985 }}
      tabIndex={0}
      aria-roledescription="draggable card"
      aria-label={`${card.title}. Alt plus arrow keys moves it.`}
      onKeyDown={(e) => onKey(e, card.id, col)}
      onDragStart={() => onStart(card.id, ref.current?.offsetHeight ?? 96)}
      onDrag={(_, i) => onMove(card.id, i.point.x, i.point.y)}
      onDragEnd={(_, i) => { onDrop(card.id, col, i.point.x, i.point.y); x.set(0); y.set(0); }}
      transition={reduce ? { duration: 0 } : SPRING.soft}
      initial={false}
      style={{ x, y, position: "relative", zIndex: dragging ? 5 : 1, padding: 16, borderRadius: cornerOf(20), background: SURFACE, cursor: "grab", touchAction: "none", userSelect: "none" }}
    >
      <Body card={card} />
    </motion.div>
  );
}

/** A slot where the dragged card will land: opens on a spring so the cards below make room. */
function Slot({ h }: { h: number }) {
  const reduce = useReducedMotion();
  return <motion.div aria-hidden initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: h, opacity: 1 }} transition={reduce ? { duration: 0 } : SPRING.settle} style={{ borderRadius: corner(20), background: FILL2 }} />;
}

function Composer({ onAdd, onClose }: { onAdd: (title: string) => void; onClose: () => void }) {
  const [v, setV] = useState("");
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (v.trim()) onAdd(v.trim()); setV(""); }} style={{ display: "grid", gap: 8, marginTop: 4 }}>
      <input autoFocus value={v} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape") onClose(); }} placeholder="What needs doing?" aria-label="New card title" style={{ border: 0, borderRadius: corner(16), padding: "12px 14px", background: SURFACE, boxShadow: EDGE, color: "inherit", font: "inherit", fontSize: 14, outline: "none" }} />
      <div style={{ display: "flex", gap: 8 }}>
        <button type="submit" style={{ border: 0, borderRadius: corner(999), padding: "8px 16px", background: ACCENT, boxShadow: LIFT, color: ON_ACCENT, font: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Add card</button>
        <button type="button" onClick={onClose} style={{ border: 0, borderRadius: corner(999), padding: "8px 14px", background: "transparent", color: "inherit", font: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer", opacity: 0.7 }}>Cancel</button>
      </div>
    </form>
  );
}

/** A board. Columns wrap to fit any width, cards carry tags, priority, due date and people, and pick-up-and-drop is physical: the card lifts and tilts, a slot opens where it will land and the rest slide apart. Alt + arrow keys move a focused card, and a column over its limit says so. */
export function Kanban({ columns: initial, onChange, addable, className }: KanbanProps) {
  const reduce = useReducedMotion();
  const [cols, setCols] = useState(initial);
  const [dragId, setDragId] = useState<string | null>(null);
  const [hint, setHint] = useState<Hint>(null);
  const [slotH, setSlotH] = useState(96);
  const [adding, setAdding] = useState<string | null>(null);
  const [said, setSaid] = useState("");
  const refs = useRef<Record<string, HTMLElement | null>>({});
  const focusId = useRef<string | null>(null);

  // Keep keyboard focus on a card after it moves columns (it remounts).
  useLayoutEffect(() => {
    if (!focusId.current) return;
    document.querySelector<HTMLElement>(`[data-card="${focusId.current}"] [tabindex]`)?.focus({ preventScroll: true });
    focusId.current = null;
  });

  // Motion reports drag points in page coordinates; the DOM wants client coordinates.
  const client = (px: number, py: number) => [px - window.scrollX, py - window.scrollY] as const;

  /** Which column and slot index a client point lands on, ignoring the card being dragged. */
  const locate = (id: string, px: number, py: number): Hint => {
    const [cx, cy] = client(px, py);
    const col = Object.entries(refs.current).find(([, el]) => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return cx >= r.left && cx <= r.right && cy >= r.top - 24 && cy <= r.bottom + 48;
    })?.[0];
    if (!col) return null;
    const others = [...(refs.current[col]?.querySelectorAll<HTMLElement>("[data-card]") ?? [])].filter((el) => el.dataset.card !== id);
    let index = others.length;
    for (let k = 0; k < others.length; k++) {
      const r = others[k].getBoundingClientRect();
      if (cy < r.top + r.height / 2) { index = k; break; }
    }
    return { col, index };
  };

  const place = (id: string, to: string, index: number) => {
    setCols((cs) => {
      const from = cs.find((c) => c.cards.some((k) => k.id === id));
      const card = from?.cards.find((k) => k.id === id);
      if (!card) return cs;
      const next = cs.map((c) => {
        const rest = c.cards.filter((k) => k.id !== id);
        return c.id === to ? { ...c, cards: [...rest.slice(0, index), card, ...rest.slice(index)] } : { ...c, cards: rest };
      });
      onChange?.(next);
      return next;
    });
  };

  const onStart = (id: string, h: number) => { setDragId(id); setSlotH(h); };
  const onMove = (id: string, px: number, py: number) => {
    const h = locate(id, px, py);
    setHint((o) => (o?.col === h?.col && o?.index === h?.index ? o : h));
  };
  const onDrop = (id: string, from: string, px: number, py: number) => {
    const h = locate(id, px, py);
    setDragId(null);
    setHint(null);
    const to = h?.col ?? from;
    const idx = h?.index ?? cols.find((c) => c.id === from)!.cards.findIndex((k) => k.id === id);
    place(id, to, idx);
    const title = cols.find((c) => c.id === to)?.title;
    if (title) setSaid(`Moved to ${title}, position ${idx + 1}.`);
  };

  const onKey = (e: KeyboardEvent<HTMLElement>, id: string, from: string) => {
    if (!e.altKey || !e.key.startsWith("Arrow")) return;
    e.preventDefault();
    const ci = cols.findIndex((c) => c.id === from);
    const idx = cols[ci].cards.findIndex((k) => k.id === id);
    let to = ci, at = idx;
    if (e.key === "ArrowLeft") to = Math.max(0, ci - 1);
    else if (e.key === "ArrowRight") to = Math.min(cols.length - 1, ci + 1);
    else if (e.key === "ArrowUp") at = Math.max(0, idx - 1);
    else at = Math.min(cols[ci].cards.length - 1, idx + 1);
    if (to === ci && at === idx) return;
    if (to !== ci) at = Math.min(idx, cols[to].cards.length);
    focusId.current = id;
    place(id, cols[to].id, at);
    setSaid(`Moved to ${cols[to].title}, position ${at + 1}.`);
  };

  const add = (col: string, title: string) => {
    const card: KanbanCard = { id: `new-${Date.now().toString(36)}`, title };
    setCols((cs) => {
      const next = cs.map((c) => (c.id === col ? { ...c, cards: [...c.cards, card] } : c));
      onChange?.(next);
      return next;
    });
    setAdding(null);
  };

  return (
    // auto-fit wraps columns instead of scrolling the board sideways, so a dragged card is never clipped by a scroll container
    <div className={className} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12, width: "100%", alignItems: "start" }}>
      <span aria-live="polite" role="status" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{said}</span>
      {cols.map((c) => {
        const active = hint?.col === c.id;
        const visible = c.cards.filter((k) => k.id !== dragId);
        const rows: ({ card: KanbanCard } | { slot: true })[] = [];
        let seen = 0;
        c.cards.forEach((k) => {
          if (k.id !== dragId) {
            if (active && hint!.index === seen) rows.push({ slot: true });
            seen++;
          }
          rows.push({ card: k });
        });
        if (active && hint!.index >= visible.length) rows.push({ slot: true });
        const over = c.limit !== undefined && c.cards.length > c.limit;
        return (
          <section
            key={c.id}
            ref={(el) => { refs.current[c.id] = el; }}
            aria-label={c.title}
            style={{ position: "relative", borderRadius: corner(28), padding: 12, background: active ? FILL3 : FILL1, boxShadow: EDGE, transition: reduce ? undefined : "background-color .25s", minHeight: 200, display: "flex", flexDirection: "column" }}
          >
            <h3 style={{ margin: "4px 6px 14px", fontSize: 15, fontWeight: 600, letterSpacing: "-0.01em", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.title}</span>
              <span aria-label={c.limit !== undefined ? `${c.cards.length} of ${c.limit} cards${over ? ", over the limit" : ""}` : `${c.cards.length} cards`} style={{ minWidth: 26, padding: "2px 9px", borderRadius: corner(999), background: over ? `color-mix(in srgb, ${NEGATIVE} 18%, transparent)` : FILL2, boxShadow: EDGE, color: over ? `color-mix(in srgb, ${NEGATIVE} 72%, CanvasText)` : "inherit", fontSize: 12, fontWeight: 600, textAlign: "center", fontVariantNumeric: "tabular-nums", transition: "background-color .2s, color .2s" }}>
                {c.limit !== undefined ? `${c.cards.length} / ${c.limit}` : c.cards.length}
              </span>
            </h3>
            <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              {rows.map((r) =>
                "slot" in r ? (
                  <div key="slot" style={{ paddingBottom: 10 }}><Slot h={slotH} /></div>
                ) : (
                  <div key={r.card.id} data-card={r.card.id} style={{ display: "grid", gridTemplateRows: dragId === r.card.id ? "0fr" : "1fr", transition: reduce ? undefined : "grid-template-rows .3s cubic-bezier(.2,.8,.2,1)", position: "relative", zIndex: dragId === r.card.id ? 5 : 0 }}>
                    <div style={{ minHeight: 0, paddingBottom: dragId === r.card.id ? 0 : 10 }}>
                      <Card card={r.card} col={c.id} dragging={dragId === r.card.id} onStart={onStart} onMove={onMove} onDrop={onDrop} onKey={onKey} />
                    </div>
                  </div>
                ),
              )}
              {c.cards.length === 0 && !active && adding !== c.id && <p style={{ margin: "auto", padding: 16, fontSize: 13, opacity: 0.45, textAlign: "center" }}>Drop a card here</p>}
              {addable && (adding === c.id ? <Composer onAdd={(t) => add(c.id, t)} onClose={() => setAdding(null)} /> : (
                <button type="button" onClick={() => setAdding(c.id)} style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 2, border: 0, borderRadius: corner(16), padding: "10px 12px", background: "transparent", color: "inherit", font: "inherit", fontSize: 14, fontWeight: 600, cursor: "pointer", opacity: 0.6, textAlign: "left" }}>
                  <Icon name="plus" size={16} strokeWidth={2.2} /> Add card
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
