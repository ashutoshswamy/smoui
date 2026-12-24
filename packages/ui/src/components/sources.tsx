import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL2, FILL3, SPRING } from "./tokens";
import { MeshArt } from "./avatar";
import { Icon } from "./icon";
import { useCorner } from "./style-provider";

export interface Source {
  id: string;
  title: string;
  domain: string;
  href?: string;
}

export interface SourcesProps {
  sources: Source[];
  label?: string;
  defaultOpen?: boolean;
  className?: string;
}

/** "4 sources" as a pill of overlapping covers. Open it and the list unfolds in place, each source numbered to match the citations in the answer. */
export function Sources({ sources, label = "sources", defaultOpen = false, className }: SourcesProps) {
  const cornerOf = useCorner();
  const [open, setOpen] = useState(defaultOpen);
  const reduce = useReducedMotion();
  const id = useId();
  return (
    <motion.div layout className={className} transition={SPRING.soft} style={{ borderRadius: cornerOf(22), background: FILL2, boxShadow: EDGE, overflow: "hidden", width: "100%", maxWidth: 360 }}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} style={{ border: 0, background: "transparent", color: "inherit", font: "inherit", cursor: "pointer", width: "100%", height: 48, padding: "0 16px 0 10px", display: "flex", alignItems: "center", gap: 12, textAlign: "left" }}>
        <span aria-hidden style={{ display: "inline-flex" }}>
          {sources.slice(0, 4).map((s, i) => (
            <motion.span key={s.id} animate={{ marginLeft: i === 0 ? 0 : open ? -2 : -9 }} transition={SPRING.settle} style={{ width: 28, height: 28, borderRadius: 999, overflow: "hidden", display: "block", flex: "none" }}>
              <MeshArt seed={s.domain} />
            </motion.span>
          ))}
        </span>
        <span style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{sources.length} {label}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={SPRING.settle} style={{ display: "inline-flex", opacity: 0.6 }}><Icon name="chevronDown" size={18} strokeWidth={2} /></motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul id={id} initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={reduce ? { duration: 0 } : SPRING.soft} style={{ listStyle: "none", margin: 0, padding: 0, overflow: "hidden" }}>
            <li style={{ height: 0 }} aria-hidden />
            {sources.map((s, i) => {
              const row = { display: "flex", alignItems: "center", gap: 12, padding: "10px 16px 10px 12px", margin: "0 6px", borderRadius: corner(14), color: "inherit", textDecoration: "none", transition: "background .15s" } as const;
              const body = (
                <>
                  <span aria-hidden style={{ width: 24, height: 24, borderRadius: corner(8), background: FILL3, display: "grid", placeItems: "center", fontSize: 12, fontWeight: 600, flex: "none", fontVariantNumeric: "tabular-nums" }}>{i + 1}</span>
                  <span style={{ minWidth: 0, flex: 1, display: "grid" }}>
                    <span style={{ fontSize: 14, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.title}</span>
                    <span style={{ fontSize: 12, opacity: 0.6 }}>{s.domain}</span>
                  </span>
                  {s.href && <Icon name="arrowUp" size={14} strokeWidth={2} style={{ rotate: "45deg", opacity: 0.5, flex: "none" }} />}
                </>
              );
              return (
                <motion.li key={s.id} initial={reduce ? false : { opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ ...SPRING.fade, delay: reduce ? 0 : 0.04 * i }}>
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noreferrer" style={row} onPointerEnter={(e) => (e.currentTarget.style.background = FILL3)} onPointerLeave={(e) => (e.currentTarget.style.background = "")} onFocus={(e) => (e.currentTarget.style.background = FILL3)} onBlur={(e) => (e.currentTarget.style.background = "")}>{body}</a>
                  ) : <div style={row}>{body}</div>}
                </motion.li>
              );
            })}
            <li style={{ height: 6 }} aria-hidden />
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
