import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FADE_BLUR, FILL2, FILL3, INVERSE, ON_INVERSE, POSITIVE, SPRING, SURFACE } from "./tokens";
import { Avatar, MeshArt } from "./avatar";
import { Icon } from "./icon";
import type { IconName } from "./icons";

export interface ContactDetail {
  label: string;
  value: string;
  icon?: IconName;
}

export interface ContactCardProps {
  name: string;
  role?: string;
  avatar?: string;
  details: ContactDetail[];
  className?: string;
}

/** A card that turns over on a spring. The front is who they are; the back is how to reach them, and every line copies on a press. */
export function ContactCard({ name, role, avatar, details, className }: ContactCardProps) {
  const [back, setBack] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const copy = (d: ContactDetail) => {
    navigator.clipboard?.writeText(d.value).catch(() => undefined);
    setDone(d.label); clearTimeout(timer.current); timer.current = setTimeout(() => setDone(null), 1400);
  };
  const face: React.CSSProperties = { position: "absolute", inset: 0, borderRadius: corner(28), overflow: "hidden", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };
  const flip = (to: boolean, label: string, icon: IconName) => (
    <motion.button type="button" onClick={() => setBack(to)} whileTap={{ scale: 0.93 }} transition={SPRING.pop} style={{ border: 0, height: 36, padding: "0 14px 0 12px", borderRadius: corner(999), background: FILL3, color: "inherit", font: "inherit", fontSize: 13, fontWeight: 500, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6 }}>
      <Icon name={icon} size={16} strokeWidth={2} />{label}
    </motion.button>
  );
  return (
    <div className={className} style={{ width: 280, height: 340, perspective: 1200 }}>
      <motion.div initial={false} animate={{ rotateY: back ? 180 : 0 }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 130, damping: 17, mass: 0.9 }} style={{ position: "relative", width: "100%", height: "100%", transformStyle: "preserve-3d" }}>
        <div aria-hidden={back} {...(back ? { inert: true } : {})} style={{ ...face, background: FILL2 }}>
          <div style={{ height: 140, position: "relative" }}><MeshArt seed={name} /></div>
          <div style={{ position: "absolute", left: 24, top: 100 }}><span style={{ display: "block", borderRadius: corner(999), background: SURFACE, boxShadow: EDGE, padding: 5, lineHeight: 0 }}><Avatar name={name} src={avatar} size={80} /></span></div>
          <div style={{ padding: "52px 24px 0" }}>
            <h3 style={{ margin: 0, fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>{name}</h3>
            {role && <p style={{ margin: "2px 0 0", fontSize: 14, opacity: 0.65 }}>{role}</p>}
          </div>
          <div style={{ position: "absolute", left: 24, bottom: 22 }}>{flip(true, "Contact", "arrowsRightLeft")}</div>
        </div>
        <div aria-hidden={!back} {...(!back ? { inert: true } : {})} style={{ ...face, transform: "rotateY(180deg)", background: FILL2, padding: 22, display: "flex", flexDirection: "column" }}>
          <h3 style={{ margin: "0 0 12px 2px", fontSize: 15, fontWeight: 600 }}>Reach {name.split(" ")[0]}</h3>
          <div style={{ display: "grid", gap: 6 }}>
            {details.map((d) => (
              <motion.button key={d.label} type="button" onClick={() => copy(d)} whileTap={{ scale: 0.98 }} transition={SPRING.pop} aria-label={`Copy ${d.label}: ${d.value}`} style={{ border: 0, textAlign: "left", background: FILL3, color: "inherit", font: "inherit", cursor: "pointer", borderRadius: corner(16), padding: "10px 12px", display: "flex", alignItems: "center", gap: 10 }}>
                <Icon name={d.icon ?? "envelope"} size={18} strokeWidth={1.75} />
                <span style={{ flex: 1, minWidth: 0, display: "grid" }}>
                  <span style={{ fontSize: 11, opacity: 0.6 }}>{d.label}</span>
                  <span style={{ fontSize: 14, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.value}</span>
                </span>
                <span style={{ position: "relative", width: 18, height: 18, display: "grid", placeItems: "center", color: done === d.label ? POSITIVE : "inherit", opacity: done === d.label ? 1 : 0.5 }}>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span key={done === d.label ? "ok" : "cp"} initial={{ scale: 0.4, opacity: 0, filter: "blur(2px)" }} animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }} exit={{ scale: 0.4, opacity: 0 }} transition={FADE_BLUR} style={{ display: "grid" }}><Icon name={done === d.label ? "check" : "copy"} size={16} strokeWidth={2} /></motion.span>
                  </AnimatePresence>
                </span>
              </motion.button>
            ))}
          </div>
          <div style={{ marginTop: "auto" }}>{flip(false, "Back", "arrowsRightLeft")}</div>
        </div>
      </motion.div>
    </div>
  );
}
