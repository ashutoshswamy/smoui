import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, FILL2, SPRING } from "./tokens";
import { Icon } from "./icon";
import type { IconName } from "./icons";

export interface MessageActionsProps {
  /** Text copied by the copy button. */
  text?: string;
  onFeedback?: (value: "up" | "down" | null) => void;
  onRegenerate?: () => void;
  className?: string;
}

/** The row under a reply: copy, thumbs up, thumbs down, regenerate. The copy icon turns into a check, thumbs fill and pop (picking one clears the other), regenerate spins. */
export function MessageActions({ text = "", onFeedback, onRegenerate, className }: MessageActionsProps) {
  const [copied, setCopied] = useState(false);
  const [vote, setVote] = useState<"up" | "down" | null>(null);
  const [spins, setSpins] = useState(0);
  const reduce = useReducedMotion();
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const btn = { width: 34, height: 34, display: "grid", placeItems: "center", border: 0, borderRadius: corner(10), background: "transparent", color: "inherit", cursor: "pointer", position: "relative" } as const;
  const swap = (k: string, children: React.ReactNode) => (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span key={k} initial={reduce ? false : { scale: 0.4, opacity: 0, rotate: -30 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} exit={reduce ? undefined : { scale: 0.4, opacity: 0 }} transition={SPRING.pop} style={{ display: "grid" }}>{children}</motion.span>
    </AnimatePresence>
  );
  const pick = (v: "up" | "down") => { const n = vote === v ? null : v; setVote(n); onFeedback?.(n); };
  const hover = { background: FILL2 };

  return (
    <div className={className} role="group" aria-label="Message actions" style={{ display: "inline-flex", gap: 2, opacity: 0.85 }}>
      <motion.button type="button" aria-label={copied ? "Copied" : "Copy"} whileHover={hover} whileTap={{ scale: 0.88 }} transition={SPRING.pop} style={btn}
        onClick={async () => { try { await navigator.clipboard.writeText(text); } catch {} setCopied(true); clearTimeout(timer.current); timer.current = setTimeout(() => setCopied(false), 1600); }}>
        {swap(copied ? "ok" : "copy", <Icon name={(copied ? "check" : "copy") as IconName} size={18} strokeWidth={copied ? 2.4 : 1.75} />)}
      </motion.button>
      {(["up", "down"] as const).map((v) => (
        <motion.button key={v} type="button" aria-label={v === "up" ? "Good response" : "Bad response"} aria-pressed={vote === v} whileHover={hover} whileTap={{ scale: 0.8 }} transition={SPRING.pop} style={{ ...btn, color: vote === v ? ACCENT : "inherit" }} onClick={() => pick(v)}>
          {swap(vote === v ? `${v}-on` : v, <Icon name={(vote === v ? (v === "up" ? "thumbUpSolid" : "thumbDownSolid") : v === "up" ? "thumbUp" : "thumbDown") as IconName} size={18} />)}
        </motion.button>
      ))}
      <motion.button type="button" aria-label="Regenerate" whileHover={hover} whileTap={{ scale: 0.88 }} transition={SPRING.pop} style={btn} onClick={() => { setSpins((s) => s + 1); onRegenerate?.(); }}>
        <motion.span animate={{ rotate: spins * 360 }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 160, damping: 16 }} style={{ display: "grid" }}><Icon name="refresh" size={18} /></motion.span>
      </motion.button>
    </div>
  );
}
