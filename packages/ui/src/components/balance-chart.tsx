import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { NEGATIVE, POSITIVE, SPRING, FILL3 } from "./tokens";
import { SegmentedControl } from "./segmented-control";
import { money, useSpringText } from "./finance";
import { smooth, useWidth } from "./size";

export interface BalancePeriod {
  label: string;
  data: number[];
}

export interface BalanceChartProps {
  periods: BalancePeriod[];
  /** ISO currency code. */
  currency?: string;
  title?: string;
  height?: number;
  className?: string;
}

const N = 64; // every period is resampled to N points so the line morphs between them
const resample = (d: number[]) =>
  Array.from({ length: N }, (_, i) => {
    const t = (i * (d.length - 1)) / (N - 1), a = Math.floor(t), b = Math.min(d.length - 1, a + 1);
    return d[a] + (d[b] - d[a]) * (t - a);
  });

/** Balance over time. Switch the range and the line morphs; drag across it and the figure follows your finger with the change since the start. */
export function BalanceChart({ periods, currency = "USD", title = "Balance", height = 170, className }: BalanceChartProps) {
  const reduce = useReducedMotion();
  const [pi, setPi] = useState(0);
  const [idx, setIdx] = useState<number | null>(null);
  const [box, w] = useWidth<HTMLDivElement>();
  const s = useMemo(() => resample(periods[pi].data), [periods, pi]);

  const lo = Math.min(...s), hi = Math.max(...s), span = hi - lo || 1;
  const X = (i: number) => (i * w) / (N - 1);
  const Y = (v: number) => 10 + (1 - (v - lo) / span) * (height - 24);
  const line = smooth(s.map((v, i) => [X(i), Y(v)] as [number, number]), 4, height - 4);
  const area = `${line}L${w},${height}L0,${height}Z`;

  const v = idx === null ? s[N - 1] : s[idx];
  const diff = v - s[0], pct = (diff / s[0]) * 100;
  const c = s[N - 1] >= s[0] ? POSITIVE : NEGATIVE;
  const text = useSpringText(v, (n) => money(n, currency));
  const at = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    setIdx(Math.min(N - 1, Math.max(0, Math.round(((e.clientX - r.left) / r.width) * (N - 1)))));
  };
  // A new width redraws at once; only a new period morphs.
  const drawn = useRef(w);
  const spring = reduce || drawn.current !== w ? { duration: 0 } : SPRING.soft;
  useEffect(() => { drawn.current = w; }, [w]);

  return (
    <div className={className} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 16, width: "100%" }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: 14 }}>
        <div style={{ display: "grid", gap: 4 }}>
          <span style={{ fontSize: 14, opacity: 0.6 }}>{title}</span>
          <motion.span aria-live="off" style={{ fontSize: 40, fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums" }}>{text}</motion.span>
          <span style={{ fontSize: 14, fontWeight: 600, fontVariantNumeric: "tabular-nums", color: diff >= 0 ? POSITIVE : NEGATIVE, transition: "color .2s" }}>
            {diff >= 0 ? "+" : "−"}{money(Math.abs(diff), currency)} ({Math.abs(pct).toFixed(2)}%)
          </span>
        </div>
        <SegmentedControl label="Range" options={periods.map((p, i) => ({ value: String(i), label: p.label }))} value={String(pi)} onChange={(x) => { setPi(+x); setIdx(null); }} />
      </div>
      <div
        ref={box}
        role="img"
        aria-label={`${title} over ${periods[pi].label}: from ${money(s[0], currency)} to ${money(s[N - 1], currency)}`}
        onPointerMove={at}
        onPointerDown={at}
        onPointerLeave={() => setIdx(null)}
        style={{ position: "relative", height, touchAction: "pan-y", cursor: "crosshair", color: c, transition: "color .3s" }}
      >
        <svg width={w} height={height} style={{ display: "block", overflow: "visible" }} aria-hidden>
          <motion.path initial={false} animate={{ d: area }} transition={spring} fill="currentColor" opacity="0.1" />
          <motion.path initial={false} animate={{ d: line }} transition={spring} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {idx !== null && (
            <>
              <line x1={X(idx)} x2={X(idx)} y1={0} y2={height} stroke={FILL3} strokeWidth="1.5" />
              <motion.circle r="5.5" fill="currentColor" initial={false} animate={{ cx: X(idx), cy: Y(s[idx]) }} transition={SPRING.follow} />
            </>
          )}
        </svg>
      </div>
    </div>
  );
}
