import { useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { FILL2, FILL3, NEGATIVE, POSITIVE, SPRING } from "./tokens";
import { money } from "./finance";
import { useWidth } from "./size";

export interface Candle {
  label: string;
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface CandlestickChartProps {
  data: Candle[];
  /** ISO currency code. */
  currency?: string;
  height?: number;
  label?: string;
  className?: string;
}

const PR = 56, PY = 14; // room for the price scale on the right

/** Candles that grow from their middle when scrolled into view. Point at one: the rest dim and a readout gives open, high, low and close. */
export function CandlestickChart({ data, currency = "USD", height = 240, label = "Price", className }: CandlestickChartProps) {
  const [box, w] = useWidth<HTMLDivElement>();
  const inView = useInView(box, { once: true });
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState<number | null>(null);
  const n = data.length;
  const lo = Math.min(...data.map((d) => d.low)), hi = Math.max(...data.map((d) => d.high)), span = hi - lo || 1;
  const pad = span * 0.08;
  const Y = (v: number) => PY + (1 - (v - (lo - pad)) / (span + 2 * pad)) * (height - 2 * PY);
  const step = (w - PR) / n, cw = Math.max(3, Math.min(20, step * 0.58));
  const ticks = [0, 1, 2, 3].map((k) => lo - pad + ((span + 2 * pad) * k) / 3);
  const d = idx === null ? null : data[idx];
  const at = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    setIdx(Math.min(n - 1, Math.max(0, Math.floor((e.clientX - r.left) / step))));
  };
  const cell = (k: string, v: number) => <span key={k} style={{ display: "inline-flex", gap: 5 }}><span style={{ opacity: 0.55 }}>{k}</span><b style={{ fontWeight: 600 }}>{money(v, currency)}</b></span>;

  return (
    <div ref={box} className={className} role="img" aria-label={`${label}: ${n} candles from ${money(data[0].open, currency)} to ${money(data[n - 1].close, currency)}`} style={{ width: "100%" }}>
      <div style={{ minHeight: 24, marginBottom: 10, display: "flex", flexWrap: "wrap", gap: "4px 16px", fontSize: 13, fontVariantNumeric: "tabular-nums" }} aria-hidden>
        {d ? <>
          <span style={{ fontWeight: 600 }}>{d.label}</span>
          {cell("O", d.open)}{cell("H", d.high)}{cell("L", d.low)}{cell("C", d.close)}
        </> : <span style={{ opacity: 0.5 }}>Point at a candle</span>}
      </div>
      <div style={{ touchAction: "pan-y", cursor: "crosshair" }} onPointerMove={at} onPointerDown={at} onPointerLeave={() => setIdx(null)}>
        <svg width={w} height={height} style={{ display: "block" }} aria-hidden>
          {ticks.map((t, k) => (
            <g key={k}>
              <line x1={0} x2={w - PR + 8} y1={Y(t)} y2={Y(t)} stroke={FILL2} strokeWidth="1" />
              <text x={w - PR + 16} y={Y(t) + 4} fontSize="11" fill="currentColor" opacity="0.5" style={{ fontVariantNumeric: "tabular-nums" }}>{money(t, currency, 0)}</text>
            </g>
          ))}
          {idx !== null && <rect x={idx * step} y={0} width={step} height={height} fill={FILL3} opacity="0.5" rx="6" />}
          {data.map((c, i) => {
            const up = c.close >= c.open, col = up ? POSITIVE : NEGATIVE;
            const x = i * step + step / 2, top = Y(Math.max(c.open, c.close)), bot = Y(Math.min(c.open, c.close));
            return (
              <motion.g
                key={i}
                initial={reduce ? false : { scaleY: 0 }}
                animate={{ scaleY: inView || reduce ? 1 : 0, opacity: idx === null || idx === i ? 1 : 0.35 }}
                transition={{ scaleY: { ...SPRING.soft, delay: reduce ? 0 : i * 0.025 }, opacity: { duration: 0.15 } }}
                style={{ transformOrigin: `${x}px ${(top + bot) / 2}px`, fill: col }}
              >
                <rect x={x - 1} y={Y(c.high)} width={2} height={Math.max(1, Y(c.low) - Y(c.high))} rx="1" />
                <rect x={x - cw / 2} y={top} width={cw} height={Math.max(2, bot - top)} rx={Math.min(3, cw / 2)} />
              </motion.g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
