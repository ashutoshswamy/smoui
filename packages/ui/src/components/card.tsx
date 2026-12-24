import type { HTMLAttributes } from "react";
import { corner, EDGE, FILL1 } from "./tokens";

export type CardProps = HTMLAttributes<HTMLDivElement>;

/** A flat panel to put things in. Compose it from CardHeader, CardTitle, CardDescription, CardContent and CardFooter; every part takes native props. */
export function Card({ style, ...rest }: CardProps) {
  return <div {...rest} style={{ display: "flex", flexDirection: "column", gap: 20, padding: 20, borderRadius: corner(20), background: FILL1, boxShadow: EDGE, ...style }} />;
}

export function CardHeader({ style, ...rest }: CardProps) {
  return <div {...rest} style={{ display: "grid", gap: 4, ...style }} />;
}

export function CardTitle({ style, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 {...rest} style={{ margin: 0, fontSize: 17, fontWeight: 600, lineHeight: 1.3, letterSpacing: "-0.01em", ...style }} />;
}

export function CardDescription({ style, ...rest }: HTMLAttributes<HTMLParagraphElement>) {
  return <p {...rest} style={{ margin: 0, fontSize: 14, lineHeight: 1.5, opacity: 0.7, ...style }} />;
}

export function CardContent({ style, ...rest }: CardProps) {
  return <div {...rest} style={{ fontSize: 14, lineHeight: 1.55, ...style }} />;
}

export function CardFooter({ style, ...rest }: CardProps) {
  return <div {...rest} style={{ display: "flex", alignItems: "center", gap: 8, ...style }} />;
}
