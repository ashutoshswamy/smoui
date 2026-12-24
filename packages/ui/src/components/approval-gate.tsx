import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { Btn, mono } from "./agent-kit";
import { corner, EDGE, FILL1, FILL2, NEGATIVE, POSITIVE, SPRING, WARNING } from "./tokens";

export interface ApprovalGateProps {
  /** The tool the agent wants to run. */
  name: string;
  /** What it will run with. Objects print as JSON and can be edited before approving. */
  input?: unknown;
  risk?: "low" | "medium" | "high";
  /** Gets the (possibly edited) input and whether "always allow" is ticked. */
  onApprove?: (input: unknown, always: boolean) => void;
  onDeny?: () => void;
  className?: string;
}

const RISK = { low: ["Low risk", POSITIVE], medium: ["Changes data", WARNING], high: ["Hard to undo", NEGATIVE] } as const;

/** Human-in-the-loop gate: an agent asks before it runs a tool. Review the input, edit it if it is wrong, approve once or always, or deny. The card settles into its decision. */
export function ApprovalGate({ name, input, risk = "medium", onApprove, onDeny, className }: ApprovalGateProps) {
  const reduce = useReducedMotion();
  const [state, setState] = useState<"ask" | "approved" | "denied">("ask");
  const [editing, setEditing] = useState(false);
  const [always, setAlways] = useState(false);
  const [text, setText] = useState(typeof input === "string" ? input : JSON.stringify(input, null, 2) ?? "");
  const [bad, setBad] = useState(false);
  const [label, color] = RISK[risk];

  const approve = () => {
    let out: unknown = text;
    if (typeof input !== "string" && input !== undefined) { try { out = JSON.parse(text); } catch { setBad(true); return; } }
    setState("approved"); onApprove?.(out, always);
  };

  return (
    <div className={className} style={{ minWidth: 300, borderRadius: corner(18), background: FILL1, boxShadow: EDGE, padding: 14, display: "grid", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span aria-hidden style={{ display: "grid", color: state === "approved" ? POSITIVE : state === "denied" ? NEGATIVE : color }}><Icon name={state === "approved" ? "check" : state === "denied" ? "xMark" : "shieldCheck"} size={22} strokeWidth={2} /></span>
        <span style={{ display: "grid", flex: 1, minWidth: 0 }}>
          <span style={{ fontFamily: mono, fontSize: 14, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{name}</span>
          <span aria-live="polite" style={{ fontSize: 12, opacity: 0.65 }}>{state === "ask" ? "Wants to run this" : state === "approved" ? "Approved" : "Denied"}</span>
        </span>
        {state === "ask" && <span style={{ fontSize: 12, fontWeight: 600, color, padding: "3px 10px", borderRadius: corner(999), background: FILL2, boxShadow: EDGE }}>{label}</span>}
      </div>
      <AnimatePresence initial={false}>
        {state === "ask" && (
          <motion.div initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduce ? undefined : { height: 0, opacity: 0 }} transition={{ height: SPRING.calm, opacity: { duration: 0.2 } }} style={{ overflow: "hidden" }}>
            <div style={{ display: "grid", gap: 12 }}>
              {input !== undefined && (editing
                ? <textarea aria-label={`Input for ${name}`} aria-invalid={bad || undefined} value={text} onChange={(e) => { setText(e.target.value); setBad(false); }} rows={Math.min(10, text.split("\n").length + 1)} spellCheck={false} style={{ width: "100%", boxSizing: "border-box", resize: "vertical", padding: "10px 12px", border: 0, outline: "none", borderRadius: corner(12), background: FILL2, boxShadow: EDGE, color: "inherit", fontFamily: mono, fontSize: 12.5, lineHeight: 1.55 }} />
                : <pre style={{ margin: 0, maxHeight: 180, overflow: "auto", padding: "10px 12px", borderRadius: corner(12), background: FILL2, boxShadow: EDGE, fontFamily: mono, fontSize: 12.5, lineHeight: 1.55, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{text}</pre>)}
              {bad && <span role="alert" style={{ fontSize: 13, color: NEGATIVE }}>That is not valid JSON. Fix it or cancel the edit.</span>}
              <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, cursor: "pointer" }}>
                <input type="checkbox" checked={always} onChange={(e) => setAlways(e.target.checked)} style={{ width: 16, height: 16, accentColor: "currentColor" }} />
                Always allow {name}
              </label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <Btn variant="solid" onClick={approve}><Icon name="check" size={16} strokeWidth={2.4} />Approve</Btn>
                {input !== undefined && <Btn onClick={() => { setEditing((e) => !e); setBad(false); }}><Icon name="pencil" size={16} />{editing ? "Done" : "Edit"}</Btn>}
                <Btn variant="danger" onClick={() => { setState("denied"); onDeny?.(); }}>Deny</Btn>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
