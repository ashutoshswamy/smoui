import { useState } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Counter } from "./counter";
import { corner, EDGE, FILL3, INVERSE, NEGATIVE, ON_INVERSE, SPRING, SURFACE } from "./tokens";
import { colors, GRAIN, hash, mesh, PALETTES } from "./mesh";
import { Avatar } from "./avatar";

export interface ProfileStat {
  label: string;
  value: number;
}

export interface ProfileCardProps {
  name: string;
  role?: string;
  bio?: string;
  /** Photo URL. Without one, a grainy mesh avatar is generated from the name. */
  avatar?: string;
  /** 0-7, picks the mesh colors. Defaults to a hash of the name. */
  palette?: number;
  stats?: ProfileStat[];
  /** Controlled follow state. */
  following?: boolean;
  defaultFollowing?: boolean;
  /** Called with the new state. Return a promise and the card updates at once, then rolls back if it rejects. */
  onFollow?: (following: boolean) => void | Promise<unknown>;
  /** Banner image URL. Without one, the grainy mesh is used. */
  banner?: string;
  variant?: "banner" | "compact";
  className?: string;
}

const LAG = { stiffness: 120, damping: 17 };

const UNFOLLOW_BG = `color-mix(in srgb, ${NEGATIVE} 16%, transparent)`;
const UNFOLLOW_FG = `color-mix(in srgb, ${NEGATIVE} 70%, CanvasText)`;
const FACES = {
  follow: { text: "Follow", bg: INVERSE, fg: ON_INVERSE },
  following: { text: "Following", bg: FILL3, fg: "inherit" },
  unfollow: { text: "Unfollow", bg: UNFOLLOW_BG, fg: UNFOLLOW_FG },
} as const;

/** Each state is a complete face (fill and text together) and the faces crossfade, so the label never sits in the wrong colour mid-change. Following turns into Unfollow on hover or keyboard focus, but not straight after you press it. */
function FollowButton({ following, onClick, name, busy }: { following: boolean; onClick: () => void; name: string; busy: boolean }) {
  const reduce = useReducedMotion();
  const [over, setOver] = useState(false);
  const [armed, setArmed] = useState(true); // false right after a press, until the pointer or focus leaves
  const key = !following ? "follow" : over && armed ? "unfollow" : "following";
  const f = FACES[key];
  const leave = () => { setOver(false); setArmed(true); };
  return (
    <motion.button
      type="button"
      aria-pressed={following}
      aria-label={`Follow ${name}`}
      aria-busy={busy || undefined}
      onClick={() => { if (busy) return; setArmed(false); onClick(); }}
      onPointerEnter={(e) => e.pointerType !== "touch" && setOver(true)}
      onPointerLeave={leave}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && setOver(true)}
      onBlur={leave}
      whileTap={{ scale: 0.94 }}
      transition={SPRING.pop}
      style={{ position: "relative", width: 104, height: 38, border: 0, borderRadius: corner(999), overflow: "hidden", cursor: busy ? "progress" : "pointer", font: "inherit", fontSize: 14, fontWeight: 600, background: SURFACE, boxShadow: EDGE, color: "inherit", flexShrink: 0 }}
    >
      <AnimatePresence initial={false}>
        <motion.span
          key={key}
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -6 }}
          transition={{ y: SPRING.fade, opacity: { duration: 0.18 } }}
          style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", background: f.bg, color: f.fg }}
        >
          {f.text}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

