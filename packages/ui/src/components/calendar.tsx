import { useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FILL2, FILL3, ON_ACCENT, SPRING } from "./tokens";
import { Icon } from "./icon";
import { useCorner } from "./style-provider";

export interface CalendarProps {
  value?: Date | null;
  defaultValue?: Date | null;
  /** Optional start/end highlight when picking a range. */
  range?: { from: Date; to?: Date | null };
  onChange?: (date: Date) => void;
  /** Earliest and latest selectable day. */
  min?: Date;
  max?: Date;
  /** 0 starts the week on Sunday, 1 on Monday. */
  weekStart?: 0 | 1;
  locale?: string;
  className?: string;
}

// Exiting elements keep the props they were last rendered with, so direction has to come through `custom` or a reversal would leave the old month sliding the wrong way.
const TITLE = { in: (d: number) => ({ y: d * 16, opacity: 0, filter: "blur(3px)" }), rest: { y: 0, opacity: 1, filter: "blur(0px)" }, out: (d: number) => ({ y: d * -16, opacity: 0, filter: "blur(3px)" }) };
const GRID = { in: (d: number) => ({ x: d * 28, opacity: 0 }), rest: { x: 0, opacity: 1 }, out: (d: number) => ({ x: d * -28, opacity: 0 }) };
const key = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const add = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

