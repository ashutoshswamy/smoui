import { ICONS } from "./icons";
import { ACCENT, FILL3 } from "./tokens";

const STAR = ICONS.starSolid[0].d;

/** A read-only row of solid stars, filled to a fractional score. Internal: not exported from the package. */
export function Stars({ score, size = 16, max = 5, gap = 2, empty = FILL3 }: { score: number; size?: number; max?: number; gap?: number; empty?: string }) {
  const s = Math.max(0, Math.min(max, score));
  return (
    <span aria-hidden style={{ display: "inline-flex", gap }}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} style={{ position: "relative", display: "block", width: size, height: size }}>
          <svg width={size} height={size} viewBox="0 0 24 24" fill={empty} style={{ position: "absolute", inset: 0 }}><path d={STAR} /></svg>
          <svg width={size} height={size} viewBox="0 0 24 24" fill={ACCENT} style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${(1 - Math.max(0, Math.min(1, s - i))) * 100}% 0 0)` }}><path d={STAR} /></svg>
        </span>
      ))}
    </span>
  );
}
