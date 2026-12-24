import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Avatar } from "./avatar";
import { Stars } from "./stars";
import { corner, EDGE, FILL1, tone } from "./tokens";

export interface TestimonialProps {
  quote: string;
  author: string;
  role?: string;
  avatar?: string;
  /** A phrase from the quote to pick out. A highlighter sweeps across it once the words are in. */
  highlight?: string;
  /** Adds a star row under the quote. */
  rating?: number;
  className?: string;
}

/** A customer's words, set large. They arrive a word at a time as the card scrolls into view, and an optional highlight is swept across the phrase that matters. Supply real quotes before you publish. */
export function Testimonial({ quote, author, role, avatar, highlight, rating, className }: TestimonialProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const words = quote.split(" ");
  const at = highlight ? quote.indexOf(highlight) : -1;
  // which words fall inside the highlighted phrase
  let pos = 0;
  const marked = words.map((w) => { const s = pos; pos += w.length + 1; return at >= 0 && s >= at && s < at + highlight!.length; });
  const first = marked.indexOf(true), last = marked.lastIndexOf(true);
  return (
    <figure ref={ref} className={className} style={{ position: "relative", margin: 0, padding: "34px 28px 26px", borderRadius: corner(28), background: FILL1, boxShadow: EDGE, maxWidth: 460 }}>
      <span aria-hidden style={{ position: "absolute", left: 22, top: 6, fontSize: 84, fontWeight: 700, lineHeight: 1, fontFamily: "Georgia, serif", color: tone(30), userSelect: "none" }}>&ldquo;</span>
      <blockquote aria-label={quote} style={{ position: "relative", margin: "18px 0 0", fontSize: 22, lineHeight: 1.42, letterSpacing: "-0.025em", fontWeight: 500 }}>
        {words.map((w, i) => (
          <motion.span key={i} aria-hidden initial={reduce ? false : { opacity: 0, y: 8, filter: "blur(4px)" }} animate={inView || reduce ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: reduce ? 0 : i * 0.03 }}
            style={{ display: "inline-block", marginRight: marked[i] && i !== last ? 0 : "0.27em", padding: marked[i] ? `0 ${i === last ? "0.12em" : "0.17em"} 0 ${i === first ? "0.12em" : "0"}` : 0, marginLeft: marked[i] && i === first ? "-0.12em" : 0, borderRadius: i === first && i === last ? corner(8) : i === first ? `${corner(8)} 0 0 ${corner(8)}` : i === last ? "0 8px 8px 0" : 0, backgroundImage: marked[i] ? `linear-gradient(${tone(26)}, ${tone(26)})` : undefined, backgroundRepeat: "no-repeat", backgroundSize: inView || reduce ? "100% 100%" : "0% 100%", transition: marked[i] ? `background-size .7s cubic-bezier(.22,1,.36,1) ${reduce ? 0 : 0.2 + first * 0.03 + 0.4}s` : undefined }}>{w}</motion.span>
        ))}
      </blockquote>
      {rating !== undefined && <div style={{ marginTop: 18 }} role="img" aria-label={`${rating} out of 5 stars`}><Stars score={rating} size={17} /></div>}
      <figcaption style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 22 }}>
        <Avatar name={author} src={avatar} size={42} />
        <span style={{ display: "grid", gap: 1, fontSize: 14 }}><strong style={{ fontWeight: 650 }}>{author}</strong>{role && <span style={{ opacity: 0.6 }}>{role}</span>}</span>
      </figcaption>
    </figure>
  );
}
