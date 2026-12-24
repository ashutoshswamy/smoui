import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { Btn, mono } from "./agent-kit";
import { corner, EDGE, FILL1, FILL2, NEGATIVE, POSITIVE, SPRING } from "./tokens";

export interface DiffHunk {
  id: string;
  /** e.g. "@@ -12,6 +12,9 @@". */
  header?: string;
  lines: { type: "add" | "del" | "ctx"; text: string }[];
}

export interface FileDiffCardProps {
  path: string;
  hunks: DiffHunk[];
  /** Called each time a hunk is accepted or rejected. */
  onDecide?: (hunkId: string, decision: "accepted" | "rejected") => void;
  className?: string;
}

const SIGN = { add: "+", del: "-", ctx: " " } as const;
const tint = (c: string) => `color-mix(in srgb, ${c} 16%, transparent)`;

/** An edit the agent proposes to one file, hunk by hunk. Accept or reject each change, or take them all; decided hunks fade and show their verdict. */
export function FileDiffCard({ path, hunks, onDecide, className }: FileDiffCardProps) {
  const reduce = useReducedMotion();
  const [d, setD] = useState<Record<string, "accepted" | "rejected">>({});
  const decide = (id: string, v: "accepted" | "rejected") => { setD((o) => ({ ...o, [id]: v })); onDecide?.(id, v); };
  const adds = hunks.reduce((n, h) => n + h.lines.filter((l) => l.type === "add").length, 0);
  const dels = hunks.reduce((n, h) => n + h.lines.filter((l) => l.type === "del").length, 0);
  const open = hunks.filter((h) => !d[h.id]);
  return (
    <div className={className} style={{ minWidth: 320, borderRadius: corner(18), background: FILL1, boxShadow: EDGE, overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px 10px 14px", flexWrap: "wrap" }}>
        <span aria-hidden style={{ display: "grid", opacity: 0.7 }}><Icon name="document" size={18} /></span>
        <span style={{ flex: 1, minWidth: 120, fontFamily: mono, fontSize: 13, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{path}</span>
        <span style={{ fontFamily: mono, fontSize: 12, fontVariantNumeric: "tabular-nums" }}><span style={{ color: POSITIVE }}>+{adds}</span> <span style={{ color: NEGATIVE }}>-{dels}</span></span>
        {open.length > 1 && <Btn variant="solid" onClick={() => open.forEach((h) => decide(h.id, "accepted"))}>Accept all</Btn>}
      </div>
      <div style={{ display: "grid", gap: 8, padding: "0 8px 8px" }}>
        {hunks.map((h) => {
          const v = d[h.id];
          return (
            <motion.div key={h.id} animate={{ opacity: v === "rejected" ? 0.5 : 1 }} transition={reduce ? { duration: 0 } : SPRING.fade} style={{ borderRadius: corner(14), background: FILL2, boxShadow: EDGE, overflow: "hidden" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, minHeight: 40, padding: "4px 6px 4px 12px" }}>
                <span style={{ flex: 1, fontFamily: mono, fontSize: 12, opacity: 0.6 }}>{h.header ?? "Change"}</span>
                {v ? <span aria-live="polite" style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 600, color: v === "accepted" ? POSITIVE : NEGATIVE, padding: "0 8px" }}><Icon name={v === "accepted" ? "check" : "xMark"} size={14} strokeWidth={2.6} />{v === "accepted" ? "Accepted" : "Rejected"}</span>
                  : <><Btn label={`Reject ${h.header ?? "change"}`} onClick={() => decide(h.id, "rejected")}>Reject</Btn><Btn variant="solid" label={`Accept ${h.header ?? "change"}`} onClick={() => decide(h.id, "accepted")}>Accept</Btn></>}
              </div>
              <pre tabIndex={0} aria-label="Changed lines" style={{ margin: 0, overflowX: "auto", fontFamily: mono, fontSize: 12.5, lineHeight: 1.6 }}>
                {h.lines.map((l, i) => (
                  <div key={i} style={{ display: "flex", padding: "0 12px", minWidth: "max-content", background: l.type === "add" ? tint(POSITIVE) : l.type === "del" ? tint(NEGATIVE) : "none", textDecoration: v === "rejected" && l.type === "add" ? "line-through" : "none" }}>
                    <span aria-hidden style={{ width: 16, opacity: 0.6, flexShrink: 0 }}>{SIGN[l.type]}</span><span>{l.text || " "}</span>
                  </div>
                ))}
              </pre>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
