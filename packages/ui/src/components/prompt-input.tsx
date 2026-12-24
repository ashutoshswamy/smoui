import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FADE_BLUR, FILL1, FILL2, INVERSE, LIFT, ON_INVERSE, SPRING } from "./tokens";
import { Icon } from "./icon";

export interface PromptInputProps {
  /** Called with the text on Enter or the send button. Return a promise to hold the loading state until it settles. */
  onSend?: (text: string) => Promise<unknown> | void;
  /** Called when the stop button is pressed while loading. */
  onStop?: () => void;
  /** Controlled loading state. */
  loading?: boolean;
  /** For demos: with no onSend, stay "loading" this many ms after sending. */
  simulateMs?: number;
  placeholder?: string;
  className?: string;
}

/** Chat composer. It grows with the text, the send button wakes when there is something to send and morphs into a stop square while the reply is running. Enter sends, Shift+Enter adds a line. */
export function PromptInput({ onSend, onStop, loading, simulateMs = 0, placeholder = "Ask anything", className }: PromptInputProps) {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [focus, setFocus] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const reduce = useReducedMotion();
  const running = loading ?? busy;
  const can = text.trim().length > 0;

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    const el = area.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = Math.min(el.scrollHeight, 168) + "px";
  }, [text]);

  const send = async () => {
    if (running || !can) return;
    const t = text.trim();
    setText("");
    if (onSend) {
      const r = onSend(t);
      if (r && typeof (r as Promise<unknown>).then === "function") {
        setBusy(true);
        try { await r; } finally { setBusy(false); }
      }
    } else if (simulateMs) {
      setBusy(true);
      timer.current = setTimeout(() => setBusy(false), simulateMs);
    }
  };
  const stop = () => { clearTimeout(timer.current); setBusy(false); onStop?.(); };

  return (
    <form
      className={className}
      onSubmit={(e) => { e.preventDefault(); send(); }}
      style={{ width: "100%", maxWidth: 420, display: "flex", alignItems: "flex-end", gap: 8, padding: 8, borderRadius: corner(26), background: focus ? FILL2 : FILL1, boxShadow: EDGE, transition: "background .2s" }}
    >
      <span aria-hidden style={{ display: "grid", placeItems: "center", width: 40, height: 40, borderRadius: 999, flexShrink: 0, opacity: 0.55 }}><Icon name="paperclip" size={20} /></span>
      <textarea
        ref={area}
        rows={1}
        value={text}
        aria-label="Message"
        placeholder={placeholder}
        onChange={(e) => setText(e.target.value)}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); } }}
        style={{ flex: 1, minWidth: 0, resize: "none", border: 0, outline: "none", background: "transparent", color: "inherit", font: "inherit", fontSize: 15, lineHeight: "22px", padding: "9px 0", maxHeight: 168 }}
      />
      <motion.button
        type={running ? "button" : "submit"}
        onClick={running ? stop : undefined}
        aria-label={running ? "Stop" : "Send"}
        disabled={!running && !can}
        initial={false}
        animate={{ scale: running || can ? 1 : 0.88, opacity: running || can ? 1 : 0.4 }}
        whileTap={{ scale: 0.9 }}
        transition={SPRING.pop}
        style={{ position: "relative", width: 40, height: 40, flexShrink: 0, display: "grid", placeItems: "center", border: 0, borderRadius: corner(999), background: INVERSE, boxShadow: LIFT, color: ON_INVERSE, cursor: running || can ? "pointer" : "default", overflow: "hidden" }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={running ? "stop" : "send"} initial={reduce ? false : { scale: 0.4, opacity: 0, rotate: -40 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} exit={reduce ? undefined : { scale: 0.4, opacity: 0, rotate: 40 }} transition={{ default: SPRING.pop, opacity: FADE_BLUR.opacity }} style={{ display: "grid" }}>
            {running ? <Icon name="stopSolid" size={16} /> : <Icon name="arrowUp" size={18} strokeWidth={2.4} />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </form>
  );
}
