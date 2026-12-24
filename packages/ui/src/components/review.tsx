import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Avatar } from "./avatar";
import { Icon } from "./icon";
import { RollingNumber } from "./rolling-number";
import { Stars } from "./stars";
import { ACCENT, corner, EDGE, FILL1, FILL3, ON_ACCENT, POSITIVE, SPRING } from "./tokens";

export interface ReviewProps {
  author: string;
  rating: number;
  body: string;
  title?: string;
  date?: string;
  avatar?: string;
  /** Marks the review as from a confirmed purchase. */
  verified?: boolean;
  /** How many people found it helpful. Adds a Helpful button that counts up when pressed. */
  helpful?: number;
  onHelpful?: (on: boolean) => void;
  className?: string;
}

const CLAMP = 76; // px: about three lines

/** A review you can read quickly. Long ones fold to three lines and unfold in place, the stars show half values, and Helpful counts up as you press it. */
export function Review({ author, rating, body, title, date, avatar, verified, helpful, onHelpful, className }: ReviewProps) {
  const score = Math.max(0, Math.min(5, rating));
  const reduce = useReducedMotion();
  const text = useRef<HTMLParagraphElement>(null);
  const [full, setFull] = useState(CLAMP);
  const [open, setOpen] = useState(false);
  const [yes, setYes] = useState(false);
  useLayoutEffect(() => { if (text.current) setFull(text.current.scrollHeight); }, [body]);
  const long = full > CLAMP + 8;
  return (
    <article className={className} style={{ padding: 22, borderRadius: corner(26), background: FILL1, boxShadow: EDGE, maxWidth: 460 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Avatar name={author} src={avatar} size={40} />
        <div style={{ display: "grid", gap: 2, flex: 1, minWidth: 0 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 650 }}>{author}
            {verified && <span title="Verified purchase" aria-label="Verified purchase" style={{ display: "inline-grid", placeItems: "center", width: 16, height: 16, borderRadius: 999, background: POSITIVE, color: "#fff" }}><Icon name="check" size={11} strokeWidth={3.2} /></span>}
          </span>
          {date && <span style={{ fontSize: 12, opacity: 0.58 }}>{date}</span>}
        </div>
        <span role="img" aria-label={`${score} out of 5 stars`}><Stars score={score} size={17} /></span>
      </div>
      {title && <h3 style={{ fontSize: 16, fontWeight: 650, letterSpacing: "-0.015em", margin: "16px 0 4px" }}>{title}</h3>}
      <motion.div initial={false} animate={{ height: open || !long ? full : CLAMP }} transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "relative", overflow: "hidden", marginTop: title ? 0 : 16, maskImage: long && !open ? "linear-gradient(to bottom, #000 55%, transparent)" : undefined, WebkitMaskImage: long && !open ? "linear-gradient(to bottom, #000 55%, transparent)" : undefined }}>
        <p ref={text} style={{ fontSize: 14.5, lineHeight: 1.6, margin: 0, opacity: 0.82 }}>{body}</p>
      </motion.div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 14 }}>
        {long && <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} style={{ border: 0, background: "none", padding: "4px 0", font: "inherit", fontSize: 13, fontWeight: 650, color: "inherit", cursor: "pointer", textDecoration: "underline", textUnderlineOffset: 4 }}>{open ? "Show less" : "Read more"}</button>}
        {helpful !== undefined && (
          <motion.button type="button" aria-pressed={yes} onClick={() => { setYes(!yes); onHelpful?.(!yes); }} whileTap={reduce ? undefined : { scale: 0.93 }} transition={SPRING.pop}
            style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 7, height: 34, padding: "0 13px", border: 0, borderRadius: corner(999), background: yes ? ACCENT : FILL3, color: yes ? ON_ACCENT : "inherit", font: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "background .2s, color .2s" }}>
            <AnimatePresence mode="popLayout" initial={false}><motion.span key={yes ? "s" : "o"} initial={{ scale: 0.4, rotate: -20, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={SPRING.pop} style={{ display: "grid" }}><Icon name={yes ? "thumbUpSolid" : "thumbUp"} size={16} /></motion.span></AnimatePresence>
            Helpful <span style={{ display: "inline-flex", opacity: 0.85 }}><RollingNumber value={helpful + (yes ? 1 : 0)} /></span>
          </motion.button>
        )}
      </div>
    </article>
  );
}
