import type { CSSProperties } from "react";
import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { hash, mesh, PALETTES } from "./mesh";
import { corner, EDGE, FADE_BLUR, FILL3, INVERSE, NEGATIVE, ON_INVERSE, POSITIVE, SPRING, SURFACE, WARNING } from "./tokens";
import { Portal, useAnchored, useDismiss } from "./overlay";

export interface MeshArtProps {
  /** 0-7. Defaults to a hash of `seed`. */
  palette?: number;
  seed?: string;
  className?: string;
  style?: CSSProperties;
}

/** A block of grainy mesh gradient: cover art, banners, placeholders. Fills its box. */
export function MeshArt({ palette, seed = "", className, style }: MeshArtProps) {
  return <span aria-hidden className={className} style={{ display: "block", width: "100%", height: "100%", ...mesh(palette ?? hash(seed) % PALETTES, [20, 15, 85, 20, 75, 95]), ...style }} />;
}

export interface AvatarProps {
  name: string;
  /** Photo URL. Without one a mesh avatar is generated from the name. */
  src?: string;
  palette?: number;
  size?: number;
  className?: string;
}

/** Round avatar: your photo, or a grainy mesh unique to the name. */
export function Avatar({ name, src, palette, size = 40, className }: AvatarProps) {
  return (
    <span role="img" aria-label={name} className={className} style={{ display: "block", lineHeight: 0, width: size, height: size, borderRadius: 999, overflow: "hidden", flexShrink: 0, background: FILL3 }}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" width={size} height={size} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      ) : (
        <MeshArt palette={palette} seed={name} />
      )}
    </span>
  );
}

export interface AvatarGroupPerson {
  name: string;
  /** Shown under the name in the tooltip and the overflow list, e.g. a role. */
  detail?: string;
  src?: string;
  palette?: number;
  /** A small presence dot on the avatar. */
  status?: "online" | "away" | "busy";
}

export interface AvatarGroupProps {
  people: AvatarGroupPerson[];
  /** Avatars shown before the +N chip. */
  max?: number;
  size?: number;
  /** How much each avatar tucks under the next, 0 to 0.6. Default 0.32. */
  overlap?: number;
  /** Color of the gap cut between overlapping avatars. Match the surface behind the group. */
  ringColor?: string;
  className?: string;
}

const DOT = { online: POSITIVE, away: WARNING, busy: NEGATIVE } as const;

