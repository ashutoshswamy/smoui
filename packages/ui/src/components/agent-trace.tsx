import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { mono } from "./agent-kit";
import { corner, EDGE, FILL1, FILL3, NEGATIVE, SPRING, tone } from "./tokens";

export interface TraceSpan {
  id: string;
  name: string;
  kind: "agent" | "llm" | "tool";
  /** Milliseconds from the start of the run. */
  start: number;
  end: number;
  tokens?: number;
  error?: boolean;
  children?: TraceSpan[];
}

export interface AgentTraceProps {
  spans: TraceSpan[];
  className?: string;
}

const TONE = { agent: 22, llm: 55, tool: 85 } as const;
const took = (ms: number) => (ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(1)} s`);
const maxEnd = (s: TraceSpan[]): number => Math.max(0, ...s.map((x) => Math.max(x.end, maxEnd(x.children ?? []))));

/** A run as a waterfall. Spans nest under the agent or step that started them, each bar sits at its real start and length on one shared timeline, durations line up in their own column, and a parent folds away its children. */
export function AgentTrace({ spans, className }: AgentTraceProps) {
  const total = maxEnd(spans) || 1;
  return (
    <div className={className} role="group" aria-label="Run trace" style={{ minWidth: 340, borderRadius: corner(18), background: FILL1, boxShadow: EDGE, padding: "10px 10px 12px" }}>
      <div style={{ display: "grid", gridTemplateColumns: COLS, gap: 10, padding: "2px 4px 8px", fontSize: 12, opacity: 0.6, fontVariantNumeric: "tabular-nums" }}>
        <span>Step</span>
        <span style={{ display: "flex", justifyContent: "space-between" }}><span>0</span><span>{took(total)}</span></span>
        <span style={{ textAlign: "right" }}>Took</span>
      </div>
      {spans.map((s) => <Row key={s.id} s={s} depth={0} total={total} />)}
    </div>
  );
}

const COLS = "minmax(110px, 34%) minmax(0, 1fr) 56px";

function Row({ s, depth, total }: { s: TraceSpan; depth: number; total: number }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(true);
  const kids = s.children ?? [];
  const left = (s.start / total) * 100;
  const width = Math.max(((s.end - s.start) / total) * 100, 1.5);
  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: COLS, alignItems: "center", gap: 10, minHeight: 36, padding: "0 4px", borderRadius: corner(10) }}>
        <span style={{ display: "flex", alignItems: "center", gap: 4, minWidth: 0, paddingLeft: depth * 16 }}>
          {kids.length ? (
            <button type="button" aria-expanded={open} aria-label={`${open ? "Collapse" : "Expand"} ${s.name}`} onClick={() => setOpen((o) => !o)} style={{ display: "grid", placeItems: "center", width: 22, height: 22, flexShrink: 0, border: 0, borderRadius: corner(8), background: "none", color: "inherit", cursor: "pointer", padding: 0 }}>
              <motion.span aria-hidden animate={{ rotate: open ? 0 : -90 }} transition={reduce ? { duration: 0 } : SPRING.settle} style={{ display: "grid", opacity: 0.6 }}><Icon name="chevronDown" size={14} strokeWidth={2.2} /></motion.span>
            </button>
          ) : <span style={{ width: 22, flexShrink: 0 }} />}
          <span style={{ display: "grid", minWidth: 0 }}>
            <span style={{ fontFamily: s.kind === "tool" ? mono : "inherit", fontSize: 13, fontWeight: s.kind === "agent" ? 600 : 400, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: s.error ? NEGATIVE : undefined }}>{s.name}</span>
            {s.tokens !== undefined && <span style={{ fontSize: 11, opacity: 0.55, fontVariantNumeric: "tabular-nums" }}>{s.tokens.toLocaleString("en-US")} tokens</span>}
          </span>
        </span>
        <span aria-hidden style={{ position: "relative", height: 14, borderRadius: corner(7), background: FILL3, overflow: "hidden" }}>
          <motion.span
            initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={reduce ? { duration: 0 } : SPRING.calm}
            style={{ position: "absolute", top: 0, bottom: 0, left: `${Math.min(left, 100 - width)}%`, width: `${width}%`, borderRadius: corner(7), background: s.error ? NEGATIVE : tone(TONE[s.kind]), transformOrigin: "left" }}
          />
        </span>
        <span aria-label={`${took(s.end - s.start)}${s.error ? ", failed" : ""}`} style={{ textAlign: "right", fontSize: 12, fontVariantNumeric: "tabular-nums", color: s.error ? NEGATIVE : undefined }}>{took(s.end - s.start)}</span>
      </div>
      {open && kids.map((k) => <Row key={k.id} s={k} depth={depth + 1} total={total} />)}
    </>
  );
}
