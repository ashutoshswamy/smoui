import { Reorder, motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { Spinner } from "./spinner";
import { corner, EDGE, FILL1, FILL3, NEGATIVE, POSITIVE, SPRING } from "./tokens";
import { useCorner } from "./style-provider";

export interface PlanStep {
  id: string;
  title: string;
  detail?: string;
  status: "pending" | "running" | "done" | "failed" | "skipped";
}

export interface PlanListProps {
  steps: PlanStep[];
  /** Called with the new order. Passing it lets you drag steps that have not started. */
  onReorder?: (steps: PlanStep[]) => void;
  /** Adds a skip button to pending steps. */
  onSkip?: (id: string) => void;
  title?: string;
  className?: string;
}

function Mark({ s }: { s: PlanStep["status"] }) {
  const box = { display: "grid", placeItems: "center", width: 24, height: 24, borderRadius: 999, flexShrink: 0 } as const;
  if (s === "running") return <span style={box}><Spinner size={18} label="Running" /></span>;
  if (s === "done") return <span style={{ ...box, background: POSITIVE, color: "var(--smoui-on-positive, #071b0d)" }}><Icon name="check" size={14} strokeWidth={3} /></span>;
  if (s === "failed") return <span style={{ ...box, background: NEGATIVE, color: "#fff" }}><Icon name="exclamation" size={14} strokeWidth={3} /></span>;
  if (s === "skipped") return <span style={{ ...box, background: FILL3, opacity: 0.7 }}><Icon name="minus" size={14} strokeWidth={2.6} /></span>;
  return <span style={{ ...box, background: FILL3 }} />;
}

/** The agent's plan as a live checklist. Each step moves pending, running, done, failed or skipped; steps that have not started can be dragged into a new order or skipped before they run. */
export function PlanList({ steps, onReorder, onSkip, title = "Plan", className }: PlanListProps) {
  const cornerOf = useCorner();
  const reduce = useReducedMotion();
  const done = steps.filter((s) => s.status === "done" || s.status === "skipped").length;
  return (
    <div className={className} style={{ minWidth: 300, borderRadius: corner(18), background: FILL1, boxShadow: EDGE, padding: "14px 14px 8px" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 600 }}>{title}</span>
        <span aria-live="polite" style={{ fontSize: 12, opacity: 0.6, fontVariantNumeric: "tabular-nums" }}>{done} of {steps.length} done</span>
      </div>
      <Reorder.Group axis="y" values={steps} onReorder={(v) => onReorder?.(v)} style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 2 }}>
        {steps.map((s) => {
          const drag = !!onReorder && s.status === "pending";
          return (
            <Reorder.Item key={s.id} value={s} dragListener={drag} layout={reduce ? undefined : "position"} transition={SPRING.soft} whileDrag={{ scale: 1.02, background: FILL3 }}
              style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 48, padding: "6px 8px", borderRadius: cornerOf(12), cursor: drag ? "grab" : "default", opacity: s.status === "skipped" ? 0.5 : 1 }}>
              <Mark s={s.status} />
              <span style={{ display: "grid", flex: 1, minWidth: 0 }}>
                <span style={{ fontSize: 14, fontWeight: s.status === "running" ? 600 : 400, textDecoration: s.status === "skipped" ? "line-through" : "none" }}>{s.title}</span>
                {s.detail && <span style={{ fontSize: 12, opacity: 0.6 }}>{s.detail}</span>}
              </span>
              {onSkip && s.status === "pending" && (
                <motion.button type="button" aria-label={`Skip ${s.title}`} onClick={() => onSkip(s.id)} whileTap={reduce ? undefined : { scale: 0.9 }} style={{ width: 28, height: 28, border: 0, borderRadius: corner(999), background: FILL3, color: "inherit", cursor: "pointer", display: "grid", placeItems: "center", padding: 0 }}><Icon name="xMark" size={14} strokeWidth={2.4} /></motion.button>
              )}
            </Reorder.Item>
          );
        })}
      </Reorder.Group>
    </div>
  );
}
