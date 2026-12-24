import type { HTMLAttributes } from "react";
import { corner, FILL1 } from "./tokens";

export interface AspectRatioProps extends HTMLAttributes<HTMLDivElement> {
  /** Width divided by height. Default 16 / 9. */
  ratio?: number;
}

/** Holds a shape while its image, video or map loads, so the page never jumps. Give the child width and height of 100%. */
export function AspectRatio({ ratio = 16 / 9, style, ...rest }: AspectRatioProps) {
  return <div {...rest} style={{ position: "relative", width: "100%", aspectRatio: ratio, overflow: "hidden", borderRadius: corner(16), background: FILL1, ...style }} />;
}
