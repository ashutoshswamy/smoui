import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL2, INVERSE, LIFT, ON_INVERSE, SPRING, SURFACE } from "./tokens";
import { MeshArt } from "./avatar";
import { useWidth } from "./size";

export interface ExpandListItem {
  id: string;
  title: string;
  subtitle?: string;
  /** Right-aligned, e.g. a price. */
  meta?: string;
  detail: string;
  chips?: string[];
  action?: string;
  onAction?: () => void;
  /** Photo URL. Without one a grainy mesh is generated from the title. */
  image?: string;
  palette?: number;
}

export interface ExpandListProps {
  items: ExpandListItem[];
  className?: string;
}

const ROW = 72, GAP = 8;
const OPEN = { type: "spring", stiffness: 240, damping: 21 } as const;

/** Stay rows. Click one and it rises to the top and opens into a detail card: the photo grows, the title slides under it, details fade in while the others sink away. */
export function ExpandList({ items, className }: ExpandListProps) {
  const [open, setOpen] = useState(-1);
  const reduce = useReducedMotion();
  const [box, W] = useWidth<HTMLDivElement>(320);
  const more = useRef<(HTMLDivElement | null)[]>([]);
  const [mh, setMh] = useState<number[]>(() => items.map(() => 64));
  const T = reduce ? { duration: 0 } : OPEN;

  useLayoutEffect(() => setMh(items.map((_, i) => more.current[i]?.offsetHeight ?? 64)), [items, W]);

  const full = (i: number) => 176 + mh[i] + 16;
  const listH = items.length * ROW + (items.length - 1) * GAP;

  return (
    <motion.div ref={box} className={className} initial={false} animate={{ height: open < 0 ? listH : full(open) }} transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "relative", width: "100%", maxWidth: 340 }}>
      {items.map((it, i) => {
        const isOpen = open === i;
        const hidden = open >= 0 && !isOpen;
        const home = i * (ROW + GAP);
        return (
          <motion.div
            key={it.id}
            role="button"
            tabIndex={hidden ? -1 : 0}
            aria-expanded={isOpen}
            aria-label={`${it.title}${it.subtitle ? ", " + it.subtitle : ""}`}
            onClick={() => setOpen(isOpen ? -1 : i)}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(isOpen ? -1 : i); } }}
            initial={false}
            animate={{ y: isOpen ? 0 : hidden ? home + (i < open ? -24 : 24) : home, height: isOpen ? full(i) : ROW, opacity: hidden ? 0 : 1, scale: hidden ? 0.94 : 1 }}
            transition={{ y: reduce ? { duration: 0 } : SPRING.soft, height: T, opacity: { duration: 0.2 }, scale: reduce ? { duration: 0 } : SPRING.soft }}
            style={{ position: "absolute", left: 0, top: 0, width: "100%", borderRadius: corner(20), background: SURFACE, boxShadow: EDGE, overflow: "hidden", cursor: "pointer", pointerEvents: hidden ? "none" : "auto", zIndex: isOpen ? 2 : 1, outlineOffset: 2 }}
          >
            <motion.div initial={false} animate={{ width: isOpen ? W - 24 : 48, height: isOpen ? 104 : 48, borderRadius: isOpen ? 16 : 12 }} transition={T} style={{ position: "absolute", left: 12, top: 12, overflow: "hidden" }}>
              {it.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={it.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              ) : (
                <MeshArt palette={it.palette} seed={it.title} />
              )}
            </motion.div>
            <motion.div initial={false} animate={{ x: isOpen ? 16 : 72, y: isOpen ? 128 : 16 }} transition={T} style={{ position: "absolute", left: 0, top: 0 }}>
              <p style={{ margin: 0, fontSize: 15, fontWeight: 600, lineHeight: "20px", whiteSpace: "nowrap" }}>{it.title}</p>
              {it.subtitle && <p style={{ margin: 0, fontSize: 13, lineHeight: "18px", opacity: 0.6, whiteSpace: "nowrap" }}>{it.subtitle}</p>}
            </motion.div>
            {it.meta && (
              <motion.span initial={false} animate={{ y: isOpen ? 132 : 26 }} transition={T} style={{ position: "absolute", right: 16, top: 0, fontSize: 15, fontWeight: 600 }}>{it.meta}</motion.span>
            )}
            <motion.div
              ref={(el) => { more.current[i] = el; }}
              initial={false}
              animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 10 }}
              transition={{ default: SPRING.soft, opacity: { duration: 0.25, delay: isOpen ? 0.16 : 0 } }}
              style={{ position: "absolute", left: 16, right: 16, top: 176 }}
            >
              <p style={{ margin: 0, fontSize: 13, lineHeight: "19px", opacity: 0.8 }}>{it.detail}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 12 }}>
                {it.chips?.map((c) => <span key={c} style={{ fontSize: 12, fontWeight: 500, padding: "5px 10px", borderRadius: corner(999), background: FILL2, boxShadow: EDGE, whiteSpace: "nowrap" }}>{c}</span>)}
                {it.action && (
                  <motion.button type="button" tabIndex={isOpen ? 0 : -1} whileTap={{ scale: 0.94 }} transition={SPRING.pop} onClick={(e) => { e.stopPropagation(); it.onAction?.(); }}
                    style={{ marginLeft: "auto", border: 0, fontSize: 13, fontWeight: 600, padding: "7px 14px", borderRadius: corner(999), background: INVERSE, boxShadow: LIFT, color: ON_INVERSE, cursor: "pointer", whiteSpace: "nowrap" }}>
                    {it.action}
                  </motion.button>
                )}
              </div>
            </motion.div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
