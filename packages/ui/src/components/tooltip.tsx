import { cloneElement, isValidElement, useEffect, useId, useRef, useState, type ReactElement, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Portal, useAnchored } from "./overlay";
import { corner, INVERSE, ON_INVERSE, SPRING } from "./tokens";

export interface TooltipProps {
  content: ReactNode;
  /** Keycap shown after the text. */
  shortcut?: string;
  side?: "top" | "bottom";
  /** Wait before the first tooltip opens, in ms. Moving to a neighbour inside 300ms skips it. */
  delay?: number;
  children: ReactNode;
  className?: string;
}

let lastClose = 0; // shared, so a row of tooltips opens the second one instantly

/** Hover or keyboard focus shows a short label. It waits a beat the first time, opens instantly on a neighbour, flips at the screen edge, and Escape dismisses it. Touch never triggers it. */
export function Tooltip({ content, shortcut, side = "top", delay = 450, children, className }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const anchor = useRef<HTMLSpanElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();
  const reduce = useReducedMotion();
  const pos = useAnchored(open, anchor, panel, side, "center", 10);

  const show = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), Date.now() - lastClose < 300 ? 0 : delay);
  };
  const hide = () => {
    clearTimeout(timer.current);
    if (open) lastClose = Date.now();
    setOpen(false);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") hide(); };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }); // eslint-disable-line react-hooks/exhaustive-deps

  const flip = pos?.side ?? side;
  const child = open && isValidElement(children) ? cloneElement(children as ReactElement<{ "aria-describedby"?: string }>, { "aria-describedby": id }) : children;
  return (
    <span
      ref={anchor}
      className={className}
      style={{ display: "inline-flex" }}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") show(); }}
      onPointerLeave={hide}
      onPointerDown={hide}
      onFocus={(e) => { if ((e.target as HTMLElement).matches(":focus-visible")) show(); }}
      onBlur={hide}
    >
      {child}
      {open && (
        <Portal anchor={anchor}>
          <motion.div
            ref={panel}
            id={id}
            role="tooltip"
            initial={reduce ? false : { opacity: 0, scale: 0.92, y: flip === "top" ? 4 : -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={reduce ? { duration: 0 } : SPRING.pop}
            style={{
              position: "absolute", left: pos?.x ?? 0, top: pos?.y ?? 0, visibility: pos ? "visible" : "hidden", pointerEvents: "none",
              display: "flex", alignItems: "center", gap: 8, maxWidth: 260, minHeight: 32, padding: "6px 11px", borderRadius: corner(11),
              background: INVERSE, color: ON_INVERSE, fontSize: 13, fontWeight: 500, lineHeight: 1.35, transformOrigin: `${pos?.ox ?? 0}px ${flip === "top" ? "100%" : "0%"}`,
            }}
          >
            <span aria-hidden style={{ position: "absolute", left: (pos?.ox ?? 0) - 5, [flip === "top" ? "bottom" : "top"]: -4, width: 10, height: 10, borderRadius: 3, background: INVERSE, transform: "rotate(45deg)" }} />
            <span style={{ position: "relative" }}>{content}</span>
            {shortcut && (
              <kbd style={{ position: "relative", font: "inherit", fontSize: 11, fontWeight: 600, minWidth: 20, height: 20, padding: "0 5px", borderRadius: corner(6), display: "grid", placeItems: "center", background: "color-mix(in srgb, var(--smoui-on-inverse, Canvas) 16%, transparent)" }}>{shortcut}</kbd>
            )}
          </motion.div>
        </Portal>
      )}
    </span>
  );
}
