import type { ReactNode } from "react";
import { Fragment, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useTransform } from "motion/react";
import { corner, FILL3, NEGATIVE, SPRING, SURFACE } from "./tokens";
import { useStretch } from "./stretch";

export interface SpringMenuItem {
  label: string;
  /** Icon shown before the label. */
  icon?: ReactNode;
  /** Quiet text on the right, such as a shortcut. */
  hint?: string;
  /** Red, for actions that destroy something. */
  danger?: boolean;
  disabled?: boolean;
  /** Draw a gap above this item to start a new group. */
  separatorBefore?: boolean;
  onSelect?: () => void;
}

export interface SpringMenuProps {
  trigger: ReactNode;
  items: SpringMenuItem[];
  /** Which edge of the trigger the menu lines up with. */
  align?: "start" | "end";
  className?: string;
  triggerClassName?: string;
  menuClassName?: string;
}

const EASE = [0.16, 1, 0.3, 1] as const;

/** Menu that unrolls from its trigger on a spring. Items cascade in, one highlight stretches between them, groups and shortcuts are built in, and arrows, Home, End and typing a letter all move through it. */
export function SpringMenu({ trigger, items, align = "start", className, triggerClassName, menuClassName }: SpringMenuProps) {
  const [open, setOpen] = useState(false);
  const [hot, setHot] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLUListElement>(null);
  const rows = useRef<(HTMLButtonElement | null)[]>([]);
  const typed = useRef({ s: "", t: undefined as ReturnType<typeof setTimeout> | undefined });
  const reduce = useReducedMotion();
  const id = useId();
  const hl = useStretch();
  const hlH = useTransform([hl.a, hl.b], ([a, b]: number[]) => b - a);
  const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0);
  const first = enabled[0] ?? 0;

  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => !root.current?.contains(e.target as Node) && close(false);
    document.addEventListener("pointerdown", down);
    return () => document.removeEventListener("pointerdown", down);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const place = (focus: boolean) => {
    const r = rows.current[hot];
    if (!open || !r) return;
    // walk up to the menu: a filtered or transformed wrapper (the cascade) becomes the offsetParent, so offsetTop alone is not enough
    let top = 0;
    for (let e: HTMLElement | null = r; e && e !== menu.current; e = e.offsetParent as HTMLElement | null) top += e.offsetTop;
    hl.to(top, top + r.offsetHeight);
    if (focus) r.focus({ preventScroll: true });
  };
  useEffect(() => place(true), [open, hot]); // eslint-disable-line react-hooks/exhaustive-deps

  /** Close and hand focus back to the trigger, so keyboard users keep their place. */
  const close = (refocus = true) => {
    setOpen(false);
    setPicked(null);
    if (refocus) btn.current?.focus({ preventScroll: true });
  };
  const show = (at = first) => {
    hl.reset();
    setHot(at);
    setOpen(true);
  };
  const step = (from: number, d: 1 | -1) => {
    const k = enabled.indexOf(from);
    return enabled[(k + d + enabled.length) % enabled.length];
  };

  const key = (e: React.KeyboardEvent) => {
    if (!open) return;
    if (e.key === "Escape") return close();
    if (e.key === "Tab") return close(false); // focus moves on naturally
    if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      setHot(e.key === "Home" ? enabled[0] : enabled[enabled.length - 1]);
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setHot((h) => step(h, e.key === "ArrowDown" ? 1 : -1));
    } else if (e.key.length === 1 && /\S/.test(e.key) && !e.metaKey && !e.ctrlKey) {
      // typeahead: keep typing to narrow, pause to start over
      const t = typed.current;
      clearTimeout(t.t);
      t.s += e.key.toLowerCase();
      t.t = setTimeout(() => (t.s = ""), 600);
      const hit = [...enabled.slice(enabled.indexOf(hot) + 1), ...enabled].find((i) => items[i].label.toLowerCase().startsWith(t.s));
      if (hit !== undefined) setHot(hit);
    }
  };

  const choose = (i: number) => {
    if (items[i].disabled) return;
    setPicked(i);
    items[i].onSelect?.();
    setTimeout(() => close(), reduce ? 0 : 160);
  };

  const origin = align === "end" ? "top right" : "top left";
  return (
    <div ref={root} className={className} style={{ position: "relative", display: "inline-block" }} onKeyDown={key}>
      <motion.button
        ref={btn}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={id}
        className={triggerClassName}
        whileTap={{ scale: 0.95 }}
        transition={SPRING.pop}
        onClick={() => (open ? close(false) : show())}
        onKeyDown={(e) => { if (!open && e.key === "ArrowUp") { e.preventDefault(); show(enabled[enabled.length - 1]); } else if (!open && e.key === "ArrowDown") { e.preventDefault(); show(); } }}
      >
        {trigger}
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.ul
            ref={menu}
            id={id}
            role="menu"
            className={menuClassName}
            initial={reduce ? false : { opacity: 0, scale: 0.86, y: -10, clipPath: "inset(0 0 72% 0 round 24px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, clipPath: "inset(0 0 0% 0 round 24px)" }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.94, y: -6, clipPath: "inset(0 0 40% 0 round 24px)", transition: { duration: 0.16, ease: EASE } }}
            transition={{ default: { type: "spring", stiffness: 380, damping: 26 }, clipPath: { duration: 0.45, ease: EASE }, opacity: { duration: 0.15 } }}
            // layout is only final once the open animation settles; re-measure so the highlight never sits off its row
            onAnimationComplete={() => { hl.reset(); place(false); }}
            style={{
              position: "absolute", top: "calc(100% + 10px)", [align === "end" ? "right" : "left"]: 0, margin: 0, padding: 8, listStyle: "none",
              minWidth: 232, zIndex: 10, transformOrigin: origin, borderRadius: corner(24),
              ...(menuClassName ? {} : { background: SURFACE }),
            }}
          >
            <motion.span
              aria-hidden
              style={{ position: "absolute", left: 8, right: 8, top: 0, borderRadius: corner(14), pointerEvents: "none", background: FILL3, y: hl.a, height: hlH }}
            />
            {items.map((item, i) => (
              <Fragment key={item.label}>
                {item.separatorBefore && i > 0 && <li role="separator" aria-hidden style={{ height: 1, margin: "6px 10px", background: FILL3 }} />}
                <motion.li
                  role="none"
                  initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: 0.05 + i * 0.035, ...SPRING.fade, filter: { duration: 0.2 } }}
                >
                  <motion.button
                    ref={(el) => { rows.current[i] = el; }}
                    type="button"
                    role="menuitem"
                    aria-disabled={item.disabled || undefined}
                    tabIndex={i === hot ? 0 : -1}
                    onClick={() => choose(i)}
                    onPointerEnter={() => !item.disabled && setHot(i)}
                    animate={{ scale: picked === i ? 0.96 : 1 }}
                    transition={SPRING.pop}
                    style={{ position: "relative", display: "flex", alignItems: "center", gap: 12, width: "100%", textAlign: "left", padding: "10px 12px", border: 0, borderRadius: corner(14), background: "transparent", color: item.danger ? NEGATIVE : "inherit", font: "inherit", fontSize: 15, cursor: item.disabled ? "default" : "pointer", opacity: item.disabled ? 0.4 : 1 }}
                  >
                    {item.icon && <span aria-hidden style={{ display: "grid", placeItems: "center", width: 20, height: 20, flexShrink: 0, opacity: item.danger ? 1 : 0.7 }}>{item.icon}</span>}
                    <span style={{ flex: 1, minWidth: 0 }}>{item.label}</span>
                    {item.hint && <span style={{ fontSize: 12.5, opacity: 0.5, fontVariantNumeric: "tabular-nums" }}>{item.hint}</span>}
                  </motion.button>
                </motion.li>
              </Fragment>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
