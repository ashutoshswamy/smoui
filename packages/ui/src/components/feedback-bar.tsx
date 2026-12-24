import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FILL2, FILL3, ON_ACCENT, SPRING } from "./tokens";
import { Icon } from "./icon";
import { useCorner } from "./style-provider";

export interface Feedback {
  vote: "up" | "down";
  reasons: string[];
}

export interface FeedbackBarProps {
  onSubmit?: (feedback: Feedback) => void;
  /** Reason chips offered after each vote. */
  reasons?: { up: string[]; down: string[] };
  className?: string;
}

const DEFAULT = { up: ["Accurate", "Clear", "Useful"], down: ["Wrong", "Too long", "Off topic"] };

/** Thumbs under an answer. A vote opens a few reasons to tick, Send closes it with a thank-you. */
export function FeedbackBar({ onSubmit, reasons = DEFAULT, className }: FeedbackBarProps) {
  const cornerOf = useCorner();
  const [vote, setVote] = useState<"up" | "down" | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const reduce = useReducedMotion();
  const choose = (v: "up" | "down") => { setVote(vote === v ? null : v); setPicked([]); };
  const thumb = (v: "up" | "down") => {
    const on = vote === v;
    return (
      <motion.button key={v} type="button" aria-label={v === "up" ? "Good answer" : "Bad answer"} aria-pressed={on} onClick={() => choose(v)} whileTap={{ scale: 0.85 }} transition={SPRING.pop}
        style={{ border: 0, width: 40, height: 40, borderRadius: corner(999), background: on ? ACCENT : "transparent", color: on ? ON_ACCENT : "inherit", cursor: "pointer", display: "grid", placeItems: "center", padding: 0, transition: "background .2s, color .2s" }}>
        <motion.span animate={{ scale: on ? [1, 1.3, 1] : 1, rotate: on ? [0, v === "up" ? -14 : 14, 0] : 0 }} transition={{ duration: 0.4 }} style={{ display: "grid" }}>
          <Icon name={on ? (v === "up" ? "thumbUpSolid" : "thumbDownSolid") : v === "up" ? "thumbUp" : "thumbDown"} size={20} strokeWidth={1.75} />
        </motion.span>
      </motion.button>
    );
  };
  return (
    <motion.div layout className={className} transition={SPRING.soft} style={{ display: "inline-grid", borderRadius: cornerOf(24), background: FILL2, boxShadow: EDGE, overflow: "hidden", maxWidth: 360 }}>
      {sent ? (
        <motion.p initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={SPRING.fade} role="status" style={{ margin: 0, height: 48, padding: "0 18px", display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 500 }}>
          <Icon name="check" size={18} strokeWidth={2.25} /> Thanks, that helps.
        </motion.p>
      ) : (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: 2, padding: "4px 8px 4px 18px", minHeight: 48 }}>
            <span style={{ flex: 1, fontSize: 14, opacity: 0.7, paddingRight: 12 }}>Was this helpful?</span>
            {thumb("up")}{thumb("down")}
          </div>
          <AnimatePresence initial={false}>
            {vote && (
              <motion.div key="more" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={reduce ? { duration: 0 } : SPRING.soft} style={{ overflow: "hidden" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: "4px 14px 14px" }}>
                  {reasons[vote].map((r) => {
                    const on = picked.includes(r);
                    return (
                      <motion.button key={vote + r} type="button" aria-pressed={on} onClick={() => setPicked(on ? picked.filter((x) => x !== r) : [...picked, r])} whileTap={{ scale: 0.94 }} transition={SPRING.pop}
                        style={{ border: 0, height: 32, padding: "0 14px", borderRadius: corner(999), font: "inherit", fontSize: 13, cursor: "pointer", background: on ? ACCENT : FILL3, color: on ? ON_ACCENT : "inherit", transition: "background .18s, color .18s" }}>{r}</motion.button>
                    );
                  })}
                  <motion.button type="button" onClick={() => { setSent(true); onSubmit?.({ vote, reasons: picked }); }} whileTap={{ scale: 0.94 }} transition={SPRING.pop}
                    style={{ border: 0, height: 32, padding: "0 14px", marginLeft: "auto", borderRadius: corner(999), font: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer", background: "transparent", color: "inherit", display: "inline-flex", alignItems: "center", gap: 6 }}>Send <Icon name="send" size={14} strokeWidth={2} /></motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </motion.div>
  );
}