/** Month grid date picker. The month slides in the direction you travel, the selection pill glides between days (and across months), and the grid is fully keyboard driven: arrows move by day and week, Home and End jump along the row, Page Up and Page Down change month. */
export function Calendar({ value, defaultValue = null, range, onChange, min, max, weekStart = 0, locale = "en-US", className }: CalendarProps) {
  const cornerOf = useCorner();
  const [inner, setInner] = useState<Date | null>(defaultValue);
  const sel = value !== undefined ? value : inner;
  const today = useMemo(() => day(new Date()), []);
  const start = sel ?? today;
  const [month, setMonth] = useState(new Date(start.getFullYear(), start.getMonth(), 1));
  const [focus, setFocus] = useState<Date>(day(start));
  const [dir, setDir] = useState(1);
  const id = useId();
  const reduce = useReducedMotion();
  const grid = useRef<HTMLDivElement>(null);

  const label = useMemo(() => new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }), [locale]);
  const full = useMemo(() => new Intl.DateTimeFormat(locale, { dateStyle: "full" }), [locale]);
  const weekdays = useMemo(() => {
    const f = new Intl.DateTimeFormat(locale, { weekday: "short" });
    return Array.from({ length: 7 }, (_, i) => f.format(new Date(2023, 0, 1 + ((i + weekStart) % 7)))); // 1 Jan 2023 is a Sunday
  }, [locale, weekStart]);

  const lead = (month.getDay() - weekStart + 7) % 7;
  const first = add(month, -lead);
  const days = Array.from({ length: 42 }, (_, i) => add(first, i));
  const off = (d: Date) => (min && d < day(min)) || (max && d > day(max));

  const show = (d: Date, travel?: number) => {
    const m = new Date(d.getFullYear(), d.getMonth(), 1);
    if (m.getTime() !== month.getTime()) {
      setDir(travel ?? (m > month ? 1 : -1));
      setMonth(m);
    }
  };
  const pick = (d: Date) => {
    if (off(d)) return;
    setInner(d);
    setFocus(d);
    show(d);
    onChange?.(d);
  };
  const go = (d: Date) => {
    setFocus(d);
    show(d);
    requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>(`[data-d="${key(d)}"]`)?.focus());
  };
  const step = (n: number) => {
    const m = new Date(month.getFullYear(), month.getMonth() + n, 1);
    setDir(n);
    setMonth(m);
    setFocus(new Date(m.getFullYear(), m.getMonth(), Math.min(focus.getDate(), new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate())));
  };

  const nav = { display: "grid", placeItems: "center", width: 34, height: 34, border: 0, borderRadius: corner(999), background: FILL2, boxShadow: EDGE, color: "inherit", cursor: "pointer" } as const;
  const roving = days.some((d) => key(d) === key(focus) && d.getMonth() === month.getMonth()) ? focus : day(month);

  return (
    <div className={className} style={{ width: "100%", maxWidth: 320, padding: 16, borderRadius: corner(24), background: FILL2, boxShadow: EDGE }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <div style={{ position: "relative", height: 22, flex: 1, overflow: "hidden" }}>
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.h3
              key={key(month)}
              custom={dir}
              variants={TITLE}
              aria-live="polite"
              initial={reduce ? false : "in"}
              animate="rest"
              exit={reduce ? undefined : "out"}
              transition={{ y: SPRING.soft, opacity: { duration: 0.2 }, filter: { duration: 0.2 } }}
              style={{ margin: 0, fontSize: 15, fontWeight: 600, whiteSpace: "nowrap" }}
            >
              {label.format(month)}
            </motion.h3>
          </AnimatePresence>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <motion.button type="button" aria-label="Previous month" whileTap={{ scale: 0.9 }} transition={SPRING.pop} onClick={() => step(-1)} style={nav}><Icon name="chevronLeft" size={16} strokeWidth={2.2} /></motion.button>
          <motion.button type="button" aria-label="Next month" whileTap={{ scale: 0.9 }} transition={SPRING.pop} onClick={() => step(1)} style={nav}><Icon name="chevronRight" size={16} strokeWidth={2.2} /></motion.button>
        </div>
      </div>

      <div aria-hidden style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", marginBottom: 4 }}>
        {weekdays.map((w, i) => <span key={i} style={{ textAlign: "center", fontSize: 12, opacity: 0.5, padding: "4px 0" }}>{w.slice(0, 2)}</span>)}
      </div>

      <div ref={grid} role="group" aria-label={label.format(month)} style={{ position: "relative", overflow: "hidden" }}>
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={key(month)}
            custom={dir}
            variants={GRID}
            initial={reduce ? false : "in"}
            animate="rest"
            exit={reduce ? undefined : "out"}
            transition={{ x: SPRING.soft, opacity: { duration: 0.2 } }}
            style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", rowGap: 2 }}
          >
            {days.map((d) => {
              const k = key(d), here = d.getMonth() === month.getMonth(), on = range ? k === key(range.from) || !!range.to && k === key(range.to) : sel !== null && sel !== undefined && key(sel) === k, now = k === key(today), dis = !!off(d);
              const between = range?.to ? day(d) > day(range.from) && day(d) < day(range.to) : false;
              return (
                <button
                  key={k}
                  type="button"
                  data-d={k}
                  disabled={dis}
                  tabIndex={key(roving) === k ? 0 : -1}
                  aria-label={full.format(d)}
                  aria-pressed={on}
                  aria-current={now ? "date" : undefined}
                  onClick={() => pick(d)}
                  onFocus={() => setFocus(d)}
                  onKeyDown={(e) => {
                    const move: Record<string, Date> = {
                      ArrowLeft: add(d, -1), ArrowRight: add(d, 1), ArrowUp: add(d, -7), ArrowDown: add(d, 7),
                      Home: add(d, -((d.getDay() - weekStart + 7) % 7)), End: add(d, 6 - ((d.getDay() - weekStart + 7) % 7)),
                      PageUp: new Date(d.getFullYear(), d.getMonth() - 1, d.getDate()), PageDown: new Date(d.getFullYear(), d.getMonth() + 1, d.getDate()),
                    };
                    if (move[e.key]) { e.preventDefault(); go(move[e.key]); }
                  }}
                  style={{ position: "relative", display: "grid", placeItems: "center", height: 38, border: 0, borderRadius: corner(12), background: between || now && !on ? FILL3 : "transparent", color: on ? ON_ACCENT : "inherit", font: "inherit", fontSize: 14, fontWeight: on || now ? 600 : 400, fontVariantNumeric: "tabular-nums", opacity: dis ? 0.25 : here ? 1 : 0.35, cursor: dis ? "default" : "pointer", transition: "opacity .2s", padding: 0 }}
                >
                  {on && <motion.span layoutId={range ? undefined : `cal-${id}`} aria-hidden transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(12), background: ACCENT }} />}
                  <span style={{ position: "relative" }}>{d.getDate()}</span>
                </button>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
