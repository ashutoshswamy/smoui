import type { SVGProps } from "react";
import { ICONS, type IconName } from "./icons";

/** The <path> elements of a Heroicon, for use inside your own <svg> or <motion.svg>. */
export function Paths({ name }: { name: IconName }) {
  return (
    <>
      {ICONS[name].map((p, i) => (
        <path key={i} d={p.d} {...("evenodd" in p ? { fillRule: "evenodd" as const, clipRule: "evenodd" as const } : {})} />
      ))}
    </>
  );
}

/** A Heroicon (MIT). Names ending in Solid are filled; the rest are stroked outlines. */
export function Icon({ name, size = 20, strokeWidth = 1.75, ...rest }: { name: IconName; size?: number; strokeWidth?: number } & Omit<SVGProps<SVGSVGElement>, "name">) {
  const solid = name.endsWith("Solid");
  return (
    <svg aria-hidden viewBox="0 0 24 24" width={size} height={size} fill={solid ? "currentColor" : "none"} stroke={solid ? "none" : "currentColor"} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...rest}>
      <Paths name={name} />
    </svg>
  );
}
