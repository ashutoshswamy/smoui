import { forwardRef, useEffect, useId, useImperativeHandle, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FADE_BLUR, FILL2, FILL3, MONO, SPRING } from "./tokens";
import { Paths } from "./icon";
import { ICONS } from "./icons";

export interface SearchInputProps {
  placeholder?: string;
  /** Accessible name. */
  label?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  defaultOpen?: boolean;
  /** Open width: px, or any CSS length such as "100%". */
  width?: number | string;
  /** Set false for a field that is always open, like a site header search. Default true. */
  collapsible?: boolean;
  /** A key hint shown at the right while the field is empty, e.g. "/". Hidden on touch screens. */
  shortcut?: string;
  className?: string;
}

export interface SearchInputHandle {
  /** Opens the field if it is folded, and focuses it. */
  focus: () => void;
}

/** A round search button that grows into a field on a spring. Escape or an empty blur folds it back, unless `collapsible` is off. */
export const SearchInput = forwardRef<SearchInputHandle, SearchInputProps>(function SearchInput(
  { placeholder = "Search", label = "Search", onChange, onSubmit, defaultOpen = false, width = 280, collapsible = true, shortcut, className },
  ref,
) {
  const [openState, setOpen] = useState(defaultOpen || !collapsible);
  const open = openState || !collapsible;
  const [fine, setFine] = useState(false);
  useEffect(() => setFine(window.matchMedia("(pointer: fine)").matches), []);
  const [v, setV] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const reduce = useReducedMotion();
  const set = (n: string) => { setV(n); onChange?.(n); };
  useImperativeHandle(ref, () => ({ focus: () => { setOpen(true); requestAnimationFrame(() => input.current?.focus()); } }), []);

  return (
    <motion.form
      role="search"
      className={className}
      initial={false}
      animate={{ width: open ? width : 44 }}
      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 26 }}
      onSubmit={(e) => { e.preventDefault(); onSubmit?.(v); }}
      onKeyDown={(e) => { if (e.key === "Escape") { set(""); if (collapsible) setOpen(false); } }}
      style={{ position: "relative", height: 44, maxWidth: "100%", borderRadius: corner(999), background: open ? FILL3 : FILL2, boxShadow: EDGE, overflow: "hidden", transition: "background .2s" }}
    >
      <motion.button
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls={id}
        tabIndex={open ? -1 : 0}
        aria-hidden={open || undefined}
        whileTap={{ scale: 0.88 }}
        transition={SPRING.pop}
        onClick={() => { setOpen(true); requestAnimationFrame(() => input.current?.focus()); }}
        style={{ position: "absolute", left: 0, top: 0, width: 44, height: 44, display: "grid", placeItems: "center", border: 0, background: "none", color: "inherit", cursor: open ? "default" : "pointer", borderRadius: corner(999) }}
      >
        <motion.svg
          aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"
          animate={{ scale: open ? 0.92 : 1, rotate: open ? -8 : 0 }} transition={SPRING.pop}
        >
          <Paths name="search" />
        </motion.svg>
      </motion.button>
      <input
        ref={input}
        id={id}
        type="text"
        enterKeyHint="search"
        autoComplete="off"
        spellCheck={false}
        value={v}
        tabIndex={open ? 0 : -1}
        aria-label={label}
        placeholder={placeholder}
        onChange={(e) => set(e.target.value)}
        onBlur={() => !v && collapsible && setOpen(false)}
        style={{
          position: "absolute", inset: 0, width: "100%", padding: "0 44px", border: 0, outline: "none", background: "transparent",
          color: "inherit", font: "inherit", fontSize: 15, opacity: open ? 1 : 0, transition: "opacity .2s", pointerEvents: open ? "auto" : "none",
        }}
      />
      <AnimatePresence>
        {open && v && (
          <motion.button
            type="button"
            aria-label="Clear"
            initial={reduce ? false : { scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.7 }}
            exit={reduce ? undefined : { scale: 0.4, opacity: 0 }}
            transition={{ default: SPRING.pop, opacity: { duration: 0.15 } }}
            onClick={() => { set(""); input.current?.focus(); }}
            style={{ position: "absolute", right: 6, top: 6, width: 32, height: 32, display: "grid", placeItems: "center", border: 0, borderRadius: corner(999), background: FILL2, boxShadow: EDGE, color: "inherit", cursor: "pointer" }}
          >
            <svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><Paths name="xMark" /></svg>
          </motion.button>
        )}
      </AnimatePresence>
      {open && !v && shortcut && fine && (
        <kbd aria-hidden style={{ position: "absolute", right: 14, top: 12, height: 20, minWidth: 20, padding: "0 6px", display: "grid", placeItems: "center", borderRadius: corner(6), background: FILL2, font: "inherit", fontFamily: MONO, fontSize: 12, opacity: 0.7, pointerEvents: "none" }}>{shortcut}</kbd>
      )}
    </motion.form>
  );
});
