import type { ReactNode } from "react";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "motion/react";
import { corner, EDGE, FADE_BLUR, FILL2, INVERSE, ON_INVERSE, SPRING, SURFACE } from "./tokens";
import { Portal, useOverlay } from "./overlay";
import { Icon } from "./icon";
import { useCorner } from "./style-provider";

export interface DialogProps {
  /** Content of the button that opens the dialog. The dialog grows out of this button. */
  trigger?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Custom footer. Replaces the built-in confirm and cancel buttons. */
  footer?: ReactNode;
  /** Built-in confirm button. Return a promise and the button shows it is working; the dialog closes when it resolves and stays open with an error if it rejects. */
  onConfirm?: () => void | Promise<unknown>;
  confirmLabel?: ReactNode;
  cancelLabel?: ReactNode;
  /** "danger" colours the confirm button red. */
  tone?: "default" | "danger";
  /** An interruption that needs an answer: role alertdialog, no close button, a click outside nudges instead of closing, and Cancel takes focus. */
  alert?: boolean;
  size?: "sm" | "md" | "lg";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  triggerClassName?: string;
  className?: string;
}

const OPEN = { type: "spring", stiffness: 300, damping: 28 } as const;
const WIDTH = { sm: 380, md: 440, lg: 600 } as const;
/** Darker than the shared negative token so white text on it passes AA at 14px. */
const DANGER = "var(--smoui-danger-strong, #c9363b)";

