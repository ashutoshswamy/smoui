import type { ReactNode } from "react";
import { ACCENT, corner, EDGE, FILL2, INK, NEGATIVE, ON_ACCENT, ON_POSITIVE, POSITIVE, WARNING } from "./tokens";
import { Icon } from "./icon";
import type { IconName } from "./icons";
import { RollingNumber } from "./rolling-number";

type BadgeTone = "neutral" | "accent" | "positive" | "warning" | "negative";

export interface BadgeProps {
  /** Text, or a number: a number rolls to its new value when it changes. */
  children: ReactNode;
  tone?: BadgeTone;
  /** soft is a tint of the tone; solid is the tone itself. Neutral is always soft. Default soft. */
  variant?: "soft" | "solid";
  icon?: IconName;
  /** sm is 20px tall, md 24px. Default md. */
  size?: "sm" | "md";
  className?: string;
}

const COLOR: Record<Exclude<BadgeTone, "neutral">, string> = { accent: ACCENT, positive: POSITIVE, warning: WARNING, negative: NEGATIVE };
const ON: Record<Exclude<BadgeTone, "neutral">, string> = { accent: ON_ACCENT, positive: ON_POSITIVE, warning: ON_POSITIVE, negative: "#fff" };

/** A short status label. Soft badges tint their tone and keep the text readable on any background; solid ones are for the one thing that must be seen. */
export function Badge({ children, tone = "neutral", variant = "soft", icon, size = "md", className }: BadgeProps) {
  const h = size === "sm" ? 20 : 24;
  const c = tone === "neutral" ? null : COLOR[tone];
  const solid = variant === "solid" && c;
  const style = {
    display: "inline-flex", alignItems: "center", gap: 5, height: h, padding: size === "sm" ? "0 8px" : "0 10px", borderRadius: corner(999), fontSize: size === "sm" ? 11 : 12, fontWeight: 600, lineHeight: 1, whiteSpace: "nowrap",
    background: !c ? FILL2 : solid ? c : `color-mix(in srgb, ${c} 16%, transparent)`, boxShadow: EDGE,
    color: !c ? "inherit" : solid ? ON[tone as Exclude<BadgeTone, "neutral">] : `color-mix(in srgb, ${c} 62%, ${INK})`,
  } as const;
  return (
    <span className={className} style={style}>
      {icon && <Icon name={icon} size={size === "sm" ? 12 : 14} strokeWidth={2.2} />}
      {typeof children === "number" ? <RollingNumber value={children} /> : children}
    </span>
  );
}
