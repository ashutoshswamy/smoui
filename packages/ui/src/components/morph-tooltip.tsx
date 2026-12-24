import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useStretch } from "./stretch";
import { corner, EDGE, FADE_BLUR, FILL1, FILL3, INVERSE, ON_INVERSE, SPRING } from "./tokens";

export interface MorphTooltipItem {
  label: string;
  icon: ReactNode;
  /** Keycap shown inside the tooltip. */
  shortcut?: string;
  onClick?: () => void;
}

export interface MorphTooltipProps {
  items: MorphTooltipItem[];
  className?: string;
}

/**
 * Toolbar with one tooltip for every tool. It never hides between tools: it
 * stretches across to the next one and resizes to fit the new label.
 */
export function MorphTooltip({ items, className }: MorphTooltipProps) {
  const reduce = useReducedMotion();
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const labs = useRef<(HTMLSpanElement | null)[]>([]);
  const hide = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const shown = useRef(false);
  const [active, setActive] = useState(-1);

  const tip = useStretch(); // tooltip edges
  const hl = useStretch(); // hover highlight edges
  const show = useMotionValue(0);
  const tipW = useTransform([tip.a, tip.b], ([a, b]: number[]) => Math.max(b - a, 30));
  const tailX = useTransform([tip.a, tip.b], ([a, b]: number[]) => (a + b) / 2 - 6);
  const o = useTransform(show, (v) => Math.min(Math.max(v, 0), 1));
  const scale = useTransform(show, (v) => 0.72 + 0.28 * Math.min(v, 1.15));
  const rise = useTransform(show, (v) => (1 - Math.min(v, 1.15)) * 6);
  const hlW = useTransform([hl.a, hl.b], ([a, b]: number[]) => b - a);

  useEffect(() => () => clearTimeout(hide.current), []);

  const go = (i: number) => {
    clearTimeout(hide.current);
    const btn = btns.current[i];
    const lab = labs.current[i];
    if (!btn || !lab) return;
    if (!shown.current) {
      tip.reset();
      hl.reset();
    }
    const c = btn.offsetLeft + btn.offsetWidth / 2;
    const half = lab.offsetWidth / 2;
    tip.to(c - half, c + half);
    hl.to(btn.offsetLeft, btn.offsetLeft + btn.offsetWidth);
    shown.current = true;
    setActive(i);
    animate(show, 1, reduce ? { duration: 0 } : SPRING.pop);
  };
  const leave = () => {
    clearTimeout(hide.current);
    hide.current = setTimeout(() => {
      shown.current = false;
      animate(show, 0, reduce ? { duration: 0 } : SPRING.fade);
    }, 140);
  };

  return (
    <div className={className} style={{ position: "relative", display: "inline-block" }}>
      <motion.span
        aria-hidden
        style={{
          position: "absolute", left: 0, bottom: "calc(100% + 9px)", width: 12, height: 12, borderRadius: 3,
          background: INVERSE, opacity: o, x: tailX, rotate: 45, pointerEvents: "none",
        }}
      />
      <motion.div
        role="tooltip"
        style={{
          position: "absolute", left: 0, bottom: "calc(100% + 12px)", height: 34, borderRadius: corner(11),
          overflow: "hidden", background: INVERSE, color: ON_INVERSE, pointerEvents: "none",
          opacity: o, x: tip.a, width: tipW, scale, y: rise, transformOrigin: "50% 140%",
        }}
      >
        {items.map((it, i) => (
          <motion.span
            key={it.label}
            initial={false}
            animate={{
              opacity: active === i ? 1 : 0,
              x: reduce || active === i ? 0 : Math.sign(i - active) * 14,
              filter: active === i ? "blur(0px)" : "blur(3px)",
            }}
            transition={FADE_BLUR}
            style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <span
              ref={(el) => { labs.current[i] = el; }}
              style={{
                display: "flex", alignItems: "center", gap: 8, padding: "0 7px 0 12px", whiteSpace: "nowrap",
                fontSize: 13, fontWeight: 500, letterSpacing: "-0.005em",
              }}
            >
              {it.label}
              {it.shortcut && (
                <kbd
                  style={{
                    font: "inherit", fontSize: 11, fontWeight: 600, minWidth: 20, height: 20, padding: "0 5px",
                    borderRadius: corner(6), display: "grid", placeItems: "center",
                    background: "color-mix(in srgb, var(--smoui-on-inverse, Canvas) 16%, transparent)",
                  }}
                >
                  {it.shortcut}
                </kbd>
              )}
            </span>
          </motion.span>
        ))}
      </motion.div>

      <div
        role="toolbar"
        onPointerLeave={leave}
        style={{
          position: "relative", display: "flex", gap: 4, padding: 6, borderRadius: corner(18),
          background: FILL1, boxShadow: EDGE,
        }}
      >
        <motion.i
          aria-hidden
          style={{
            position: "absolute", left: 0, top: 6, bottom: 6, borderRadius: corner(12), pointerEvents: "none",
            background: FILL3, opacity: o, x: hl.a, width: hlW,
          }}
        />
        {items.map((it, i) => (
          <button
            key={it.label}
            ref={(el) => { btns.current[i] = el; }}
            type="button"
            aria-label={it.shortcut ? `${it.label}, ${it.shortcut}` : it.label}
            onClick={it.onClick}
            onPointerEnter={() => go(i)}
            onFocus={() => go(i)}
            onBlur={leave}
            style={{
              position: "relative", width: 52, height: 44, border: 0, borderRadius: corner(12), background: "none",
              color: "inherit", cursor: "pointer", display: "grid", placeItems: "center",
            }}
          >
            {it.icon}
          </button>
        ))}
      </div>
    </div>
  );
}
