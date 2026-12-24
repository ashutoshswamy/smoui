import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { corner, EDGE, HEART, SPRING, SURFACE } from "./tokens";
import { RollingNumber } from "./rolling-number";
import { ICONS } from "./icons";

export interface LikeButtonProps {
  /** Count without your like. */
  count: number;
  defaultLiked?: boolean;
  onChange?: (liked: boolean) => void;
  className?: string;
}

const PATH = ICONS.heart[0].d;
const DOTS = ["#ff4d6d", "#ff9f0a", "#ffd23f", "#34d17a", "#3ec9ff", "#c69bff", "#ff6ad5", "#ff4d6d"];

/** Heart that squashes and bounces, fills, and throws out a ring of dots. The count rolls by one. */
export function LikeButton({ count, defaultLiked = false, onChange, className }: LikeButtonProps) {
  const [liked, setLiked] = useState(defaultLiked);
  const [burst, setBurst] = useState(0);
  const reduce = useReducedMotion();
  const toggle = () => {
    const n = !liked;
    setLiked(n);
    if (n) setBurst((b) => b + 1);
    onChange?.(n);
  };

  return (
    <motion.button
      type="button"
      aria-pressed={liked}
      aria-label={liked ? "Unlike" : "Like"}
      className={className}
      onClick={toggle}
      whileTap={{ scale: 0.94 }}
      transition={SPRING.pop}
      style={{ display: "inline-flex", alignItems: "center", gap: 10, height: 56, padding: "0 20px 0 16px", border: 0, borderRadius: corner(999), background: SURFACE, boxShadow: EDGE, color: "inherit", cursor: "pointer", font: "inherit", fontSize: 17, fontWeight: 600, userSelect: "none", WebkitUserSelect: "none" }}
    >
      <span style={{ position: "relative", width: 26, height: 26 }}>
        {burst > 0 && !reduce && liked && (
          <span key={burst} aria-hidden style={{ position: "absolute", left: "50%", top: "50%" }}>
            {DOTS.map((c, i) => {
              const a = (i / DOTS.length) * Math.PI * 2 + 0.2;
              const r = 32 + (i % 2) * 6;
              return (
                <motion.i
                  key={i}
                  initial={{ x: Math.cos(a) * 10, y: Math.sin(a) * 10, opacity: 1, scale: 1 }}
                  animate={{ x: Math.cos(a) * r, y: Math.sin(a) * r, opacity: 0, scale: 0.3 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], opacity: { duration: 0.55, ease: "easeIn" } }}
                  style={{ position: "absolute", left: -3, top: -3, width: 6, height: 6, borderRadius: 999, background: c }}
                />
              );
            })}
          </span>
        )}
        <motion.svg
          key={liked ? `on${burst}` : "off"}
          viewBox="0 0 24 24" width="26" height="26" aria-hidden style={{ position: "absolute", inset: 0, overflow: "visible" }}
          initial={false}
          animate={reduce ? undefined : liked ? { scaleX: [0.6, 1], scaleY: [0.6, 1] } : { scale: [0.85, 1] }}
          transition={{ type: "spring", stiffness: 520, damping: 13 }}
        >
          <motion.path
            d={PATH} strokeWidth="1.9" strokeLinejoin="round"
            initial={false}
            animate={{ fill: liked ? HEART : "rgba(0,0,0,0)", stroke: liked ? HEART : "currentColor", strokeOpacity: liked ? 1 : 0.65 }}
            transition={{ duration: 0.2 }}
          />
        </motion.svg>
      </span>
      <RollingNumber value={count + (liked ? 1 : 0)} />
    </motion.button>
  );
}
