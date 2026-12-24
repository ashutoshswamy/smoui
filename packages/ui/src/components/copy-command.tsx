import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL2, FILL3, MONO, POSITIVE, SPRING, SURFACE } from "./tokens";
import { Paths } from "./icon";
import { ICONS } from "./icons";

export interface CopyCommandProps {
  command: string;
  /** Shown dimmed before the command. */
  prompt?: string;
  onCopy?: () => void;
  className?: string;
}

/** A command line with a Copy button. The icon turns into a check, the word rolls up to Copied and the button grows to fit. */
export function CopyCommand({ command, prompt = "$", onCopy, className }: CopyCommandProps) {
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();
  const a = useRef<HTMLSpanElement>(null);
  const b = useRef<HTMLSpanElement>(null);
  const [w, setW] = useState<[number, number]>([40, 56]);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useLayoutEffect(() => {
    const m = () => a.current && b.current && setW([a.current.offsetWidth, b.current.offsetWidth]);
    m();
    document.fonts?.ready.then(m);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try { await navigator.clipboard.writeText(command); } catch {}
    setDone(true);
    onCopy?.();
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setDone(false), 1800);
  };
  const t = reduce ? { duration: 0 } : SPRING.pop;
  const word = { display: "block", height: 18, lineHeight: "18px", fontWeight: 500, whiteSpace: "nowrap" } as const;

  return (
    <div className={className} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 8px 8px 16px", borderRadius: corner(18), background: SURFACE, boxShadow: EDGE, width: "100%", maxWidth: 340 }}>
      <code style={{ flex: 1, minWidth: 0, textAlign: "left", fontFamily: MONO, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
        <span style={{ opacity: 0.5 }}>{prompt}</span> {command}
      </code>
      <motion.button
        type="button"
        onClick={copy}
        aria-label={done ? "Copied" : `Copy command: ${command}`}
        whileTap={{ scale: 0.94 }}
        transition={SPRING.pop}
        style={{ display: "flex", alignItems: "center", gap: 6, height: 36, padding: "0 12px 0 10px", border: 0, borderRadius: corner(12), background: done ? FILL3 : FILL2, boxShadow: EDGE, color: "inherit", cursor: "pointer", font: "inherit", fontSize: 13, flex: "none", overflow: "hidden", transition: "background .2s" }}
      >
        <span style={{ position: "relative", width: 18, height: 18, flex: "none" }}>
          <motion.svg aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", inset: 0 }}
            initial={false} animate={{ opacity: done ? 0 : 1, scale: done ? 0.5 : 1, rotate: done ? -40 : 0 }} transition={t}>
            <Paths name="copy" />
          </motion.svg>
          <motion.svg aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="none" stroke={POSITIVE} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", inset: 0 }}
            initial={false} animate={{ opacity: done ? 1 : 0, scale: done ? 1 : 0.4 }} transition={t}>
            <Paths name="check" />
          </motion.svg>
        </span>
        <motion.span initial={false} animate={{ width: done ? w[1] : w[0] }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 24 }} style={{ position: "relative", display: "block", height: 18, overflow: "hidden" }}>
          <motion.span initial={false} animate={{ y: done ? -18 : 0 }} transition={reduce ? { duration: 0 } : SPRING.settle} style={{ display: "flex", flexDirection: "column" }}>
            <span style={word}>Copy</span>
            <span style={{ ...word, color: POSITIVE }}>Copied</span>
          </motion.span>
        </motion.span>
        {/* hidden measurers so the width springs to the real text width */}
        <span aria-hidden style={{ position: "absolute", visibility: "hidden", pointerEvents: "none" }}>
          <span ref={a} style={{ ...word, display: "inline-block", fontSize: 13 }}>Copy</span>
          <span ref={b} style={{ ...word, display: "inline-block", fontSize: 13 }}>Copied</span>
        </span>
      </motion.button>
    </div>
  );
}
