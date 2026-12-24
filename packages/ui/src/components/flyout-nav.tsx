import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FADE_BLUR, FILL2, SPRING, SURFACE } from "./tokens";

export interface FlyoutItem {
  id: string;
  label: string;
  /** Panel content. Omit for a plain link. */
  panel?: ReactNode;
  href?: string;
}
export interface FlyoutNavProps {
  items: FlyoutItem[];
  className?: string;
}

/** Nav bar with ONE panel that follows you. Move between items and it glides sideways and resizes to the new content while the content cross-fades. Click, Enter or arrow-down opens it; Escape closes. */
export function FlyoutNav({ items, className }: FlyoutNavProps) {
  const [open, setOpen] = useState<string | null>(null);
  const [box, setBox] = useState({ w: 0, h: 0, x: 0 });
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const size = useRef<HTMLDivElement>(null);
  const btns = useRef<Record<string, HTMLElement | null>>({});
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const item = items.find((i) => i.id === open);

  // Measure the open panel's content (rendered unseen in `size`) and where its trigger sits.
  useEffect(() => {
    if (!item?.panel) return;
    const el = size.current, trig = btns.current[item.id], r = root.current;
    if (!el || !trig || !r) return;
    const measure = () => {
      const t = trig.getBoundingClientRect(), b = r.getBoundingClientRect();
      const w = el.offsetWidth, h = el.offsetHeight;
      const x = Math.max(0, Math.min(t.left - b.left + t.width / 2 - w / 2, b.width - w));
      setBox({ w, h, x });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [item]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const show = (id: string) => { clearTimeout(timer.current); setOpen(id); };
  const hide = () => { timer.current = setTimeout(() => setOpen(null), 120); };

  return (
    <div
      ref={root}
      className={className}
      style={{ position: "relative", display: "inline-block" }}
      onMouseLeave={hide}
      onMouseEnter={() => clearTimeout(timer.current)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(null)}
    >
      <nav aria-label="Main">
        <ul style={{ display: "flex", gap: 2, listStyle: "none", margin: 0, padding: 4, borderRadius: corner(999), background: FILL2, boxShadow: EDGE }}>
          {items.map((it) => {
            const on = open === it.id;
            const common = { ref: (el: HTMLElement | null) => { btns.current[it.id] = el; }, style: { display: "block", padding: "9px 16px", border: 0, borderRadius: corner(999), background: on ? SURFACE : "transparent", color: "inherit", font: "inherit", fontSize: 14, fontWeight: 600, textDecoration: "none", cursor: "pointer", transition: "background .2s" } } as const;
            return (
              <li key={it.id}>
                {it.panel ? (
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`flyout-${it.id}`}
                    onMouseEnter={() => show(it.id)}
                    onFocus={() => show(it.id)}
                    onClick={() => (on ? setOpen(null) : show(it.id))}
                    onKeyDown={(e) => e.key === "ArrowDown" && (e.preventDefault(), show(it.id))}
                    {...common}
                  >
                    {it.label}
                  </button>
                ) : (
                  <a href={it.href ?? "#"} onMouseEnter={() => setOpen(null)} {...common}>{it.label}</a>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* unseen sizer: the panel's target size is whatever the current content measures */}
      <div aria-hidden style={{ position: "absolute", visibility: "hidden", pointerEvents: "none", left: 0, top: 0, width: "max-content" }}>
        <div ref={size} style={{ width: "max-content" }}>{item?.panel}</div>
      </div>

      <AnimatePresence>
        {item?.panel && (
          <motion.div
            key="panel"
            id={`flyout-${item.id}`}
            role="region"
            aria-label={item.label}
            initial={reduce ? false : { opacity: 0, y: -6, scale: 0.97, x: box.x, width: box.w, height: box.h }}
            animate={{ opacity: 1, y: 0, scale: 1, x: box.x, width: box.w, height: box.h }}
            exit={reduce ? undefined : { opacity: 0, y: -6, scale: 0.97 }}
            transition={{ default: SPRING.soft, opacity: { duration: 0.15 } }}
            style={{ position: "absolute", top: "calc(100% + 8px)", left: 0, overflow: "hidden", borderRadius: corner(20), background: SURFACE, boxShadow: EDGE, zIndex: 10, transformOrigin: "top center" }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={item.id}
                initial={reduce ? false : { opacity: 0, filter: "blur(4px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={reduce ? undefined : { opacity: 0, filter: "blur(4px)" }}
                transition={FADE_BLUR}
                style={{ width: "max-content" }}
              >
                {item.panel}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
