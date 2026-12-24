import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MeshArt } from "./avatar";
import { Icon } from "./icon";
import { corner, EDGE, FADE_BLUR, FILL2, INVERSE, LIFT, ON_INVERSE, SPRING, SURFACE } from "./tokens";
import { Portal, useOverlay } from "./overlay";

export interface LightboxImage {
  /** Photo URL. Without one a mesh is drawn from `alt`. */
  src?: string;
  alt: string;
  caption?: string;
}

export interface LightboxProps {
  images: LightboxImage[];
  /** Grid columns. */
  columns?: number;
  className?: string;
}

function Pic({ img, fit = "cover" }: { img: LightboxImage; fit?: "cover" | "contain" }) {
  return img.src
    // eslint-disable-next-line @next/next/no-img-element
    ? <img src={img.src} alt={img.alt} draggable={false} style={{ width: "100%", height: "100%", objectFit: fit, display: "block" }} />
    : <MeshArt seed={img.alt} />;
}

/** A grid of pictures. Click one and it grows out of its place into a viewer; arrows, swipe or the arrow keys move on, Escape shrinks it back. */
export function Lightbox({ images, columns = 3, className }: LightboxProps) {
  const id = useId();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(null);
  const [origin, setOrigin] = useState(0);
  const [dir, setDir] = useState(1);
  const panel = useRef<HTMLDivElement>(null);
  const anchor = useRef<HTMLDivElement>(null);
  const isOpen = open !== null;
  const close = () => setOpen(null);
  useOverlay(isOpen, close, panel);

  const go = (d: number) => { if (open === null) return; setDir(d); setOpen((open + d + images.length) % images.length); };
  const img = open === null ? null : images[open];
  const shared = open === origin;

  return (
    <div ref={anchor} className={className}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gap: 8 }}>
        {images.map((m, i) => (
          <button key={i} type="button" aria-label={`Open ${m.alt}`} onClick={() => { setOrigin(i); setDir(1); setOpen(i); }} style={{ padding: 0, border: 0, background: "transparent", cursor: "zoom-in", aspectRatio: "1", borderRadius: corner(16), overflow: "hidden", position: "relative" }}>
            <motion.div layoutId={open !== null && origin === i ? undefined : `${id}-${i}`} whileHover={reduce ? undefined : { scale: 1.06 }} transition={SPRING.soft} style={{ position: "absolute", inset: 0, opacity: open === i && origin === i ? 0 : 1 }}>
              <Pic img={m} />
            </motion.div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {img && open !== null && (
          <Portal anchor={anchor}>
            <motion.div key="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} style={{ position: "absolute", inset: 0, background: "color-mix(in srgb, #000 78%, transparent)", pointerEvents: "auto" }} />
            <div
              ref={panel} role="dialog" aria-modal="true" aria-label={`${img.alt}, ${open + 1} of ${images.length}`} tabIndex={-1}
              onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1); }}
              style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", pointerEvents: "none", outline: "none" }}
            >
              <div style={{ position: "relative", width: "min(720px, 92vw)", pointerEvents: "none" }}>
                <div style={{ position: "relative", aspectRatio: "4 / 3", borderRadius: corner(24), overflow: "hidden", pointerEvents: "auto" }}>
                  <AnimatePresence initial={false} custom={dir} mode="popLayout">
                    <motion.div
                      key={open}
                      layoutId={shared ? `${id}-${open}` : undefined}
                      custom={dir}
                      variants={{ enter: (d: number) => ({ x: d * 80, opacity: 0, scale: 0.96 }), center: { x: 0, opacity: 1, scale: 1 }, exit: (d: number) => ({ x: d * -80, opacity: 0, scale: 0.96 }) }}
                      initial={shared || reduce ? false : "enter"} animate="center" exit={reduce ? { opacity: 0 } : "exit"}
                      transition={{ default: SPRING.soft, opacity: { duration: 0.2 } }}
                      drag={reduce ? false : "x"} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.4}
                      onDragEnd={(_, i) => { if (i.offset.x < -80 || i.velocity.x < -500) go(1); else if (i.offset.x > 80 || i.velocity.x > 500) go(-1); }}
                      style={{ position: "absolute", inset: 0, background: FILL2, cursor: "grab" }}
                    >
                      <Pic img={img} />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={FADE_BLUR} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14, color: ON_INVERSE, fontSize: 14, pointerEvents: "auto" }}>
                  <span><b>{img.alt}</b>{img.caption && <span style={{ opacity: 0.7 }}> — {img.caption}</span>}</span>
                  <span style={{ opacity: 0.7, fontVariantNumeric: "tabular-nums" }}>{open + 1} / {images.length}</span>
                </motion.div>
              </div>
              {[["chevronLeft", -1, "Previous", { left: 16 }], ["chevronRight", 1, "Next", { right: 16 }]].map(([n, d, l, side]) => (
                <motion.button key={l as string} type="button" aria-label={l as string} onClick={() => go(d as number)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} whileTap={{ scale: 0.9 }} transition={SPRING.pop}
                  style={{ position: "absolute", top: "50%", marginTop: -22, width: 44, height: 44, border: 0, borderRadius: corner(999), background: SURFACE, boxShadow: EDGE, color: "inherit", display: "grid", placeItems: "center", cursor: "pointer", pointerEvents: "auto", ...(side as object) }}>
                  <Icon name={n as "chevronLeft"} size={20} strokeWidth={2.2} />
                </motion.button>
              ))}
              <motion.button type="button" aria-label="Close" onClick={close} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} whileTap={{ scale: 0.9 }} transition={SPRING.pop}
                style={{ position: "absolute", top: 16, right: 16, width: 44, height: 44, border: 0, borderRadius: corner(999), background: INVERSE, boxShadow: LIFT, color: ON_INVERSE, display: "grid", placeItems: "center", cursor: "pointer", pointerEvents: "auto" }}>
                <Icon name="xMark" size={20} strokeWidth={2.2} />
              </motion.button>
            </div>
          </Portal>
        )}
      </AnimatePresence>
    </div>
  );
}
