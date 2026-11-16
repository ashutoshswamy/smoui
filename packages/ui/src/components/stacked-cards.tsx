import type { ReactNode } from "react";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SPRING } from "./tokens";

export interface StackedCardsProps {
  cards: ReactNode[];
  /** Pixels to drag before a card is sent to the back. */
  threshold?: number;
  className?: string;
  cardClassName?: string;
}

/** Drag the top card away and it slips to the back of the pile. Arrow keys work too. */
export function StackedCards({ cards, threshold = 90, className, cardClassName }: StackedCardsProps) {
  const [order, setOrder] = useState(() => cards.map((_, i) => i));
  const reduce = useReducedMotion();
  const next = () => setOrder(([first, ...rest]) => [...rest, first]);
  const prev = () => setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);

  return (
    <div
      className={className}
      role="group"
      aria-roledescription="card stack"
      aria-label={`Card ${order[0] + 1} of ${cards.length}`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next();
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") prev();
      }}
      style={{ position: "relative", touchAction: "pan-y" }}
    >
      {order.map((cardIndex, pos) => (
        <motion.div
          key={cardIndex}
          className={cardClassName}
          drag={pos === 0 && !reduce ? "x" : false}
          dragSnapToOrigin
          dragElastic={0.7}
          dragTransition={{ bounceStiffness: 280, bounceDamping: 22 }}
          onDragEnd={(_, info) => {
            if (Math.abs(info.offset.x) > threshold || Math.abs(info.velocity.x) > 600) next();
          }}
          onClick={pos === 0 && reduce ? next : undefined}
          initial={false}
          animate={{
            y: pos * 14,
            scale: 1 - pos * 0.05,
            rotate: pos === 0 ? 0 : (pos % 2 ? 1 : -1) * pos * 1.6,
            opacity: pos > 3 ? 0 : 1,
          }}
          whileDrag={{ scale: 1.03 }}
          transition={SPRING.soft}
          style={{
            position: pos === 0 ? "relative" : "absolute",
            inset: pos === 0 ? undefined : 0,
            zIndex: cards.length - pos,
            cursor: pos === 0 ? "grab" : "default",
            transformOrigin: "50% 100%",
          }}
        >
          {cards[cardIndex]}
        </motion.div>
      ))}
    </div>
  );
}
