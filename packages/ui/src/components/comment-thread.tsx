import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Avatar } from "./avatar";
import { Icon } from "./icon";
import { RollingNumber } from "./rolling-number";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL1, FILL2, FILL3, HEART, INVERSE, ON_ACCENT, ON_INVERSE, SPRING } from "./tokens";

export interface CommentItem {
  id: string;
  author: string;
  body: string;
  time?: string;
  avatar?: string;
  likes?: number;
  replies?: CommentItem[];
}
export interface CommentThreadProps {
  comments: CommentItem[];
  /** Adds a Reply button and an inline composer. */
  onReply?: (parentId: string, body: string) => void;
  /** Adds a like button on each comment. */
  onLike?: (id: string, on: boolean) => void;
  className?: string;
}

/**
 * A conversation that reads as one. Replies hang off a thin rail under their parent and fold away with one press, likes count as they change,
 * and the reply box opens in place and grows with what you type. Cmd or Ctrl plus Enter posts.
 */
export function CommentThread({ comments, onReply, onLike, className }: CommentThreadProps) {
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [folded, setFolded] = useState<string[]>([]);
  const [liked, setLiked] = useState<string[]>([]);
  const area = useRef<HTMLTextAreaElement>(null);
  const reduce = useReducedMotion();
  const spring = reduce ? { duration: 0 } : SPRING.soft;
  const post = (id: string) => { const body = draft.trim(); if (!body) return; onReply?.(id, body); setDraft(""); setReplyTo(null); };
  const act = { border: 0, background: "none", padding: "6px 0", font: "inherit", fontSize: 12.5, fontWeight: 650, color: "inherit", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6, opacity: 0.75 } as const;

  const node = (item: CommentItem, depth: number): ReactNode => {
    const isLiked = liked.includes(item.id), count = (item.likes ?? 0) + (isLiked ? 1 : 0), kids = item.replies ?? [], hide = folded.includes(item.id);
    return (
      <li key={item.id} style={{ listStyle: "none", display: "grid", gridTemplateColumns: `${depth ? 30 : 38}px minmax(0, 1fr)`, columnGap: 12 }}>
        <Avatar name={item.author} src={item.avatar} size={depth ? 30 : 38} />
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}><strong style={{ fontSize: 14 }}>{item.author}</strong>{item.time && <span style={{ fontSize: 12, opacity: 0.55 }}>{item.time}</span>}</div>
          <p style={{ margin: "3px 0 0", fontSize: 14, lineHeight: 1.55, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{item.body}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 4 }}>
            {onLike && (
              <motion.button type="button" aria-pressed={isLiked} aria-label={`Like, ${count}`} onClick={() => { setLiked(isLiked ? liked.filter((x) => x !== item.id) : [...liked, item.id]); onLike(item.id, !isLiked); }} whileTap={reduce ? undefined : { scale: 0.9 }} transition={SPRING.pop} style={{ ...act, color: isLiked ? HEART : "inherit", opacity: isLiked ? 1 : 0.75 }}>
                <motion.span key={String(isLiked)} initial={isLiked && !reduce ? { scale: 0.4 } : false} animate={{ scale: 1 }} transition={SPRING.pop} style={{ display: "grid" }}><Icon name={isLiked ? "heartSolid" : "heart"} size={16} /></motion.span>
                {count > 0 && <span style={{ display: "inline-flex" }}><RollingNumber value={count} /></span>}
              </motion.button>
            )}
            {onReply && <button type="button" aria-expanded={replyTo === item.id} onClick={() => { setReplyTo(replyTo === item.id ? null : item.id); setDraft(""); }} style={act}>Reply</button>}
            {kids.length > 0 && (
              <button type="button" aria-expanded={!hide} onClick={() => setFolded(hide ? folded.filter((x) => x !== item.id) : [...folded, item.id])} style={act}>
                <motion.span animate={{ rotate: hide ? 0 : 180 }} transition={SPRING.settle} style={{ display: "grid" }}><Icon name="chevronDown" size={14} strokeWidth={2.2} /></motion.span>
                {hide ? `Show ${kids.length} ${kids.length === 1 ? "reply" : "replies"}` : "Hide replies"}
              </button>
            )}
          </div>
          <AnimatePresence initial={false}>
            {replyTo === item.id && onReply && (
              <motion.form key="composer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={spring} onSubmit={(e) => { e.preventDefault(); post(item.id); }} style={{ overflow: "hidden" }}>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 8, margin: "8px 0 4px", padding: 6, borderRadius: corner(20), background: FILL2, boxShadow: EDGE }}>
                  <textarea ref={area} autoFocus rows={1} value={draft} aria-label={`Reply to ${item.author}`} placeholder="Write a reply" onChange={(e) => { setDraft(e.target.value); e.target.style.height = "auto"; e.target.style.height = `${Math.min(140, e.target.scrollHeight)}px`; }}
                    onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); post(item.id); } if (e.key === "Escape") setReplyTo(null); }}
                    style={{ flex: 1, minWidth: 0, resize: "none", border: 0, outline: "none", background: "transparent", color: "inherit", font: "inherit", fontSize: 14, lineHeight: 1.45, padding: "8px 10px", maxHeight: 140 }} />
                  <motion.button type="submit" disabled={!draft.trim()} aria-label="Post reply" whileTap={{ scale: 0.9 }} transition={SPRING.pop} style={{ width: 36, height: 36, border: 0, borderRadius: corner(999), background: draft.trim() ? ACCENT : FILL3, color: draft.trim() ? ON_ACCENT : "inherit", cursor: draft.trim() ? "pointer" : "default", display: "grid", placeItems: "center", padding: 0, flex: "none", opacity: draft.trim() ? 1 : 0.5, transition: "background .2s, opacity .2s" }}><Icon name="arrowUp" size={18} strokeWidth={2.4} /></motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
          <AnimatePresence initial={false}>
            {kids.length > 0 && !hide && (
              <motion.ul key="kids" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={spring} style={{ margin: 0, padding: 0, overflow: "hidden" }}>
                <div style={{ position: "relative", display: "grid", gap: 18, paddingTop: 16, paddingLeft: 4 }}>
                  <span aria-hidden style={{ position: "absolute", left: -26, top: 4, bottom: 8, width: 2, borderRadius: 2, background: FILL3 }} />
                  {kids.map((k) => node(k, depth + 1))}
                </div>
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </li>
    );
  };
  return <section className={className} aria-label="Comments" style={{ width: "100%", maxWidth: 540, padding: 6 }}><ul style={{ margin: 0, padding: 0, display: "grid", gap: 24 }}>{comments.map((c) => node(c, 0))}</ul></section>;
}
