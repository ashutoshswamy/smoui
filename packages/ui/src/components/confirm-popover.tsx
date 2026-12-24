import type { ReactNode } from "react";
import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FADE_BLUR, FILL2, FILL3, INVERSE, LIFT, NEGATIVE, ON_INVERSE, SPRING, SURFACE } from "./tokens";
import { Portal, useAnchored, useDismiss } from "./overlay";

export interface ConfirmPopoverProps {
  /** Content of the button that opens the popover. */
  children: ReactNode;
  title: string;
  description?: string;
  /** Runs on confirm. Return a promise and the button shows it is working; a rejection keeps the popover open with an error. */
  onConfirm: () => void | Promise<unknown>;
  confirmLabel?: string;
  tone?: "default" | "danger";
  className?: string;
}

/** A small "are you sure" that opens beside the button instead of taking over the page. Press outside or Escape to back out; a failed action stays open and says so. */
export function ConfirmPopover({ children, title, description, onConfirm, confirmLabel = "Confirm", tone = "default", className }: ConfirmPopoverProps) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const id = useId();
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const pos = useAnchored(open, btn, panel, "bottom", "center");
  const close = () => { if (busy) return; setOpen(false); setFailed(false); btn.current?.focus({ preventScroll: true }); };
  useDismiss(open, close, btn, panel);
  const danger = tone === "danger";

  const run = async () => {
    setBusy(true); setFailed(false);
    try { await onConfirm(); setBusy(false); setOpen(false); } catch { setBusy(false); setFailed(true); }
  };

  return (
    <>
      <motion.button ref={btn} type="button" className={className} aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? id : undefined} whileTap={{ scale: 0.96 }} transition={SPRING.pop} onClick={() => setOpen((o) => !o)} style={{ border: 0, font: "inherit", color: "inherit", cursor: "pointer", background: open ? FILL3 : FILL2, boxShadow: EDGE, borderRadius: corner(999), padding: "10px 18px" }}>
        {children}
      </motion.button>
      <Portal anchor={btn} z={1100}>
        {open && (
          <motion.div
            id={id}
            ref={panel}
            role="alertdialog"
            aria-label={title}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: pos?.side === "top" ? 6 : -6 }}
            animate={{ opacity: pos ? 1 : 0, scale: 1, y: 0 }}
            transition={SPRING.pop}
            onKeyDown={(e) => { if (e.key === "Escape") close(); }}
            style={{ position: "absolute", left: pos?.x ?? 0, top: pos?.y ?? 0, transformOrigin: `${pos?.ox ?? 0}px ${pos?.side === "top" ? "100%" : "0"}`, width: 272, maxWidth: "calc(100vw - 16px)", padding: 16, borderRadius: corner(20), background: SURFACE, boxShadow: EDGE, pointerEvents: "auto", fontSize: 14 }}
          >
            <p style={{ margin: 0, fontWeight: 600, fontSize: 15 }}>{title}</p>
            {description && <p style={{ margin: "4px 0 0", opacity: 0.65, lineHeight: 1.45 }}>{description}</p>}
            <AnimatePresence initial={false}>
              {failed && <motion.p role="alert" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={FADE_BLUR} style={{ margin: "8px 0 0", color: NEGATIVE, overflow: "hidden" }}>That did not go through. Try again.</motion.p>}
            </AnimatePresence>
            <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
              <button type="button" data-autofocus onClick={close} style={{ flex: 1, border: 0, borderRadius: corner(999), padding: "9px 0", font: "inherit", fontWeight: 600, cursor: "pointer", background: FILL2, boxShadow: EDGE, color: "inherit" }}>Cancel</button>
              <button type="button" onClick={run} aria-busy={busy} style={{ flex: 1, border: 0, borderRadius: corner(999), padding: "9px 0", font: "inherit", fontWeight: 600, cursor: busy ? "default" : "pointer", background: danger ? "var(--smoui-danger-strong, #c9363b)" : INVERSE, boxShadow: LIFT, color: danger ? "#fff" : ON_INVERSE, opacity: busy ? 0.7 : 1 }}>
                {busy ? "Working" : failed ? "Retry" : confirmLabel}
              </button>
            </div>
          </motion.div>
        )}
      </Portal>
    </>
  );
}
