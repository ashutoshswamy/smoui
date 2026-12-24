import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FADE_BLUR, FILL2, FILL3, SPRING, SURFACE } from "./tokens";
import { Avatar } from "./avatar";
import { Icon } from "./icon";
import { RollingNumber } from "./rolling-number";
import { useCorner } from "./style-provider";

export interface TeamMember {
  id: string;
  name: string;
  role?: string;
  avatar?: string;
}

export interface TeamCardProps {
  name: string;
  description?: string;
  members: TeamMember[];
  /** Avatars shown in the stack before the +N. Default 4. */
  max?: number;
  /** Adds an Invite button. */
  onInvite?: () => void;
  className?: string;
}

/** A team in a card. The avatar stack fans open when you point at it, and the member list unfolds in place. */
export function TeamCard({ name, description, members, max = 4, onInvite, className }: TeamCardProps) {
  const cornerOf = useCorner();
  const [open, setOpen] = useState(false);
  const [hov, setHov] = useState(false);
  const reduce = useReducedMotion();
  const id = useId();
  const shown = members.slice(0, max), extra = members.length - shown.length;
  return (
    <motion.div layout className={className} transition={SPRING.soft} onPointerEnter={() => setHov(true)} onPointerLeave={() => setHov(false)} style={{ width: "100%", maxWidth: 340, borderRadius: cornerOf(28), background: FILL2, boxShadow: EDGE, overflow: "hidden" }}>
      <div style={{ padding: 20 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
          <div style={{ minWidth: 0 }}>
            <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em" }}>{name}</h3>
            {description && <p style={{ margin: "3px 0 0", fontSize: 13, opacity: 0.65, lineHeight: 1.4 }}>{description}</p>}
          </div>
          {onInvite && (
            <motion.button type="button" aria-label="Invite someone" onClick={onInvite} whileTap={{ scale: 0.9 }} transition={SPRING.pop} style={{ border: 0, flex: "none", width: 38, height: 38, borderRadius: corner(999), background: FILL3, color: "inherit", cursor: "pointer", display: "grid", placeItems: "center", padding: 0 }}><Icon name="userPlus" size={18} strokeWidth={1.9} /></motion.button>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", marginTop: 18 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            {shown.map((m, i) => (
              <motion.span key={m.id} initial={false} animate={{ marginLeft: i === 0 ? 0 : hov || open ? 4 : -12, y: hov && !reduce ? [0, -3, 0] : 0 }} transition={{ marginLeft: SPRING.settle, y: { duration: 0.35, delay: i * 0.04 } }} style={{ display: "block", borderRadius: corner(999), background: SURFACE, boxShadow: EDGE, padding: 3, lineHeight: 0 }}>
                <Avatar name={m.name} src={m.avatar} size={38} />
              </motion.span>
            ))}
            {extra > 0 && <motion.span initial={false} animate={{ marginLeft: hov || open ? 4 : -12 }} transition={SPRING.settle} style={{ display: "grid", placeItems: "center", width: 44, height: 44, borderRadius: 999, background: SURFACE, fontSize: 13, fontWeight: 600 }}>+{extra}</motion.span>}
          </div>
          <span style={{ marginLeft: "auto", fontSize: 13, opacity: 0.65, display: "inline-flex", gap: 4 }}><RollingNumber value={members.length} /> members</span>
        </div>
      </div>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} style={{ border: 0, width: "100%", height: 46, background: FILL2, color: "inherit", font: "inherit", fontSize: 14, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
        {open ? "Hide members" : "View members"}
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={SPRING.settle} style={{ display: "inline-flex" }}><Icon name="chevronDown" size={16} strokeWidth={2} /></motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul id={id} initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={reduce ? { duration: 0 } : SPRING.soft} style={{ listStyle: "none", margin: 0, padding: 0, overflow: "hidden" }}>
            {members.map((m, i) => (
              <motion.li key={m.id} initial={reduce ? false : { opacity: 0, y: -6, filter: "blur(2px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ ...FADE_BLUR, delay: reduce ? 0 : i * 0.035 }} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 20px" }}>
                <Avatar name={m.name} src={m.avatar} size={34} />
                <span style={{ display: "grid", minWidth: 0 }}><span style={{ fontSize: 14, fontWeight: 500 }}>{m.name}</span>{m.role && <span style={{ fontSize: 12, opacity: 0.6 }}>{m.role}</span>}</span>
              </motion.li>
            ))}
            <li aria-hidden style={{ height: 10 }} />
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
