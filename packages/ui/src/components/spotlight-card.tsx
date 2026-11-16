import type { CSSProperties, ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

export interface SpotlightCardProps {
  children: ReactNode;
  /** Spotlight radius in px. */
  size?: number;
  /** Any CSS color. */
  color?: string;
  /** A texture that exists only where the light falls, so the surface looks like it has a grain you can only find by searching. */
  pattern?: "none" | "dots" | "grid";
  className?: string;
}

const PATTERNS: Record<"dots" | "grid", CSSProperties> = {
  dots: { backgroundImage: "radial-gradient(currentColor 1.1px, transparent 1.6px)", backgroundSize: "18px 18px" },
  grid: { backgroundImage: "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)", backgroundSize: "24px 24px" },
};

/** Soft light that trails the cursor like a drop of water, and fades in and out on a spring. Optionally reveals a dot or grid texture under the light. The light is clipped to the card; its content, shadows and focus rings are not. */
export function SpotlightCard({
  children,
  size = 240,
  color = "color-mix(in srgb, currentColor 14%, transparent)",
  pattern = "none",
  className,
}: SpotlightCardProps) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  // Reduced motion: the light sits exactly under the pointer, with no trailing and no fade.
  const trail = reduce ? { duration: 0 } : { stiffness: 180, damping: 17 };
  const x = useSpring(mx, trail);
  const y = useSpring(my, trail);
  const on = useSpring(0, reduce ? { duration: 0 } : { stiffness: 260, damping: 30 });
  const bg = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, ${color}, transparent 80%)`;
  const grain = useTransform(on, (v) => v * 0.45);
  const mask = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, #000, transparent 75%)`;

  const aim = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <div
      className={className}
      style={{ position: "relative", isolation: "isolate" }}
      onPointerEnter={(e) => {
        if (e.pointerType === "touch") return; // a tap would leave the light stuck on
        aim(e);
        x.jump(mx.get());
        y.jump(my.get());
        on.set(1);
      }}
      onPointerMove={(e) => e.pointerType !== "touch" && aim(e)}
      onPointerLeave={() => on.set(0)}
    >
      {/* Only this layer clips, to the card's own corners, so nothing inside the card is cropped. It sits behind the content (z-index -1 inside the card's own stacking context), so your children lay out directly in the card: `flex`, `grid` and `gap` on the className just work. */}
      <div aria-hidden style={{ position: "absolute", inset: 0, zIndex: -1, borderRadius: "inherit", overflow: "hidden", pointerEvents: "none" }}>
        <motion.div style={{ position: "absolute", inset: 0, background: bg, opacity: on }} />
        {pattern !== "none" && (
          <motion.div style={{ position: "absolute", inset: 0, ...PATTERNS[pattern], opacity: grain, maskImage: mask, WebkitMaskImage: mask }} />
        )}
      </div>
      {children}
    </div>
  );
}
