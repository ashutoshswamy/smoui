import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { Spinner } from "./spinner";
import { EDGE, FILL2, NEGATIVE, POSITIVE, SPRING, WARNING } from "./tokens";
import { useCorner } from "./style-provider";

export type AgentState = "idle" | "thinking" | "tool" | "waiting" | "error";

export interface AgentStatusPillProps {
  state: AgentState;
  /** Overrides the default wording, e.g. the tool name while state is "tool". */
  label?: string;
  className?: string;
}

const WORDS: Record<AgentState, string> = { idle: "Ready", thinking: "Thinking", tool: "Using a tool", waiting: "Waiting for you", error: "Something went wrong" };

/** One pill for what an agent is doing: ready, thinking, using a tool, waiting on you or failed. The glyph and the width morph between states so the header never jumps. */
export function AgentStatusPill({ state, label, className }: AgentStatusPillProps) {
  const cornerOf = useCorner();
  const reduce = useReducedMotion();
  const color = state === "error" ? NEGATIVE : state === "waiting" ? WARNING : state === "idle" ? POSITIVE : "inherit";
  return (
    <motion.span role="status" layout={reduce ? false : true} transition={SPRING.soft} className={className} style={{ display: "inline-flex", alignItems: "center", gap: 8, height: 32, padding: "0 14px 0 10px", borderRadius: cornerOf(999), background: FILL2, boxShadow: EDGE, fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", color: "inherit" }}>
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span key={state} initial={reduce ? false : { scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }} transition={reduce ? { duration: 0 } : SPRING.pop} style={{ display: "grid", placeItems: "center", width: 18, height: 18, color }}>
          {state === "thinking" || state === "tool" ? <Spinner size={16} label="Working" /> : <Icon name={state === "idle" ? "check" : state === "waiting" ? "clock" : "exclamation"} size={18} strokeWidth={2.4} />}
        </motion.span>
      </AnimatePresence>
      <motion.span layout={reduce ? false : "position"}>{label ?? WORDS[state]}</motion.span>
    </motion.span>
  );
}