/** Profile card with a grainy mesh banner that drifts with the pointer, rolling stats and a Follow button that morphs. */
export function ProfileCard({ name, role, bio, avatar, palette, stats = [], following: controlled, defaultFollowing = false, onFollow, banner, variant = "banner", className }: ProfileCardProps) {
  const [inner, setInner] = useState(defaultFollowing);
  const following = controlled ?? inner;
  const [busy, setBusy] = useState(false);
  const pal = palette ?? hash(name) % PALETTES;
  const reduce = useReducedMotion();
  const px = useSpring(useMotionValue(0), LAG);
  const py = useSpring(useMotionValue(0), LAG);
  const p0 = useTransform(px, (t) => 12 + t * 10);
  const p1 = useTransform(py, (t) => 10 + t * 10);
  const p2 = useTransform(px, (t) => 92 - t * 8);
  const p3 = useTransform(py, (t) => 8 - t * 8);
  const p4 = useTransform(px, (t) => 88 + t * 6);
  const p5 = useTransform(py, (t) => 96 + t * 6);
  const c = colors(pal);
  const m = mesh(pal);
  const bg = useMotionTemplate`${GRAIN}, radial-gradient(70% 70% at ${p0}% ${p1}%, ${c.l} 0, transparent 70%), radial-gradient(60% 60% at ${p2}% ${p3}%, ${c.p} 0, transparent 70%), radial-gradient(75% 75% at ${p4}% ${p5}%, ${c.b} 0, transparent 72%)`;
  const toggle = () => {
    const n = !following, was = following;
    setInner(n);
    // Optimistic: show the new state now, put the old one back if the request fails.
    const r = onFollow?.(n);
    if (r && typeof (r as Promise<unknown>).then === "function") {
      // One request at a time, so quick double presses cannot leave the card and the server disagreeing.
      setBusy(true);
      (r as Promise<unknown>).catch(() => setInner(was)).finally(() => setBusy(false));
    }
  };

  if (variant === "compact") {
    return (
      <article className={className} aria-label={name} style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, borderRadius: corner(22), background: SURFACE, boxShadow: EDGE, width: "100%", maxWidth: 360, boxSizing: "border-box" }}>
        <Avatar name={name} src={avatar} palette={pal} size={48} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ margin: 0, fontSize: 15, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{name}</p>
          {role && <p style={{ margin: 0, fontSize: 13, opacity: 0.6, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{role}</p>}
        </div>
        <FollowButton following={following} onClick={toggle} name={name} busy={busy} />
      </article>
    );
  }

  return (
    <motion.article
      className={className}
      aria-label={name}
      whileHover={reduce ? undefined : { y: -3 }}
      transition={SPRING.settle}
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set(((e.clientX - r.left) / r.width - 0.5) * 2);
        py.set(((e.clientY - r.top) / r.height - 0.5) * 2);
      }}
      onPointerLeave={() => { px.set(0); py.set(0); }}
      style={{ width: "100%", maxWidth: 320, padding: 8, borderRadius: corner(26), background: SURFACE, boxShadow: EDGE }}
    >
      <motion.div aria-hidden style={{ height: 104, borderRadius: corner(18), backgroundColor: m.backgroundColor, backgroundBlendMode: m.backgroundBlendMode, ...(banner ? { backgroundImage: `url(${banner})`, backgroundSize: "cover", backgroundPosition: "center" } : { backgroundImage: reduce ? m.backgroundImage : bg }) }} />
      <div style={{ padding: "0 12px 12px" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: -30 }}>
          <span style={{ borderRadius: corner(999), outline: `5px solid ${SURFACE}`, display: "block" }}>
            <Avatar name={name} src={avatar} palette={pal} size={64} />
          </span>
          <span style={{ display: "flex", marginBottom: -14 }}>
            <FollowButton following={following} onClick={toggle} name={name} busy={busy} />
          </span>
        </div>
        <h3 style={{ margin: "12px 0 0", fontSize: 18, fontWeight: 600, letterSpacing: "-0.015em", overflowWrap: "anywhere", textWrap: "balance" }}>{name}</h3>
        {role && <p style={{ margin: "2px 0 0", fontSize: 14, opacity: 0.6 }}>{role}</p>}
        {bio && <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.5, opacity: 0.8, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{bio}</p>}
        {stats.length > 0 && (
          <dl style={{ margin: "16px 0 0", display: "grid", gridTemplateColumns: `repeat(${stats.length}, 1fr)`, gap: 8 }}>
            {stats.map((s, i) => (
              <div key={s.label}>
                <dd style={{ margin: 0, fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em" }}>
                  <Counter to={s.value + (i === 0 && /follower/i.test(s.label) && following ? 1 : 0)} duration={0.8} />
                </dd>
                <dt style={{ fontSize: 12, opacity: 0.6 }}>{s.label}</dt>
              </div>
            ))}
          </dl>
        )}
      </div>
    </motion.article>
  );
}
