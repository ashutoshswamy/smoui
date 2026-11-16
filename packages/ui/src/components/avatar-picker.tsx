import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, SPRING } from "./tokens";
import { Avatar } from "./avatar";
import { Paths } from "./icon";
import { PALETTES } from "./mesh";

export interface AvatarOption {
  id: string;
  /** Accessible name, and the seed when no palette is given. */
  name: string;
  src?: string;
  palette?: number;
}

export interface AvatarPickerProps {
  /** Choices. Defaults to one avatar per mesh palette. */
  options?: AvatarOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** Accessible name for the group. */
  label: string;
  /** Size of each choice in px. */
  size?: number;
  /** Colour of the gap cut between a choice and its ring. Match the surface behind the picker. */
  ringColor?: string;
  className?: string;
}

const DEFAULTS: AvatarOption[] = Array.from({ length: PALETTES }, (_, i) => ({ id: String(i), name: `Avatar ${i + 1}`, palette: i }));
const COLS = 4;

/** Pick an avatar from a grid. The accent ring is one element that glides to the choice, the big preview swaps with a spring, arrow keys move across the grid and shuffle picks one at random. */
export function AvatarPicker({ options = DEFAULTS, value, defaultValue, onChange, label, size = 56, ringColor = "var(--smoui-ring, Canvas)", className }: AvatarPickerProps) {
  const reduce = useReducedMotion();
  const uid = useId();
  const [inner, setInner] = useState(defaultValue ?? options[0]?.id);
  const cur = value ?? inner;
  const at = Math.max(0, options.findIndex((o) => o.id === cur));
  const sel = options[at];
  const turns = useRef(0);
  const [spin, setSpin] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const pick = (i: number, focus = false) => {
    const o = options[(i + options.length) % options.length];
    setInner(o.id);
    onChange?.(o.id);
    if (focus) refs.current[options.indexOf(o)]?.focus();
  };
  const key = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : e.key === "ArrowDown" ? COLS : e.key === "ArrowUp" ? -COLS : 0;
    if (!d) return;
    e.preventDefault();
    const n = i + d;
    if (n >= 0 && n < options.length) pick(n, true);
  };
  const shuffle = () => {
    let n = at;
    while (options.length > 1 && n === at) n = Math.floor(Math.random() * options.length);
    turns.current += 1;
    setSpin(turns.current);
    pick(n);
  };

  const big = size * 2;
  return (
    <div className={className} style={{ display: "grid", justifyItems: "center", gap: 22, width: "fit-content", maxWidth: "100%", padding: 12 }}>
      <div style={{ display: "grid", justifyItems: "center", gap: 12 }}>
        <div style={{ position: "relative", width: big, height: big }}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={sel.id}
              aria-hidden
              initial={reduce ? false : { scale: 0.55, opacity: 0, rotate: -14, filter: "blur(6px)" }}
              animate={{ scale: 1, opacity: 1, rotate: 0, filter: "blur(0px)" }}
              exit={reduce ? undefined : { scale: 1.25, opacity: 0, filter: "blur(6px)" }}
              transition={{ default: SPRING.pop, opacity: { duration: 0.2 }, filter: { duration: 0.2 } }}
              style={{ position: "absolute", inset: 0 }}
            >
              <Avatar name={sel.name} src={sel.src} palette={sel.palette} size={big} />
            </motion.div>
          </AnimatePresence>
        </div>
        <span aria-live="polite" style={{ fontSize: 15, fontWeight: 600 }}>{sel.name}</span>
      </div>

      <div role="radiogroup" aria-label={label} style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(COLS, options.length)}, ${size}px)`, gap: 20 }}>
        {options.map((o, i) => {
          const on = i === at;
          return (
            <button
              key={o.id}
              ref={(el) => { refs.current[i] = el; }}
              type="button"
              role="radio"
              aria-checked={on}
              aria-label={o.name}
              tabIndex={on ? 0 : -1}
              onClick={() => pick(i)}
              onKeyDown={(e) => key(e, i)}
              style={{ position: "relative", display: "block", width: size, height: size, padding: 0, border: 0, borderRadius: 999, background: "none", cursor: "pointer", outlineOffset: 6 }}
            >
              {on && (
                <motion.span
                  layoutId={`ring-${uid}`}
                  aria-hidden
                  transition={reduce ? { duration: 0 } : SPRING.settle}
                  style={{ position: "absolute", inset: -5, borderRadius: 999, background: ACCENT }}
                />
              )}
              <motion.span
                whileTap={{ scale: 0.9 }}
                animate={{ scale: on ? 0.9 : 1 }}
                transition={SPRING.pop}
                style={{ position: "relative", display: "block", width: size, height: size, borderRadius: 999, boxShadow: on ? `0 0 0 3px ${ringColor}` : "none", transition: "box-shadow .15s" }}
              >
                <Avatar name={o.name} src={o.src} palette={o.palette} size={size} />
              </motion.span>
              {on && (
                <motion.span
                  aria-hidden
                  initial={reduce ? false : { scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={SPRING.pop}
                  style={{ position: "absolute", right: -6, bottom: -6, display: "grid", placeItems: "center", width: 22, height: 22, borderRadius: 999, background: ACCENT, color: "var(--smoui-on-accent, Canvas)", boxShadow: `0 0 0 3px ${ringColor}` }}
                >
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><Paths name="check" /></svg>
                </motion.span>
              )}
            </button>
          );
        })}
      </div>

      <motion.button
        type="button"
        onClick={shuffle}
        whileTap={{ scale: 0.95 }}
        transition={SPRING.pop}
        style={{ display: "inline-flex", alignItems: "center", gap: 8, height: 38, padding: "0 16px", border: 0, borderRadius: 999, background: "color-mix(in srgb, currentColor 9%, transparent)", color: "inherit", font: "inherit", fontSize: 14, fontWeight: 600, cursor: "pointer" }}
      >
        <motion.svg aria-hidden viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" animate={{ rotate: spin * 360 }} transition={reduce ? { duration: 0 } : SPRING.soft}>
          <Paths name="refresh" />
        </motion.svg>
        Shuffle
      </motion.button>
    </div>
  );
}
