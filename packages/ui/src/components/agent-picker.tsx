import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { corner, EDGE, FILL1, FILL2, FILL3, SPRING } from "./tokens";
import { useCorner } from "./style-provider";

export interface AgentOption {
  id: string;
  name: string;
  description: string;
  /** Tools it can use, shown as chips. */
  tools?: string[];
  /** Short cost or speed note, e.g. "~2 min, low cost". */
  meta?: string;
}

export interface AgentPickerProps {
  agents: AgentOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  label: string;
  className?: string;
}

/** Choose which agent takes the job. Each card says what it is for, which tools it holds and what it costs; a selection marker slides between cards. Arrow keys move through them. */
export function AgentPicker({ agents, value, defaultValue, onChange, label, className }: AgentPickerProps) {
  const cornerOf = useCorner();
  const reduce = useReducedMotion();
  const id = useId();
  const [inner, setInner] = useState(defaultValue ?? agents[0]?.id);
  const cur = value ?? inner;
  const pick = (a: string) => { if (value === undefined) setInner(a); onChange?.(a); };
  const move = (i: number, d: number) => { const n = agents[(i + d + agents.length) % agents.length]; pick(n.id); document.getElementById(`${id}-${n.id}`)?.focus(); };
  return (
    <div role="radiogroup" aria-label={label} className={className} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 10 }}>
      {agents.map((a, i) => {
        const on = a.id === cur;
        return (
          <button key={a.id} id={`${id}-${a.id}`} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} onClick={() => pick(a.id)}
            onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); move(i, 1); } if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); move(i, -1); } }}
            style={{ position: "relative", display: "grid", gap: 8, alignContent: "start", textAlign: "left", padding: 14, border: 0, borderRadius: corner(18), background: FILL1, boxShadow: EDGE, color: "inherit", font: "inherit", cursor: "pointer" }}>
            {on && <motion.span layoutId={`${id}-sel`} aria-hidden transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(18), background: FILL3 }} />}
            <span style={{ position: "relative", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ flex: 1, fontSize: 15, fontWeight: 600 }}>{a.name}</span>
              <motion.span aria-hidden initial={false} animate={{ scale: on ? 1 : 0.4, opacity: on ? 1 : 0 }} transition={reduce ? { duration: 0 } : SPRING.pop} style={{ display: "grid" }}><Icon name="check" size={18} strokeWidth={2.6} /></motion.span>
            </span>
            <span style={{ position: "relative", fontSize: 13, lineHeight: 1.45, opacity: 0.75 }}>{a.description}</span>
            {a.tools && <span style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: 6 }}>{a.tools.map((t) => <span key={t} style={{ fontSize: 12, padding: "2px 9px", borderRadius: corner(999), background: FILL2, boxShadow: EDGE }}>{t}</span>)}</span>}
            {a.meta && <span style={{ position: "relative", fontSize: 12, opacity: 0.6 }}>{a.meta}</span>}
          </button>
        );
      })}
    </div>
  );
}
