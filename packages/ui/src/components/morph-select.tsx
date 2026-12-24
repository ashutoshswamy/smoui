import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useTransform } from "motion/react";
import { useStretch } from "./stretch";
import { corner, EDGE, FILL2, FILL3, SPRING, SURFACE } from "./tokens";
import { Paths } from "./icon";
import { ICONS } from "./icons";

export interface MorphSelectOption {
  value: string;
  label: string;
}

export interface MorphSelectProps {
  options: MorphSelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Accessible name. */
  label: string;
  className?: string;
}

/** Select whose menu springs out of the trigger. One highlight stretches between options. */
export function MorphSelect({ options, value, defaultValue, onChange, label, className }: MorphSelectProps) {
  const [inner, setInner] = useState(defaultValue ?? options[0]?.value);
  const cur = value ?? inner;
  const selected = Math.max(0, options.findIndex((o) => o.value === cur));
  const [open, setOpen] = useState(false);
  const [hot, setHot] = useState(selected);
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const id = useId();
  const hl = useStretch();
  const hlH = useTransform([hl.a, hl.b], ([a, b]: number[]) => b - a);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  useEffect(() => {
    const r = rows.current[hot];
    if (open && r) hl.to(r.offsetTop, r.offsetTop + r.offsetHeight);
  }, [open, hot]); // eslint-disable-line react-hooks/exhaustive-deps

  const openMenu = () => {
    hl.reset();
    setHot(selected);
    setOpen(true);
  };
  const pick = (i: number) => {
    const v = options[i].value;
    setInner(v);
    onChange?.(v);
    setOpen(false);
  };
  const key = (e: React.KeyboardEvent) => {
    const n = options.length;
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return openMenu();
      return setHot((hot + (e.key === "ArrowDown" ? 1 : n - 1)) % n);
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open ? pick(hot) : openMenu();
    }
  };

  return (
    <div ref={root} className={className} style={{ position: "relative", display: "inline-block", minWidth: 220 }}>
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        aria-controls={id}
        aria-haspopup="listbox"
        aria-activedescendant={open ? `${id}-${hot}` : undefined}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={key}
        style={{
          width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12,
          height: 44, padding: "0 14px", borderRadius: corner(12), cursor: "pointer", color: "inherit", font: "inherit",
          fontSize: 14, border: 0, background: FILL2, boxShadow: EDGE,
        }}
      >
        {options[selected]?.label}
        <motion.svg
          aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
          animate={{ rotate: open ? 180 : 0 }}
          transition={SPRING.pop}
        >
          <Paths name="chevronDown" />
        </motion.svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            id={id}
            role="listbox"
            aria-label={label}
            initial={reduce ? false : { opacity: 0, scale: 0.92, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -4, transition: { duration: 0.12 } }}
            transition={{ default: { type: "spring", stiffness: 400, damping: 24 }, opacity: { duration: 0.15 } }}
            style={{
              position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0, zIndex: 20, margin: 0,
              padding: 6, listStyle: "none", borderRadius: corner(16), transformOrigin: "50% 0",
              background: SURFACE, boxShadow: EDGE,
            }}
          >
            <motion.span
              aria-hidden
              style={{
                position: "absolute", left: 6, right: 6, top: 0, borderRadius: corner(10), pointerEvents: "none",
                background: FILL3, y: hl.a, height: hlH,
              }}
            />
            {options.map((o, i) => (
              <li
                key={o.value}
                id={`${id}-${i}`}
                ref={(el) => { rows.current[i] = el; }}
                role="option"
                aria-selected={i === selected}
                onPointerEnter={() => setHot(i)}
                onClick={() => pick(i)}
                style={{
                  position: "relative", height: 38, padding: "0 10px", display: "flex", alignItems: "center",
                  justifyContent: "space-between", borderRadius: corner(10), cursor: "pointer", fontSize: 14,
                }}
              >
                {o.label}
                {i === selected && (
                  <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <Paths name="check" />
                  </svg>
                )}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