/** A modal that grows out of its trigger on a shared-layout spring, dims the page, traps focus and closes on Escape. Header and footer stay put while long content scrolls. Set `alert` for decisions that must not be dismissed by accident. */
export function Dialog({
  trigger, title, description, children, footer, onConfirm, confirmLabel = "Confirm", cancelLabel = "Cancel", tone = "default", alert = false, size = "md",
  open: controlled, onOpenChange, triggerClassName, className,
}: DialogProps) {
  const cornerOf = useCorner();
  const id = useId();
  const [inner, setInner] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const open = controlled ?? inner;
  const set = (v: boolean) => { setInner(v); onOpenChange?.(v); if (!v) { setBusy(false); setFailed(false); } };
  const anchor = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const nudge = useAnimationControls();
  // The trigger's radius comes from a class, which the layout animation cannot see. Without it the button is squashed
  // into a plain rectangle while it shrinks back from the panel, so read it and hand it over as an inline style.
  const [radius, setRadius] = useState<string>();
  useLayoutEffect(() => {
    if (anchor.current) setRadius(getComputedStyle(anchor.current).borderRadius);
  }, [triggerClassName, trigger]);
  useOverlay(open, () => set(false), panel);
  const morph = trigger !== undefined && !reduce;

  const confirm = async () => {
    if (busy) return;
    setFailed(false);
    setBusy(true);
    try { await onConfirm?.(); set(false); } catch { setBusy(false); setFailed(true); }
  };
  const scrim = () => {
    if (!alert) return set(false);
    if (!reduce) nudge.start({ x: [0, -7, 6, -3, 0], transition: { duration: 0.32 } });
  };

  const btn = { height: 40, padding: "0 18px", border: 0, borderRadius: corner(999), font: "inherit", fontSize: 14, fontWeight: 600, cursor: "pointer", color: "inherit" } as const;
  const hasActions = footer === undefined && (onConfirm || alert);

  return (
    <>
      {trigger !== undefined && (
        <motion.button ref={anchor} type="button" aria-haspopup="dialog" aria-expanded={open} className={triggerClassName} layoutId={morph && !open ? `dlg-${id}` : undefined} transition={OPEN} onClick={() => set(true)} whileTap={{ scale: 0.96 }} style={{ opacity: open ? 0 : 1, borderRadius: radius }}>
          {trigger}
        </motion.button>
      )}
      <AnimatePresence>
        {open && (
          <Portal anchor={anchor}>
            <motion.div key="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={scrim} style={{ position: "absolute", inset: 0, background: "color-mix(in srgb, #000 42%, transparent)", pointerEvents: "auto", backdropFilter: "blur(3px)" }} />
            <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: 16, pointerEvents: "none" }}>
              <motion.div animate={nudge} style={{ width: `min(${WIDTH[size]}px, 100%)`, display: "flex" }}>
                <motion.div
                  ref={panel}
                  role={alert ? "alertdialog" : "dialog"}
                  aria-modal="true"
                  aria-labelledby={`${id}-t`}
                  aria-describedby={description ? `${id}-d` : undefined}
                  tabIndex={-1}
                  layoutId={morph ? `dlg-${id}` : undefined}
                  initial={morph ? false : { opacity: 0, scale: 0.92, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={morph ? { opacity: 0, transition: { duration: 0.12 } } : { opacity: 0, scale: 0.95, y: 8, transition: { duration: 0.12 } }}
                  transition={reduce ? { duration: 0 } : OPEN}
                  className={className}
                  onClick={(e) => { if ((e.target as HTMLElement).closest("[data-close]")) set(false); }}
                  style={{ display: "flex", flexDirection: "column", width: "100%", maxHeight: "min(86dvh, 720px)", borderRadius: cornerOf(28), background: SURFACE, pointerEvents: "auto", outline: "none", overflow: "hidden" }}
                >
                  <motion.div initial={reduce ? false : { opacity: 0, y: 8, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ ...FADE_BLUR, default: { ...SPRING.soft, delay: 0.1 }, opacity: { duration: 0.25, delay: 0.1 }, filter: { duration: 0.25, delay: 0.1 } }} style={{ display: "flex", flexDirection: "column", minHeight: 0 }}>
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, padding: "24px 24px 0" }}>
                      <div>
                        <h2 id={`${id}-t`} style={{ margin: 0, fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em", textWrap: "balance" }}>{title}</h2>
                        {description && <p id={`${id}-d`} style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.5, opacity: 0.7 }}>{description}</p>}
                      </div>
                      {!alert && (
                        <motion.button type="button" aria-label="Close" onClick={() => set(false)} whileTap={{ scale: 0.88 }} transition={SPRING.pop} style={{ display: "grid", placeItems: "center", width: 34, height: 34, flexShrink: 0, border: 0, borderRadius: corner(999), background: FILL2, boxShadow: EDGE, color: "inherit", cursor: "pointer" }}>
                          <Icon name="xMark" size={16} strokeWidth={2.2} />
                        </motion.button>
                      )}
                    </div>
                    {children && <div style={{ margin: "16px 0 0", padding: "0 24px", fontSize: 14, lineHeight: 1.6, overflowY: "auto", overscrollBehavior: "contain", minHeight: 0 }}>{children}</div>}
                    {failed && <p role="alert" style={{ margin: "14px 24px 0", fontSize: 13, color: DANGER }}>That did not go through. Try again.</p>}
                    {(footer || hasActions) && (
                      <div style={{ padding: "22px 24px 24px", display: "flex", justifyContent: "flex-end", gap: 8, flexShrink: 0 }}>
                        {footer ?? (
                          <>
                            <button type="button" data-close data-autofocus={alert || undefined} disabled={busy} style={{ ...btn, background: FILL2, opacity: busy ? 0.5 : 1 }}>{cancelLabel}</button>
                            <motion.button type="button" onClick={confirm} aria-busy={busy} whileTap={{ scale: 0.96 }} transition={SPRING.pop} style={{ ...btn, display: "inline-flex", alignItems: "center", gap: 8, background: tone === "danger" ? DANGER : INVERSE, color: tone === "danger" ? "#fff" : ON_INVERSE }}>
                              {busy && (
                                <motion.svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden animate={reduce ? undefined : { rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}>
                                  <circle cx="12" cy="12" r="9" opacity="0.25" />
                                  <path d="M21 12a9 9 0 0 0-9-9" />
                                </motion.svg>
                              )}
                              {confirmLabel}
                            </motion.button>
                          </>
                        )}
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </Portal>
        )}
      </AnimatePresence>
    </>
  );
}