/** A tucked stack of avatars. Point at one and it lifts, its neighbours part around it like a dock, and a tooltip names it; focus does the same from the keyboard. The +N chip opens the rest as a list. The stack never changes size, so nothing around it shifts. */
export function AvatarGroup({ people, max = 4, size = 40, overlap = 0.32, ringColor = "var(--smoui-ring, Canvas)", className }: AvatarGroupProps) {
  const [hover, setHover] = useState<number | null>(null);
  const [list, setList] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const chip = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();
  const inView = useInView(root, { once: true });
  const reduce = useReducedMotion();
  const shown = people.slice(0, max);
  const rest = people.slice(max);
  const count = shown.length + (rest.length ? 1 : 0);
  const step = size * (1 - Math.min(0.6, Math.max(0, overlap)));
  const gap = size * 0.3; // how far neighbours part around the one you point at
  const pos = useAnchored(list, chip, panel, "bottom", "start");
  useDismiss(list, () => setList(false), chip, panel);

  // neighbours never share a palette, so a group reads as distinct people
  const used: number[] = [];
  const palettes = shown.map((p, i) => {
    let k = p.palette ?? (hash(p.name) + i * 3) % PALETTES;
    if (p.palette === undefined) while (used.includes(k) && used.length < PALETTES) k = (k + 1) % PALETTES;
    used.push(k);
    return k;
  });
  const slot = { position: "absolute", left: 0, top: 0, display: "block", width: size, height: size, lineHeight: 0, borderRadius: 999, boxShadow: `0 0 0 3px ${ringColor}` } as const; // a cut-out gap, not a stroke
  const x = (i: number) => i * step + (hover === null || hover === i ? 0 : i < hover ? -gap : gap);
  const enter = (i: number) => (reduce ? { duration: 0 } : { ...SPRING.settle, delay: inView ? i * 0.05 : 0 });
  const w = size + (count - 1) * step;

  return (
    <div ref={root} className={className} role="list" aria-label={`${people.length} people`} onPointerLeave={() => setHover(null)} style={{ position: "relative", height: size, width: w, maxWidth: "100%", flexShrink: 0 }}>
      {shown.map((p, i) => {
        const on = hover === i;
        return (
          <motion.span
            key={p.name}
            role="listitem"
            tabIndex={0}
            aria-label={p.detail ? `${p.name}, ${p.detail}` : p.name}
            onPointerEnter={() => setHover(i)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover((h) => (h === i ? null : h))}
            initial={reduce ? false : { x: i * step, scale: 0, opacity: 0 }}
            animate={{ x: x(i), y: on ? -4 : 0, scale: inView || reduce ? (on ? 1.12 : 1) : 0, opacity: inView || reduce ? 1 : 0 }}
            transition={hover === null && !on ? enter(i) : SPRING.settle}
            style={{ ...slot, zIndex: on ? 50 : shown.length - i, outline: "none", cursor: "default" }}
          >
            <Avatar {...p} palette={palettes[i]} size={size} />
            {p.status && <span aria-hidden style={{ position: "absolute", right: 0, bottom: 0, width: size * 0.28, height: size * 0.28, borderRadius: 999, background: DOT[p.status], boxShadow: `0 0 0 2px ${ringColor}` }} />}
          </motion.span>
        );
      })}

      {rest.length > 0 && (
        <motion.button
          ref={chip}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={list}
          aria-controls={list ? id : undefined}
          aria-label={`${rest.length} more: ${rest.map((r) => r.name).join(", ")}`}
          onClick={() => { setList((o) => !o); setHover(null); }}
          whileTap={{ scale: 0.92 }}
          initial={reduce ? false : { x: shown.length * step, scale: 0, opacity: 0 }}
          animate={{ x: shown.length * step + (hover === null ? 0 : gap * (shown.length > hover ? 1 : 0)), scale: inView || reduce ? 1 : 0, opacity: inView || reduce ? 1 : 0 }}
          transition={hover === null ? enter(shown.length) : SPRING.settle}
          style={{ ...slot, zIndex: 0, display: "grid", placeItems: "center", border: 0, padding: 0, background: list ? INVERSE : FILL3, color: list ? ON_INVERSE : "inherit", font: "inherit", fontSize: size * 0.34, fontWeight: 700, lineHeight: 1, cursor: "pointer", transition: "background-color .2s, color .2s" }}
        >
          +{rest.length}
        </motion.button>
      )}

      <AnimatePresence>
        {hover !== null && shown[hover] && (
          <motion.span
            key="tip"
            aria-hidden
            initial={{ opacity: 0, y: 6, x: x(hover) + size / 2, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, x: x(hover) + size / 2, scale: 1 }}
            exit={{ opacity: 0, y: 4, transition: { duration: 0.12 } }}
            transition={{ ...FADE_BLUR, x: SPRING.settle }}
            style={{ position: "absolute", left: 0, bottom: "100%", marginBottom: 12, translate: "-50% 0", whiteSpace: "nowrap", borderRadius: corner(10), padding: "5px 10px", fontSize: 12, fontWeight: 600, lineHeight: 1.3, textAlign: "center", background: INVERSE, color: ON_INVERSE, pointerEvents: "none", zIndex: 60 }}
          >
            {shown[hover].name}
            {shown[hover].detail && <span style={{ display: "block", fontWeight: 400, opacity: 0.7 }}>{shown[hover].detail}</span>}
          </motion.span>
        )}
      </AnimatePresence>

      <Portal anchor={root} z={1100}>
        {list && (
          <motion.div
            id={id}
            ref={panel}
            role="dialog"
            aria-label="More people"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: -6 }}
            animate={{ opacity: pos ? 1 : 0, scale: 1, y: 0 }}
            transition={SPRING.pop}
            style={{ position: "absolute", left: pos?.x ?? 0, top: pos?.y ?? 0, transformOrigin: `${pos?.ox ?? 0}px ${pos?.side === "top" ? "100%" : "0"}`, width: 240, maxWidth: "calc(100vw - 16px)", maxHeight: 280, overflowY: "auto", padding: 6, borderRadius: corner(18), background: SURFACE, boxShadow: EDGE, pointerEvents: "auto", fontSize: 14 }}
          >
            {rest.map((p) => (
              <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: corner(12) }}>
                <Avatar {...p} size={32} />
                <span style={{ minWidth: 0, flex: 1 }}>
                  <span style={{ display: "block", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</span>
                  {p.detail && <span style={{ display: "block", fontSize: 12, opacity: 0.6 }}>{p.detail}</span>}
                </span>
                {p.status && <span aria-label={p.status} style={{ width: 8, height: 8, borderRadius: 999, background: DOT[p.status] }} />}
              </div>
            ))}
          </motion.div>
        )}
      </Portal>
    </div>
  );
}
