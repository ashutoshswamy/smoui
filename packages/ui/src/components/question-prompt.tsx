import { useId, useState } from "react";
import { Icon } from "./icon";
import { Btn } from "./agent-kit";
import { corner, EDGE, FILL1, FILL2, FILL3 } from "./tokens";

export interface QuestionOption {
  id: string;
  label: string;
  hint?: string;
}

export interface QuestionPromptProps {
  question: string;
  options: QuestionOption[];
  /** Allow more than one answer. */
  multiple?: boolean;
  /** Adds a free-text "Something else" row. */
  allowOther?: boolean;
  /** Gets the chosen option ids, plus the typed text when "other" was used. */
  onSubmit?: (answer: { ids: string[]; other?: string }) => void;
  onSkip?: () => void;
  className?: string;
}

/** A clarifying question from the agent: tap an option (or several), or type your own, then send. Skipping lets it carry on with its best guess. */
export function QuestionPrompt({ question, options, multiple, allowOther, onSubmit, onSkip, className }: QuestionPromptProps) {
  const id = useId();
  const [ids, setIds] = useState<string[]>([]);
  const [other, setOther] = useState("");
  const [sent, setSent] = useState(false);
  const toggle = (o: string) => setIds((c) => (multiple ? (c.includes(o) ? c.filter((x) => x !== o) : [...c, o]) : [o]));
  const ready = ids.length > 0 || other.trim().length > 0;
  const send = () => { setSent(true); onSubmit?.({ ids, other: other.trim() || undefined }); };
  return (
    <div className={className} role={multiple ? "group" : "radiogroup"} aria-labelledby={`${id}-q`} style={{ minWidth: 300, display: "grid", gap: 12, padding: 14, borderRadius: corner(18), background: FILL1, boxShadow: EDGE }}>
      <span id={`${id}-q`} style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.4 }}>{question}</span>
      <div style={{ display: "grid", gap: 6 }}>
        {options.map((o) => {
          const on = ids.includes(o.id);
          return (
            <button key={o.id} type="button" role={multiple ? "checkbox" : "radio"} aria-checked={on} disabled={sent} onClick={() => toggle(o.id)}
              style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 48, padding: "6px 12px", border: 0, borderRadius: corner(14), background: on ? FILL3 : FILL2, boxShadow: EDGE, color: "inherit", font: "inherit", textAlign: "left", cursor: sent ? "default" : "pointer", transition: "background .2s" }}>
              <span style={{ display: "grid", flex: 1, minWidth: 0 }}>
                <span style={{ fontSize: 14, fontWeight: on ? 600 : 400 }}>{o.label}</span>
                {o.hint && <span style={{ fontSize: 12, opacity: 0.6 }}>{o.hint}</span>}
              </span>
              <span aria-hidden style={{ display: "grid", opacity: on ? 1 : 0 }}><Icon name="check" size={18} strokeWidth={2.6} /></span>
            </button>
          );
        })}
        {allowOther && <input aria-label="Something else" disabled={sent} value={other} placeholder="Something else" onChange={(e) => { setOther(e.target.value); if (!multiple) setIds([]); }} style={{ minHeight: 48, boxSizing: "border-box", padding: "0 12px", border: 0, outline: "none", borderRadius: corner(14), background: FILL2, boxShadow: EDGE, color: "inherit", font: "inherit", fontSize: 14 }} />}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <Btn variant="solid" disabled={!ready || sent} onClick={send}>{sent ? "Sent" : "Send"}</Btn>
        {onSkip && !sent && <Btn onClick={() => { setSent(true); onSkip(); }}>Skip</Btn>}
      </div>
    </div>
  );
}
