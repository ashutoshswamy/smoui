import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { MeshArt } from "./avatar";
import { Icon } from "./icon";
import { Stars } from "./stars";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL1, FILL2, FILL3, HEART, INVERSE, LIFT, ON_ACCENT, ON_INVERSE, POSITIVE, SPRING, SURFACE } from "./tokens";

export interface ProductImage { src: string; alt: string }
export interface ProductCardProps {
  name: string;
  price: string;
  images: ProductImage[];
  description?: string;
  actionLabel?: string;
  /** May return a promise: the button shows a busy state until it settles, then confirms. */
  onAction?: () => void | Promise<unknown>;
  /** A short tag over the picture, e.g. "New" or "-20%". */
  badge?: string;
  /** The price before a discount, shown struck through. */
  compareAt?: string;
  rating?: number;
  reviews?: number;
  /** Adds a heart button over the picture. */
  onWishlist?: (on: boolean) => void;
  className?: string;
}

/**
 * A product with a gallery worth using. The picture follows your pointer and zooms in, slides the way you move through the set,
 * the thumbnails show where you are, and the heart pops. The button confirms when the add has really happened.
 */
export function ProductCard({ name, price, images, description, actionLabel = "Add to cart", onAction, badge, compareAt, rating, reviews, onWishlist, className }: ProductCardProps) {
  const [selected, setSelected] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [liked, setLiked] = useState(false);
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const reduce = useReducedMotion();
  const frame = useRef<HTMLDivElement>(null);
  const px = useSpring(useMotionValue(0), SPRING.calm), py = useSpring(useMotionValue(0), SPRING.calm);
  const [zoom, setZoom] = useState(false);
  const n = images.length;
  const active = Math.min(selected, Math.max(0, n - 1));
  const image = images[active];
  const go = (i: number) => { const j = (i + n) % n; setDir(j >= active ? 1 : -1); setSelected(j); };
  const move = (e: React.PointerEvent) => { if (reduce || e.pointerType === "touch") return; const r = frame.current!.getBoundingClientRect(); px.set(-((e.clientX - r.left) / r.width - 0.5) * 36); py.set(-((e.clientY - r.top) / r.height - 0.5) * 36); };
  const act = async () => { if (state !== "idle") return; setState("busy"); try { await onAction?.(); setState("done"); setTimeout(() => setState("idle"), 1800); } catch { setState("idle"); } };
  const label = state === "done" ? "Added" : state === "busy" ? "Adding" : actionLabel;
  return (
    <article className={className} style={{ width: "100%", maxWidth: 350, borderRadius: corner(30), padding: 10, background: FILL1, boxShadow: EDGE }}>
      <div ref={frame} onPointerMove={move} onPointerEnter={() => setZoom(true)} onPointerLeave={() => { setZoom(false); px.set(0); py.set(0); }} role="group" aria-roledescription="carousel" aria-label={`${name} images`} tabIndex={n > 1 ? 0 : undefined}
        onKeyDown={(e) => { if (n > 1 && e.key === "ArrowRight") { e.preventDefault(); go(active + 1); } if (n > 1 && e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); } }}
        style={{ position: "relative", height: 270, borderRadius: corner(22), background: FILL2, boxShadow: EDGE, overflow: "hidden", touchAction: "pan-y" }}>
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.div key={image?.src ?? "empty"} initial={reduce ? false : { opacity: 0, x: dir * 36 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? undefined : { opacity: 0, x: dir * -36 }} transition={{ x: SPRING.soft, opacity: { duration: 0.2 } }} style={{ position: "absolute", inset: 0 }}>
            <motion.div style={{ position: "absolute", inset: 0, scale: zoom && !reduce ? 1.18 : 1, x: px, y: py, transition: "scale .35s cubic-bezier(.22,1,.36,1)" }}>
              {image ? <img src={image.src} alt={image.alt} draggable={false} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /> : <MeshArt seed={name} />}
            </motion.div>
          </motion.div>
        </AnimatePresence>
        {badge && <span style={{ position: "absolute", left: 12, top: 12, height: 26, padding: "0 11px", borderRadius: corner(999), background: INVERSE, color: ON_INVERSE, fontSize: 12, fontWeight: 600, display: "inline-flex", alignItems: "center" }}>{badge}</span>}
        {onWishlist && (
          <motion.button type="button" aria-label={liked ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`} aria-pressed={liked} onClick={() => { setLiked(!liked); onWishlist(!liked); }} whileTap={{ scale: 0.85 }} transition={SPRING.pop}
            style={{ position: "absolute", right: 12, top: 12, width: 38, height: 38, border: 0, borderRadius: corner(999), background: SURFACE, boxShadow: EDGE, color: liked ? HEART : "inherit", cursor: "pointer", display: "grid", placeItems: "center", padding: 0 }}>
            <motion.span key={String(liked)} initial={liked && !reduce ? { scale: 0.4 } : false} animate={{ scale: 1 }} transition={SPRING.pop} style={{ display: "grid" }}><Icon name={liked ? "heartSolid" : "heart"} size={20} /></motion.span>
          </motion.button>
        )}
        {n > 1 && (
          <div aria-hidden style={{ position: "absolute", left: 0, right: 0, bottom: 12, display: "flex", justifyContent: "center", gap: 5 }}>
            {images.map((_, i) => <motion.span key={i} initial={false} animate={{ width: i === active ? 18 : 6, opacity: i === active ? 1 : 0.55 }} transition={SPRING.settle} style={{ height: 6, borderRadius: 99, background: SURFACE }} />)}
          </div>
        )}
      </div>
      {n > 1 && (
        <div role="group" aria-label={`Choose ${name} image`} style={{ display: "flex", gap: 8, padding: "10px 2px 0", overflowX: "auto", scrollbarWidth: "none" }}>
          {images.map((item, index) => (
            <motion.button key={`${item.src}-${index}`} type="button" onClick={() => go(index)} aria-label={`Show image ${index + 1}: ${item.alt}`} aria-pressed={active === index} animate={{ opacity: active === index ? 1 : 0.55, scale: active === index ? 1 : 0.94 }} whileTap={{ scale: 0.92 }} transition={SPRING.pop}
              style={{ padding: 0, width: 52, height: 52, border: 0, borderRadius: corner(14), overflow: "hidden", flexShrink: 0, cursor: "pointer", background: FILL3 }}>
              <img src={item.src} alt="" draggable={false} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </motion.button>
          ))}
        </div>
      )}
      <div style={{ padding: "16px 10px 8px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 650, letterSpacing: "-0.025em" }}>{name}</h3>
          <span style={{ display: "inline-flex", alignItems: "baseline", gap: 7, whiteSpace: "nowrap" }}>
            {compareAt && <span style={{ fontSize: 13, opacity: 0.5, textDecoration: "line-through" }}>{compareAt}</span>}
            <strong style={{ fontSize: 17, fontVariantNumeric: "tabular-nums" }}>{price}</strong>
          </span>
        </div>
        {rating !== undefined && <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}><span role="img" aria-label={`${rating} out of 5 stars`}><Stars score={rating} size={14} /></span>{reviews !== undefined && <span style={{ fontSize: 12.5, opacity: 0.6 }}>{reviews.toLocaleString()} reviews</span>}</div>}
        {description && <p style={{ margin: "10px 0 0", fontSize: 13.5, opacity: 0.68, lineHeight: 1.5 }}>{description}</p>}
        {onAction && (
          <motion.button type="button" onClick={act} disabled={state === "busy"} aria-busy={state === "busy"} whileTap={reduce ? undefined : { scale: 0.97 }} transition={SPRING.pop}
            style={{ marginTop: 18, width: "100%", height: 50, border: 0, borderRadius: corner(999), background: state === "done" ? POSITIVE : INVERSE, boxShadow: LIFT, color: state === "done" ? ON_ACCENT : ON_INVERSE, font: "inherit", fontSize: 14.5, fontWeight: 650, cursor: state === "busy" ? "default" : "pointer", display: "grid", placeItems: "center", overflow: "hidden", position: "relative", transition: "background .25s" }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={label} initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(3px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -10, filter: "blur(3px)" }} transition={FADE_BLUR} style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
                {state === "done" && <Icon name="check" size={18} strokeWidth={2.6} />}{label}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        )}
      </div>
    </article>
  );
}
