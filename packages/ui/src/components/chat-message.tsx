import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Avatar } from "./avatar";
import { corner, EDGE, FADE_BLUR, FILL2, SPRING } from "./tokens";
import { StreamingText } from "./streaming-text";
import { TypingIndicator } from "./typing-indicator";
import { MessageActions } from "./message-actions";

export interface ChatMessageProps {
  role: "user" | "assistant";
  name?: string;
  text: string;
  /** Assistant only: show the typing dots for this many ms, then stream the text in. 0 shows the text at once. */
  typingMs?: number;
  /** Characters per second while streaming. */
  speed?: number;
  /** Assistant only: show copy, vote and regenerate once the text has arrived. */
  actions?: boolean;
  className?: string;
}

/** One chat message. Yours is a soft right-aligned bubble; the assistant's types, streams, then reveals its action row. */
export function ChatMessage({ role, name, text, typingMs = 0, speed = 55, actions = false, className }: ChatMessageProps) {
  const reduce = useReducedMotion();
  const ai = role === "assistant";
  const [phase, setPhase] = useState<"typing" | "stream" | "done">(ai && typingMs && !reduce ? "typing" : ai && !reduce ? "stream" : "done");

  useEffect(() => {
    if (!ai || reduce) return;
    const t1 = setTimeout(() => setPhase("stream"), phase === "typing" ? typingMs : 0);
    const t2 = setTimeout(() => setPhase("done"), (phase === "typing" ? typingMs : 0) + (text.length / speed) * 1000 + 250);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!ai) {
    return (
      <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={SPRING.settle} style={{ display: "flex", justifyContent: "flex-end", transformOrigin: "100% 100%" }}>
        <p style={{ margin: 0, maxWidth: "80%", padding: "10px 16px", borderRadius: `${corner(20)} ${corner(20)} ${corner(6)} ${corner(20)}`, background: FILL2, boxShadow: EDGE, fontSize: 15, lineHeight: 1.5 }}>{text}</p>
      </motion.div>
    );
  }
  return (
    <div className={className} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
      <Avatar name={name ?? "Assistant"} size={32} palette={6} />
      <div style={{ flex: 1, minWidth: 0, fontSize: 15, lineHeight: 1.6 }}>
        <AnimatePresence mode="popLayout" initial={false}>
          {phase === "typing" ? (
            <motion.div key="t" exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.12 } }}><TypingIndicator /></motion.div>
          ) : (
            <motion.div key="s" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={FADE_BLUR}>
              {phase === "stream" ? <StreamingText text={text} speed={speed} /> : text}
            </motion.div>
          )}
        </AnimatePresence>
        {actions && (
          <motion.div initial={false} animate={{ opacity: phase === "done" ? 1 : 0, y: phase === "done" ? 0 : 6, height: "auto" }} transition={SPRING.soft} style={{ marginTop: 8, pointerEvents: phase === "done" ? "auto" : "none" }}>
            <MessageActions text={text} />
          </motion.div>
        )}
      </div>
    </div>
  );
}
