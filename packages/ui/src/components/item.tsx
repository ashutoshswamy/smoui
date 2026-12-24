import type { ReactNode } from "react";
import { useState } from "react";
import { corner, EDGE, FILL1, FILL2 } from "./tokens";

export interface ItemProps {
  title: ReactNode;
  description?: ReactNode;
  /** Leading icon, avatar or thumbnail. */
  media?: ReactNode;
  /** Trailing button, badge or switch. Sits outside the link or button, so it stays separately clickable. */
  action?: ReactNode;
  /** Makes the row a link. */
  href?: string;
  /** Makes the row a button. Ignored when href is set. */
  onClick?: () => void;
  className?: string;
}

/** The row most lists are made of: media, title, description and an action. Turns into a link or a button when you ask it to. */
export function Item({ title, description, media, action, href, onClick, className }: ItemProps) {
  const [hot, setHot] = useState(false);
  const live = href !== undefined || onClick !== undefined;
  const body = (
    <>
      {media && <span style={{ display: "grid", placeItems: "center", flexShrink: 0 }}>{media}</span>}
      <span style={{ display: "grid", gap: 2, minWidth: 0 }}>
        <span style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.35 }}>{title}</span>
        {description && <span style={{ fontSize: 13, lineHeight: 1.45, opacity: 0.7 }}>{description}</span>}
      </span>
    </>
  );
  const main = { display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 0, padding: 0, border: 0, outline: "none", background: "none", color: "inherit", font: "inherit", textAlign: "left", textDecoration: "none" } as const;
  const watch = {
    onFocus: (e: React.FocusEvent<HTMLElement>) => { if (e.target.matches(":focus-visible")) setHot(true); },
    onBlur: () => setHot(false),
  };
  return (
    <div className={className} onPointerEnter={() => setHot(true)} onPointerLeave={() => setHot(false)} style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", boxSizing: "border-box", padding: 12, borderRadius: corner(14), background: live && hot ? FILL2 : FILL1, boxShadow: EDGE, transition: "background .15s" }}>
      {href !== undefined ? <a href={href} onClick={onClick} {...watch} style={main}>{body}</a>
        : onClick ? <button type="button" onClick={onClick} {...watch} style={{ ...main, cursor: "pointer" }}>{body}</button>
        : <div style={main}>{body}</div>}
      {action && <div style={{ flexShrink: 0 }}>{action}</div>}
    </div>
  );
}
