import { isValidElement, useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { Spinner } from "./spinner";
import { corner, EDGE, FILL1, FILL2, FILL3, MONO, NEGATIVE, POSITIVE, RING, SPRING } from "./tokens";

export interface ToolCallCardProps {
  /** The function the model called, e.g. "search_orders". */
  name: string;
  status: "running" | "done" | "error";
  /** Arguments sent. Objects print as formatted JSON. */
  input?: unknown;
  /** What came back. Objects print as formatted JSON; strings and elements render as they are. */
  output?: unknown;
  /** Shown instead of the output when status is "error". */
  error?: string;
  /** Run time in ms, shown once it has finished. */
  durationMs?: number;
  defaultOpen?: boolean;
  className?: string;
}

const mono = MONO;
const show = (v: unknown) => (typeof v === "string" ? v : JSON.stringify(v, null, 2));
const took = (ms: number) => (ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(1)} s`);

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div style={{ display: "grid", gap: 6 }}>
      <span style={{ fontSize: 12, fontWeight: 600, opacity: 0.6 }}>{title}</span>
      <pre style={{ margin: 0, maxHeight: 200, overflow: "auto", padding: "10px 12px", borderRadius: corner(12), background: FILL2, boxShadow: EDGE, font: "inherit", fontFamily: mono, fontSize: 12.5, lineHeight: 1.55, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{children}</pre>
    </div>
  );
}

/** An agent's tool call as one collapsible row. The status swaps between a spinner, a tick and a warning, the run time lands when it finishes, and opening reveals the input and the result. */
export function ToolCallCard({ name, status, input, output, error, durationMs, defaultOpen = false, className }: ToolCallCardProps) {
  const reduce = useReducedMotion();
  const body = useId();
  const [open, setOpen] = useState(defaultOpen);
  const [key, setKey] = useState(false);
  const failed = status === "error";

  return (
    <div className={className} style={{ minWidth: 280, borderRadius: corner(18), background: FILL1, boxShadow: EDGE, overflow: "hidden" }}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={body}
        onClick={() => setOpen((o) => !o)}
        onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setKey(true); }}
        onBlur={() => setKey(false)}
        style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", minHeight: 52, padding: "8px 14px 8px 12px", border: 0, background: "none", color: "inherit", font: "inherit", textAlign: "left", cursor: "pointer", borderRadius: corner(18), boxShadow: RING(key) }}
      >
        <span style={{ display: "grid", placeItems: "center", width: 28, height: 28, flexShrink: 0 }}>
          <AnimatePresence initial={false} mode="wait">
            <motion.span key={status} initial={reduce ? false : { scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={reduce ? { duration: 0 } : SPRING.pop} style={{ display: "grid", placeItems: "center", color: failed ? NEGATIVE : POSITIVE }}>
              {status === "running" ? <Spinner size={18} label={`Running ${name}`} /> : <Icon name={failed ? "exclamation" : "check"} size={20} strokeWidth={2.4} />}
            </motion.span>
          </AnimatePresence>
        </span>
        <span style={{ display: "grid", flex: 1, minWidth: 0, gap: 1 }}>
          <span style={{ fontFamily: mono, fontSize: 14, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{name}</span>
          <span aria-live="polite" style={{ fontSize: 12, opacity: 0.6, fontVariantNumeric: "tabular-nums" }}>
            {status === "running" ? "Running" : failed ? "Failed" : "Finished"}{status !== "running" && durationMs !== undefined ? ` in ${took(durationMs)}` : ""}
          </span>
        </span>
        <motion.span aria-hidden animate={{ rotate: open ? 180 : 0 }} transition={reduce ? { duration: 0 } : SPRING.settle} style={{ display: "grid", opacity: 0.6 }}><Icon name="chevronDown" size={18} /></motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={body}
            role="region"
            aria-label={`${name} details`}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ height: SPRING.calm, opacity: { duration: 0.2 } }}
            style={{ overflow: "hidden" }}
          >
            <div style={{ display: "grid", gap: 12, padding: "2px 14px 14px", background: "none" }}>
              {input !== undefined && <Block title="Input">{show(input)}</Block>}
              {status === "running" ? (
                <span style={{ fontSize: 13, opacity: 0.6, padding: "2px 0" }}>Waiting for a result</span>
              ) : failed ? (
                <div style={{ display: "grid", gap: 6 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: NEGATIVE }}>Error</span>
                  <div style={{ padding: "10px 12px", borderRadius: corner(12), background: FILL3, color: NEGATIVE, fontFamily: mono, fontSize: 12.5, lineHeight: 1.55 }}>{error ?? "The call failed."}</div>
                </div>
              ) : output !== undefined ? (
                <Block title="Output">{isValidElement(output) ? output : show(output)}</Block>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
