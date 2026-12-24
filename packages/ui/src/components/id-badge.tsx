import { useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { corner, EDGE, FILL2, FILL3, INVERSE, ON_INVERSE, SPRING, SURFACE } from "./tokens";
import { MeshArt } from "./avatar";
import { hash } from "./mesh";

interface BadgeField {
  label: string;
  value: string;
}

export interface IdBadgeProps {
  name: string;
  role?: string;
  /** Shown in the corner of the photo and encoded in the barcode. */
  id: string;
  org?: string;
  /** Photo URL. Without one a mesh portrait is generated from the name. */
  avatar?: string;
  /** Two or three small facts under the name, e.g. Team and Since. */
  fields?: BadgeField[];
  className?: string;
}

const W = 244, H = 356;

/** A seeded square of cells with three finder marks: it looks like a code, but it is only decoration. */
function Code({ seed }: { seed: string }) {
  const N = 21, h = hash(seed);
  const finder = (x: number, y: number) => (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
  const on = (x: number, y: number) => {
    if (finder(x, y)) { const fx = x % 14 > 6 ? x - 14 : x, fy = y > 13 ? y - 14 : y; return fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4); }
    return ((Math.imul(x * 31 + y * 17 + 7, h | 1) >>> 7) & 3) < 2;
  };
  return (
    <svg aria-hidden viewBox={`0 0 ${N} ${N}`} width="132" height="132" shapeRendering="crispEdges" style={{ display: "block" }}>
      {Array.from({ length: N * N }, (_, i) => { const x = i % N, y = Math.floor(i / N); return on(x, y) ? <rect key={i} x={x} y={y} width="1" height="1" fill={INVERSE} /> : null; })}
    </svg>
  );
}

/**
 * A badge on a lanyard. It swings from the strap as your pointer crosses it and keeps swinging after you leave, like a real pendulum.
 * Press it, or hit Enter, and it turns over to show the code side.
 */
export function IdBadge({ name, role, id, org = "smoui", avatar, fields, className }: IdBadgeProps) {
  const reduce = useReducedMotion();
  const [back, setBack] = useState(false);
  const target = useMotionValue(0);
  const sway = useSpring(target, reduce ? { duration: 0 } : { stiffness: 70, damping: 5.5, mass: 0.9 });
  const last = useRef({ x: 0, t: 0 });
  const push = (e: React.PointerEvent) => {
    if (reduce) return;
    const now = performance.now(), dt = Math.max(1, now - last.current.t);
    const v = (e.clientX - last.current.x) / dt; // px per ms
    if (dt < 80) target.set(Math.max(-16, Math.min(16, target.get() * 0.6 + v * 9)));
    last.current = { x: e.clientX, t: now };
  };
  const bars = Array.from({ length: 40 }, (_, i) => 1 + ((hash(id) >> (i % 24)) & 1) + ((i * 7 + hash(id)) % 3 === 0 ? 1 : 0));
  const face: React.CSSProperties = { position: "absolute", inset: 0, borderRadius: corner(28), background: SURFACE, overflow: "hidden", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };
  const cell = (f: BadgeField) => <div key={f.label} style={{ display: "grid", gap: 1 }}><span style={{ fontSize: 11, opacity: 0.55 }}>{f.label}</span><span style={{ fontSize: 14, fontWeight: 600 }}>{f.value}</span></div>;
  return (
    <div className={className} style={{ display: "grid", justifyItems: "center", perspective: 1100 }}>
      <motion.div onPointerMove={push} onPointerLeave={() => target.set(0)} style={{ rotate: sway, transformOrigin: "50% 0", display: "grid", justifyItems: "center" }}>
        <span aria-hidden style={{ width: 20, height: 52, background: INVERSE, borderRadius: "0 0 3px 3px" }} />
        <span aria-hidden style={{ width: 44, height: 14, borderRadius: corner(7), background: FILL3, marginBottom: -7, position: "relative", zIndex: 2, display: "grid", placeItems: "center" }}><i style={{ width: 24, height: 4, borderRadius: 2, background: INVERSE, opacity: 0.55 }} /></span>
        <motion.button
          type="button" aria-label={`${name}, ${id}. ${back ? "Show front" : "Show code side"}`} aria-pressed={back} onClick={() => setBack(!back)}
          whileTap={{ scale: 0.985 }} transition={SPRING.pop}
          style={{ position: "relative", width: W, height: H, border: 0, padding: 0, background: "transparent", color: "inherit", font: "inherit", textAlign: "left", cursor: "pointer", transformStyle: "preserve-3d" }}
        >
          <motion.div initial={false} animate={{ rotateY: back ? 180 : 0 }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 17 }} style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d" }}>
            <div style={face}>
              <div style={{ position: "relative", margin: 8, height: 176, borderRadius: corner(22), overflow: "hidden" }}>
                {avatar ? <img src={avatar} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} /> : <MeshArt seed={name} />}
                <span style={{ position: "absolute", left: 12, top: 12, height: 26, padding: "0 11px", borderRadius: corner(999), background: INVERSE, color: ON_INVERSE, fontSize: 12, fontWeight: 600, display: "inline-flex", alignItems: "center" }}>{org}</span>
                <span style={{ position: "absolute", right: 12, bottom: 12, height: 26, padding: "0 11px", borderRadius: corner(999), background: SURFACE, boxShadow: EDGE, fontSize: 12, fontWeight: 600, letterSpacing: "0.06em", fontVariantNumeric: "tabular-nums", display: "inline-flex", alignItems: "center" }}>{id}</span>
              </div>
              <div style={{ padding: "6px 20px 0" }}>
                <h3 style={{ margin: 0, fontSize: 24, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.1 }}>{name}</h3>
                {role && <p style={{ margin: "4px 0 0", fontSize: 14, opacity: 0.65 }}>{role}</p>}
                {fields && fields.length > 0 && <div style={{ display: "flex", gap: 22, marginTop: 14 }}>{fields.slice(0, 3).map(cell)}</div>}
              </div>
              <div aria-hidden style={{ position: "absolute", left: 20, right: 20, bottom: 18, display: "flex", alignItems: "stretch", gap: 2, height: 28 }}>{bars.map((w, i) => <span key={i} style={{ flex: w, background: INVERSE, borderRadius: 1 }} />)}</div>
            </div>
            <div style={{ ...face, transform: "rotateY(180deg)", background: FILL2, display: "grid", placeItems: "center", alignContent: "center", gap: 16 }}>
              <span style={{ borderRadius: corner(20), background: SURFACE, boxShadow: EDGE, padding: 16, lineHeight: 0 }}><Code seed={id} /></span>
              <div style={{ textAlign: "center" }}><p style={{ margin: 0, fontSize: 15, fontWeight: 700, letterSpacing: "0.08em", fontVariantNumeric: "tabular-nums" }}>{id}</p><p style={{ margin: "4px 0 0", fontSize: 12, opacity: 0.6 }}>Press again to flip back</p></div>
            </div>
          </motion.div>
        </motion.button>
      </motion.div>
    </div>
  );
}
