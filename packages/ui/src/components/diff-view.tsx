import { useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL1, FILL2, INK, INVERSE, MONO, NEGATIVE, ON_INVERSE, POSITIVE, SPRING } from "./tokens";
import { useStretchTrack } from "./stretch";

export interface DiffViewProps {
  before: string;
  after: string;
  /** Names shown over the two sides in split mode. */
  beforeLabel?: string;
  afterLabel?: string;
  defaultMode?: "unified" | "split";
  className?: string;
}

type Row = { t: "same" | "del" | "add"; text: string; mark?: [number, number] };

/** Longest-common-subsequence line diff. Fine for hundreds of lines. */
function diff(a: string[], b: string[]): Row[] {
  const n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out: Row[] = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) { out.push({ t: "same", text: a[i] }); i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]) out.push({ t: "del", text: a[i++] });
    else out.push({ t: "add", text: b[j++] });
  }
  while (i < n) out.push({ t: "del", text: a[i++] });
  while (j < m) out.push({ t: "add", text: b[j++] });
  // inside a removed line followed by an added one, mark the part that actually changed
  for (let k = 0; k < out.length - 1; k++) {
    if (out[k].t === "del" && out[k + 1].t === "add") {
      const x = out[k].text, y = out[k + 1].text;
      let p = 0; while (p < x.length && p < y.length && x[p] === y[p]) p++;
      let s = 0; while (s < x.length - p && s < y.length - p && x[x.length - 1 - s] === y[y.length - 1 - s]) s++;
      out[k].mark = [p, x.length - s]; out[k + 1].mark = [p, y.length - s];
    }
  }
  return out;
}

const tint = (c: string, pct: number) => `color-mix(in srgb, ${c} ${pct}%, transparent)`;

function Line({ row, n, i, go }: { row: Row; n?: number; i: number; go: boolean }) {
  const reduce = useReducedMotion();
  const c = row.t === "add" ? POSITIVE : row.t === "del" ? NEGATIVE : undefined;
  const text = row.mark ? (
    <>{row.text.slice(0, row.mark[0])}<mark style={{ background: tint(c!, 32), color: "inherit", borderRadius: 3 }}>{row.text.slice(row.mark[0], row.mark[1])}</mark>{row.text.slice(row.mark[1])}</>
  ) : row.text || " ";
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, x: row.t === "same" ? 0 : row.t === "add" ? 10 : -10 }} animate={{ opacity: go ? 1 : 0, x: go ? 0 : 10 }}
      transition={{ ...SPRING.fade, delay: go ? Math.min(i, 18) * 0.03 : 0 }}
      style={{ display: "flex", background: c ? tint(c, 12) : "transparent", fontFamily: MONO, fontSize: 12.5, lineHeight: "22px" }}
    >
      <span aria-hidden style={{ width: 34, textAlign: "right", paddingRight: 8, opacity: 0.4, flexShrink: 0, fontVariantNumeric: "tabular-nums" }}>{n ?? ""}</span>
      <span aria-hidden style={{ width: 16, color: c, fontWeight: 700, flexShrink: 0 }}>{row.t === "add" ? "+" : row.t === "del" ? "−" : ""}</span>
      <span style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", flex: 1, paddingRight: 10 }}><span className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{row.t === "add" ? "Added: " : row.t === "del" ? "Removed: " : ""}</span>{text}</span>
    </motion.div>
  );
}

/** A line diff. Changed lines slide in from their side in a short cascade, the part of a line that really changed is marked, and a thumb switches between one column and two. */
export function DiffView({ before, after, beforeLabel = "Before", afterLabel = "After", defaultMode = "unified", className }: DiffViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [mode, setMode] = useState(defaultMode);
  const rows = useMemo(() => diff(before.split("\n"), after.split("\n")), [before, after]);
  const adds = rows.filter((r) => r.t === "add").length, dels = rows.filter((r) => r.t === "del").length;
  const track = useStretchTrack(mode === "unified" ? 0 : 1);

  let a = 0, b = 0;
  const numbered = rows.map((r) => ({ r, n: r.t === "add" ? ++b : r.t === "del" ? ++a : (++a, ++b) }));
  const left = numbered.filter((x) => x.r.t !== "add"), right = numbered.filter((x) => x.r.t !== "del");

  return (
    <div ref={ref} className={className} style={{ width: "100%", borderRadius: corner(22), background: FILL1, boxShadow: EDGE, overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px 10px 16px", background: FILL2 }}>
        <span style={{ fontSize: 13, fontVariantNumeric: "tabular-nums" }}><b style={{ color: POSITIVE }}>+{adds}</b> <b style={{ color: NEGATIVE }}>−{dels}</b></span>
        <div ref={track.container} role="group" aria-label="View" style={{ position: "relative", display: "flex", padding: 3, borderRadius: corner(999), background: FILL1, boxShadow: EDGE }}>
          <motion.span aria-hidden style={{ ...track.style, top: 3, bottom: 3, borderRadius: corner(999), background: INVERSE }} />
          {(["unified", "split"] as const).map((m, i) => (
            <button key={m} ref={track.item(i)} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} style={{ position: "relative", border: 0, background: "transparent", color: mode === m ? ON_INVERSE : INK, font: "inherit", fontSize: 12.5, fontWeight: 600, padding: "5px 12px", borderRadius: corner(999), cursor: "pointer", transition: "color .2s", textTransform: "capitalize" }}>{m}</button>
          ))}
        </div>
      </div>
      <div style={{ padding: "8px 0", overflowX: "auto" }}>
        {mode === "unified" ? (
          numbered.map((x, i) => <Line key={i} row={x.r} n={x.n} i={i} go={inView} />)
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
            <div><div style={{ fontSize: 11.5, opacity: 0.5, padding: "0 12px 4px" }}>{beforeLabel}</div>{left.map((x, i) => <Line key={i} row={x.r} n={x.n} i={i} go={inView} />)}</div>
            <div><div style={{ fontSize: 11.5, opacity: 0.5, padding: "0 12px 4px" }}>{afterLabel}</div>{right.map((x, i) => <Line key={i} row={x.r} n={x.n} i={i} go={inView} />)}</div>
          </div>
        )}
      </div>
    </div>
  );
}
