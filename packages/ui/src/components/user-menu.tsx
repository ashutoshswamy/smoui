import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL2, FILL3, NEGATIVE, SPRING, SURFACE } from "./tokens";
import { Avatar } from "./avatar";

export interface UserMenuItem {
  id: string;
  label: string;
  /** Right-aligned hint, like a shortcut. */
  hint?: string;
  href?: string;
  onSelect?: () => void;
}
export interface UserMenuProps {
  name: string;
  email?: string;
  /** Photo URL. Without one, an avatar is generated from the name. */
  avatar?: string;
  items?: UserMenuItem[];
  /** Adds a red Sign out at the bottom. */
  onSignOut?: () => void;
  /** Open to the left of the trigger (default) or the right. */
  align?: "end" | "start";
  className?: string;
}

/** Signed-in account menu. The avatar opens a card that grows from its corner; arrows, Home and End move through the items, Escape or a click outside closes it and focus returns to the avatar. */
export function UserMenu({ name, email, avatar, items = [], onSignOut, align = "end", className }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const [hot, setHot] = useState<string | null>(null); // the row that is hovered or focused
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [place, setPlace] = useState({ dx: 0, up: false }); // keep the card inside the window: nudge sideways, flip above when there is no room below
  const reduce = useReducedMotion();
  const close = (back = true) => { setOpen(false); setHot(null); if (back) trigger.current?.focus(); };

  useLayoutEffect(() => {
    const c = card.current, t = trigger.current;
    if (!open || !c || !t) return;
    const r = t.getBoundingClientRect(), w = c.offsetWidth, h = c.offsetHeight, m = 8;
    const left = align === "end" ? r.right - w : r.left;
    const dx = left < m ? m - left : left + w > innerWidth - m ? innerWidth - m - (left + w) : 0;
    setPlace({ dx, up: r.bottom + 8 + h > innerHeight - m && r.top - 8 - h > m });
  }, [open, align]);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", away);
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus());
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const nav = (e: React.KeyboardEvent) => {
    const all = [...(root.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])];
    const i = all.indexOf(document.activeElement as HTMLElement);
    const to = e.key === "ArrowDown" ? (i + 1) % all.length : e.key === "ArrowUp" ? (i - 1 + all.length) % all.length : e.key === "Home" ? 0 : e.key === "End" ? all.length - 1 : -1;
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (to >= 0) { e.preventDefault(); all[to]?.focus(); }
    else if (e.key === "Tab") setOpen(false);
  };
  const row = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, width: "100%", boxSizing: "border-box", border: 0, background: "transparent", color: "inherit", font: "inherit", fontSize: 14, textAlign: "left", padding: "10px 12px", borderRadius: corner(12), cursor: "pointer", textDecoration: "none" } as const;

  return (
    <div ref={root} className={className} style={{ position: "relative", display: "inline-block", height: "fit-content" /* a stretching flex parent must not move the card away from the avatar */ }} onKeyDown={nav}>
      <motion.button ref={trigger} type="button" aria-haspopup="menu" aria-expanded={open} aria-label={`Account menu for ${name}`} onClick={() => setOpen((o) => !o)} whileTap={{ scale: 0.92 }} transition={SPRING.pop} style={{ display: "block", padding: 0, border: 0, background: "none", borderRadius: corner(999), cursor: "pointer" }}>
        <Avatar name={name} src={avatar} size={40} />
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={card}
            role="menu"
            aria-label="Account"
            initial={reduce ? false : { opacity: 0, scale: 0.92, filter: "blur(4px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.95, transition: { duration: 0.12 } }}
            transition={{ scale: SPRING.soft, opacity: { duration: 0.15 }, filter: { duration: 0.15 } }}
            style={{ position: "absolute", [place.up ? "bottom" : "top"]: "calc(100% + 8px)", [align === "end" ? "right" : "left"]: align === "end" ? -place.dx : place.dx, width: 264, maxWidth: "calc(100vw - 16px)", padding: 8, borderRadius: corner(22), background: SURFACE, boxShadow: EDGE, zIndex: 20, transformOrigin: `${place.up ? "bottom" : "top"} ${align === "end" ? "right" : "left"}` }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 12px 12px" }}>
              <Avatar name={name} src={avatar} size={36} />
              <div style={{ minWidth: 0 }}>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{name}</p>
                {email && <p style={{ margin: 0, fontSize: 13, opacity: 0.6, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{email}</p>}
              </div>
            </div>
            {items.map((it) => {
              const inner = <><span>{it.label}</span>{it.hint && <span style={{ fontSize: 12, opacity: 0.5 }}>{it.hint}</span>}</>;
              const pick = () => { it.onSelect?.(); close(false); };
              const hl = { onPointerEnter: (e: React.PointerEvent<HTMLElement>) => e.currentTarget.focus(), onFocus: () => setHot(it.id), onBlur: () => setHot(null) };
              const st = { ...row, background: hot === it.id ? FILL2 : "transparent", transition: "background-color .15s" };
              return it.href
                ? <a key={it.id} role="menuitem" href={it.href} tabIndex={-1} onClick={pick} style={st} {...hl}>{inner}</a>
                : <button key={it.id} role="menuitem" type="button" tabIndex={-1} onClick={pick} style={st} {...hl}>{inner}</button>;
            })}
            {onSignOut && (
              <>
                {items.length > 0 && <div aria-hidden style={{ height: 6 }} />}
                <button role="menuitem" type="button" tabIndex={-1} onClick={() => { onSignOut(); close(false); }} onPointerEnter={(e) => e.currentTarget.focus()} onFocus={() => setHot("out")} onBlur={() => setHot(null)} style={{ ...row, color: `color-mix(in srgb, ${NEGATIVE} 70%, CanvasText)`, background: hot === "out" ? FILL3 : FILL2, transition: "background-color .15s" }}>
                  Sign out
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
