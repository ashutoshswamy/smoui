import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { Spinner } from "./spinner";
import { Btn, mono } from "./agent-kit";
import { corner, EDGE, FILL1, FILL2, NEGATIVE, POSITIVE, SPRING } from "./tokens";

export interface Subagent {
  id: string;
  name: string;
  task: string;
  status: "queued" | "running" | "done" | "failed";
  /** Output so far. The last few lines show as a live tail. */
  log?: string[];
}

export interface SubagentPanelProps {
  agents: Subagent[];
  onCancel?: (id: string) => void;
  tail?: number;
  className?: string;
}

const WORD = { queued: "Queued", running: "Running", done: "Done", failed: "Failed" } as const;

/** Child agents running side by side. Each lane shows its task, its status and the tail of its log, new lines slide in, and a running lane can be cancelled. */
export function SubagentPanel({ agents, onCancel, tail = 3, className }: SubagentPanelProps) {
  const reduce = useReducedMotion();
  return (
    <div className={className} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 10 }}>
      {agents.map((a) => {
        const log = a.log ?? [];
        const from = Math.max(0, log.length - tail);
        return (
          <div key={a.id} style={{ display: "grid", gap: 10, alignContent: "start", padding: 14, borderRadius: corner(18), background: FILL1, boxShadow: EDGE, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ display: "grid", placeItems: "center", width: 24, height: 24, color: a.status === "failed" ? NEGATIVE : POSITIVE, opacity: a.status === "queued" ? 0.4 : 1 }}>
                {a.status === "running" ? <Spinner size={18} label={`${a.name} running`} /> : <Icon name={a.status === "failed" ? "exclamation" : a.status === "done" ? "check" : "clock"} size={20} strokeWidth={2.2} />}
              </span>
              <span style={{ display: "grid", flex: 1, minWidth: 0 }}>
                <span style={{ fontSize: 14, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.name}</span>
                <span aria-live="polite" style={{ fontSize: 12, opacity: 0.6 }}>{WORD[a.status]}</span>
              </span>
              {onCancel && a.status === "running" && <Btn label={`Cancel ${a.name}`} onClick={() => onCancel(a.id)}>Cancel</Btn>}
            </div>
            <span style={{ fontSize: 13, opacity: 0.75, lineHeight: 1.45 }}>{a.task}</span>
            <div style={{ minHeight: tail * 20 + 16, padding: "8px 10px", borderRadius: corner(12), background: FILL2, boxShadow: EDGE, overflow: "hidden", fontFamily: mono, fontSize: 12, lineHeight: "20px" }}>
              <AnimatePresence initial={false}>
                {log.slice(from).map((l, i, arr) => (
                  <motion.div key={from + i} layout={reduce ? false : "position"} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: i === arr.length - 1 ? 1 : 0.55, y: 0 }} exit={{ opacity: 0 }} transition={reduce ? { duration: 0 } : SPRING.fade} style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{l}</motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </div>
  );
}
