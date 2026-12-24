import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { corner, EDGE, FADE_BLUR, FILL2, MONO, POSITIVE, SPRING, SURFACE } from "./tokens";
import { useCorner } from "./style-provider";

export interface Property {
  label: string;
  value: string;
  /** Click to copy the value. */
  copy?: boolean;
  /** Set in a monospace face, for ids and keys. */
  mono?: boolean;
}

export interface PropertyListProps {
  items: Property[];
  className?: string;
}

/** A label and value list for details panes. One highlight follows the pointer between rows; copyable values flip their icon to a check and say "Copied". */
export function PropertyList({ items, className }: PropertyListProps) {
  const cornerOf = useCorner();
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const [done, setDone] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const grid = useId();

  const copy = async (i: number, v: string) => {
    try { await navigator.clipboard.writeText(v); } catch { /* clipboard can be blocked; still show feedback */ }
    setDone(i); clearTimeout(timer.current); timer.current = setTimeout(() => setDone(null), 1400);
  };

  return (
    <dl className={className} onPointerLeave={() => setHover(null)} style={{ margin: 0, width: "100%", borderRadius: corner(24), background: SURFACE, boxShadow: EDGE, padding: 8 }}>
      {items.map((p, i) => (
        <div key={p.label} onPointerEnter={() => setHover(i)} style={{ position: "relative", display: "flex", alignItems: "center", gap: 16, padding: "11px 14px", borderRadius: corner(16) }}>
          {hover === i && <motion.span layoutId={grid} aria-hidden transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(16), background: FILL2 }} />}
          <dt style={{ position: "relative", width: 112, flexShrink: 0, fontSize: 13.5, opacity: 0.6 }}>{p.label}</dt>
          <dd style={{ position: "relative", flex: 1, minWidth: 0, margin: 0, display: "flex", alignItems: "center", gap: 8, justifyContent: "flex-end", textAlign: "right" }}>
            <span style={{ fontSize: p.mono ? 13 : 14, fontWeight: p.mono ? 500 : 600, fontFamily: p.mono ? MONO : undefined, overflowWrap: "anywhere" }}>{p.value}</span>
            {p.copy && (
              <button type="button" aria-label={`Copy ${p.label}`} onClick={() => copy(i, p.value)} style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 6, border: 0, background: "transparent", color: done === i ? POSITIVE : "inherit", cursor: "pointer", padding: 4, borderRadius: corner(8), opacity: hover === i || done === i ? 1 : 0.35, transition: "opacity .2s, color .2s" }}>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span key={done === i ? "ok" : "cp"} initial={{ scale: 0.4, opacity: 0, rotate: -30 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} exit={{ scale: 0.4, opacity: 0 }} transition={SPRING.pop} style={{ display: "grid" }}>
                    <Icon name={done === i ? "check" : "copy"} size={16} strokeWidth={done === i ? 2.6 : 1.75} />
                  </motion.span>
                </AnimatePresence>
                <AnimatePresence>{done === i && <motion.span initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: "auto" }} exit={{ opacity: 0, width: 0 }} transition={FADE_BLUR} style={{ fontSize: 12.5, fontWeight: 600, overflow: "hidden", whiteSpace: "nowrap" }}>Copied</motion.span>}</AnimatePresence>
              </button>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
