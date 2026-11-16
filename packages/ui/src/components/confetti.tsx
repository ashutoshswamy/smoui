import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export interface ConfettiProps {
  children: ReactNode;
  /** Pieces per burst. */
  count?: number;
  colors?: string[];
  onClick?: () => void;
  className?: string;
}

const COLORS = ["#ff4d6d", "#ff9f0a", "#ffd23f", "#34d17a", "#3ec9ff", "#c69bff"];

/** Button that throws flat confetti on press. Pieces fly out, tumble, then fall under gravity and fade. Nothing is shown with reduced motion. */
export function Confetti({ children, count = 26, colors = COLORS, onClick, className }: ConfettiProps) {
  const [bursts, setBursts] = useState<{ id: number; pieces: { dx: number; up: number; fall: number; rot: number; w: number; h: number; c: string; round: boolean; d: number }[] }[]>([]);
  const id = useRef(0);
  const reduce = useReducedMotion();

  const fire = () => {
    onClick?.();
    if (reduce) return;
    const pieces = Array.from({ length: count }, () => {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
      const v = 70 + Math.random() * 110;
      return {
        dx: Math.cos(a) * v, up: Math.sin(a) * v, fall: 90 + Math.random() * 90, rot: (Math.random() - 0.5) * 900,
        w: 5 + Math.random() * 5, h: 7 + Math.random() * 6, c: colors[Math.floor(Math.random() * colors.length)], round: Math.random() < 0.3, d: Math.random() * 0.05,
      };
    });
    const b = ++id.current;
    setBursts((all) => [...all, { id: b, pieces }]);
    setTimeout(() => setBursts((all) => all.filter((x) => x.id !== b)), 1500);
  };

  return (
    <motion.button type="button" className={className} onClick={fire} whileTap={{ scale: 0.95 }} transition={{ type: "spring", stiffness: 520, damping: 16 }} style={{ position: "relative", cursor: "pointer" }}>
      {children}
      {bursts.map((b) => (
        <span key={b.id} aria-hidden style={{ position: "absolute", left: "50%", top: "50%", pointerEvents: "none" }}>
          {b.pieces.map((p, i) => (
            <motion.i
              key={i}
              initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
              animate={{ x: p.dx, y: [0, p.up, p.up + p.fall], rotate: p.rot, opacity: [1, 1, 0] }}
              transition={{ duration: 1.2, delay: p.d, ease: "easeOut", y: { duration: 1.2, delay: p.d, times: [0, 0.35, 1], ease: ["easeOut", "easeIn"] }, opacity: { duration: 1.2, delay: p.d, times: [0, 0.7, 1] } }}
              style={{ position: "absolute", left: -p.w / 2, top: -p.h / 2, width: p.w, height: p.h, borderRadius: p.round ? 999 : 2, background: p.c }}
            />
          ))}
        </span>
      ))}
    </motion.button>
  );
}
