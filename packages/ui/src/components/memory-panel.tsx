import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { corner, EDGE, FILL1, FILL2, FILL3, SPRING } from "./tokens";
import { useCorner } from "./style-provider";

export interface MemoryItem {
  id: string;
  text: string;
  /** Where the agent learned it, e.g. "Chat, 12 Nov". */
  source?: string;
  pinned?: boolean;
}

export interface MemoryPanelProps {
  value?: MemoryItem[];
  defaultValue?: MemoryItem[];
  onChange?: (items: MemoryItem[]) => void;
  title?: string;
  className?: string;
}

/** What an agent remembers about you, in plain sentences. Pin the ones that matter, edit a wrong one in place, forget one with a tap; pinned memories float to the top. */
export function MemoryPanel({ value, defaultValue = [], onChange, title = "Memory", className }: MemoryPanelProps) {
  const cornerOf = useCorner();
  const reduce = useReducedMotion();
  const [inner, setInner] = useState(defaultValue);
  const items = value ?? inner;
  const [edit, setEdit] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const set = (n: MemoryItem[]) => { if (value === undefined) setInner(n); onChange?.(n); };
  const sorted = [...items].sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));
  const iconBtn = (name: Parameters<typeof Icon>[0]["name"], label: string, fn: () => void, on?: boolean) => (
    <motion.button type="button" aria-label={label} aria-pressed={on} onClick={fn} whileTap={reduce ? undefined : { scale: 0.88 }} style={{ display: "grid", placeItems: "center", width: 32, height: 32, border: 0, borderRadius: corner(10), background: on ? FILL3 : "transparent", color: "inherit", cursor: "pointer", padding: 0, opacity: on ? 1 : 0.7 }}><Icon name={name} size={16} /></motion.button>
  );
  return (
    <div className={className} style={{ minWidth: 300, borderRadius: corner(18), background: FILL1, boxShadow: EDGE, padding: "14px 10px 10px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "0 6px 8px" }}>
        <span style={{ fontSize: 14, fontWeight: 600 }}>{title}</span>
        <span style={{ fontSize: 12, opacity: 0.6, fontVariantNumeric: "tabular-nums" }}>{items.length} {items.length === 1 ? "memory" : "memories"}</span>
      </div>
      <div style={{ display: "grid", gap: 4 }}>
        <AnimatePresence initial={false}>
          {sorted.map((m) => (
            <motion.div key={m.id} layout={reduce ? false : "position"} initial={reduce ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={reduce ? undefined : { opacity: 0, scale: 0.96 }} transition={SPRING.soft} style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 6px 6px 12px", borderRadius: cornerOf(14), background: m.pinned ? FILL2 : "transparent" }}>
              <span style={{ display: "grid", flex: 1, minWidth: 0, gap: 2 }}>
                {edit === m.id
                  ? <input autoFocus aria-label="Edit memory" value={draft} onChange={(e) => setDraft(e.target.value)} onBlur={() => setEdit(null)} onKeyDown={(e) => { if (e.key === "Enter" && draft.trim()) { set(items.map((x) => (x.id === m.id ? { ...x, text: draft.trim() } : x))); setEdit(null); } if (e.key === "Escape") setEdit(null); }} style={{ border: 0, outline: "none", borderRadius: corner(8), background: FILL3, color: "inherit", font: "inherit", fontSize: 14, padding: "6px 8px" }} />
                  : <span style={{ fontSize: 14, lineHeight: 1.4 }}>{m.text}</span>}
                {m.source && <span style={{ fontSize: 12, opacity: 0.55 }}>{m.source}</span>}
              </span>
              {iconBtn("star", m.pinned ? `Unpin: ${m.text}` : `Pin: ${m.text}`, () => set(items.map((x) => (x.id === m.id ? { ...x, pinned: !x.pinned } : x))), !!m.pinned)}
              {iconBtn("pencil", `Edit: ${m.text}`, () => { setDraft(m.text); setEdit(m.id); })}
              {iconBtn("xMark", `Forget: ${m.text}`, () => set(items.filter((x) => x.id !== m.id)))}
            </motion.div>
          ))}
        </AnimatePresence>
        {!items.length && <span role="status" style={{ padding: "14px 12px", fontSize: 14, opacity: 0.6 }}>Nothing remembered yet. Facts the agent picks up will show here.</span>}
      </div>
    </div>
  );
}
