import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { Btn, mono } from "./agent-kit";
import { corner, EDGE, FILL1, FILL2, NEGATIVE, SPRING } from "./tokens";

export interface ErrorRetryCardProps {
  /** The tool or step that failed. */
  name: string;
  message: string;
  /** Arguments of the failed call. When given, "Edit and retry" appears. */
  input?: string;
  onRetry?: () => void;
  onRetryEdited?: (input: string) => void;
  onSkip?: () => void;
  className?: string;
}

/** A failed tool call with a way forward: retry as is, change the arguments and retry, or skip the step. */
export function ErrorRetryCard({ name, message, input, onRetry, onRetryEdited, onSkip, className }: ErrorRetryCardProps) {
  const reduce = useReducedMotion();
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(input ?? "");
  return (
    <div role="alert" className={className} style={{ minWidth: 300, borderRadius: corner(18), background: FILL1, boxShadow: EDGE, padding: 14, display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 10 }}>
        <span aria-hidden style={{ display: "grid", color: NEGATIVE, paddingTop: 1 }}><Icon name="exclamation" size={22} strokeWidth={2.2} /></span>
        <span style={{ display: "grid", gap: 4, minWidth: 0 }}>
          <span style={{ fontSize: 14, fontWeight: 600 }}><span style={{ fontFamily: mono }}>{name}</span> failed</span>
          <span style={{ fontSize: 13, lineHeight: 1.5, opacity: 0.8, wordBreak: "break-word" }}>{message}</span>
        </span>
      </div>
      <AnimatePresence initial={false}>
        {editing && (
          <motion.textarea key="edit" aria-label={`Arguments for ${name}`} value={text} onChange={(e) => setText(e.target.value)} rows={Math.min(8, text.split("\n").length + 1)} spellCheck={false}
            initial={reduce ? false : { opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={SPRING.fade}
            style={{ width: "100%", boxSizing: "border-box", resize: "vertical", padding: "10px 12px", border: 0, outline: "none", borderRadius: corner(12), background: FILL2, boxShadow: EDGE, color: "inherit", fontFamily: mono, fontSize: 12.5, lineHeight: 1.55 }} />
        )}
      </AnimatePresence>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {editing
          ? <><Btn variant="solid" onClick={() => onRetryEdited?.(text)}><Icon name="refresh" size={16} strokeWidth={2.2} />Retry with changes</Btn><Btn onClick={() => { setEditing(false); setText(input ?? ""); }}>Cancel</Btn></>
          : <><Btn variant="solid" onClick={onRetry}><Icon name="refresh" size={16} strokeWidth={2.2} />Retry</Btn>{input !== undefined && <Btn onClick={() => setEditing(true)}><Icon name="pencil" size={16} />Edit and retry</Btn>}{onSkip && <Btn onClick={onSkip}>Skip step</Btn>}</>}
      </div>
    </div>
  );
}
