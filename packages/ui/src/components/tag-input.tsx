import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EDGE, FILL1, FILL2, FILL3, SPRING } from "./tokens";
import { Paths } from "./icon";
import { ICONS } from "./icons";
import { useCorner } from "./style-provider";

export interface TagInputProps {
  value?: string[];
  defaultValue?: string[];
  onChange?: (tags: string[]) => void;
  /** Accessible name. */
  label: string;
  placeholder?: string;
  className?: string;
}

/** Type and press Enter or comma to add a tag. Tags pop in and out on springs and the rest reflow. Backspace removes the last. */
export function TagInput({ value, defaultValue = [], onChange, label, placeholder = "Add a tag", className }: TagInputProps) {
  const cornerOf = useCorner();
  const [inner, setInner] = useState(defaultValue);
  const tags = value ?? inner;
  const [text, setText] = useState("");
  const [focused, setFocused] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const reduce = useReducedMotion();

  const commit = (next: string[]) => { setInner(next); onChange?.(next); };
  const add = () => {
    const t = text.trim().replace(/,$/, "");
    setText("");
    if (t && !tags.includes(t)) commit([...tags, t]);
  };

  return (
    <motion.div
      layout={!reduce}
      transition={SPRING.calm}
      className={className}
      onPointerDown={(e) => { if (e.target === e.currentTarget) { e.preventDefault(); input.current?.focus(); } }}
      style={{ position: "relative", display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6, minWidth: 240, minHeight: 56, padding: 10, borderRadius: cornerOf(14), background: focused ? FILL2 : FILL1, boxShadow: EDGE, transition: "background .18s", cursor: "text" }}
    >
      <AnimatePresence initial={false} mode="popLayout">
        {tags.map((t) => (
          <motion.span
            key={t}
            layout={!reduce}
            initial={reduce ? false : { scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={reduce ? undefined : { scale: 0.5, opacity: 0 }}
            transition={{ default: SPRING.pop, layout: SPRING.calm, opacity: { duration: 0.15 } }}
            style={{ display: "inline-flex", alignItems: "center", gap: 4, height: 32, padding: "0 6px 0 12px", borderRadius: cornerOf(10), background: FILL3, fontSize: 14 }}
          >
            {t}
            <button
              type="button"
              aria-label={`Remove ${t}`}
              onClick={() => commit(tags.filter((x) => x !== t))}
              style={{ display: "grid", placeItems: "center", width: 20, height: 20, border: 0, borderRadius: 999, background: "none", color: "inherit", opacity: 0.6, cursor: "pointer" }}
            >
              <svg aria-hidden width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><Paths name="xMark" /></svg>
            </button>
          </motion.span>
        ))}
      </AnimatePresence>
      <label htmlFor={id} style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{label}</label>
      <input
        ref={input}
        id={id}
        value={text}
        placeholder={tags.length ? "" : placeholder}
        onChange={(e) => (e.target.value.endsWith(",") ? (setText(e.target.value), add()) : setText(e.target.value))}
        onFocus={() => setFocused(true)}
        onBlur={() => { setFocused(false); add(); }}
        onKeyDown={(e) => {
          if (e.key === "Enter") { e.preventDefault(); add(); }
          if (e.key === "Backspace" && !text && tags.length) commit(tags.slice(0, -1));
        }}
        style={{ flex: "1 1 80px", minWidth: 80, height: 32, border: 0, outline: "none", background: "transparent", color: "inherit", font: "inherit", fontSize: 15 }}
      />
    </motion.div>
  );
}
