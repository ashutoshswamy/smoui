import type { ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useTransform } from "motion/react";
import { ACCENT, corner, EDGE, FILL1, FILL2, FILL3, INVERSE, NEGATIVE, ON_INVERSE, POSITIVE, SPRING, SURFACE } from "./tokens";
import { Icon } from "./icon";
import { Avatar } from "./avatar";
import { useStretch } from "./stretch";
import { useCorner } from "./style-provider";

type Tone = "good" | "bad" | "warn" | "info";
type Cell = string | number;

export interface TableColumn {
  key: string;
  label: string;
  /** `person` shows an avatar and the name, with the `subKey` field under it. `status` draws a pill. `number` aligns right in tabular figures. */
  type?: "text" | "number" | "person" | "status";
  /** For `person`: the field shown as a second line (an email or a role). */
  subKey?: string;
  /** For `status`: value to colour, e.g. { Active: "good", Late: "bad" }. Unlisted values stay neutral. */
  tones?: Record<string, Tone>;
  align?: "left" | "right";
  sortable?: boolean;
  /** CSS grid track, e.g. "1.5fr" or "90px". */
  width?: string;
}

export interface DataTableProps {
  columns: TableColumn[];
  /** Rows. A `detail` string, if present, opens under the row. */
  rows: Record<string, Cell>[];
  /** Field used as the row key. */
  rowKey?: string;
  selectable?: boolean;
  /** A search box that filters every text field. */
  searchable?: boolean;
  /** Rows per page. Omit to show everything. */
  pageSize?: number;
  density?: "comfortable" | "compact";
  /** Cap the height in px; the header stays and the rows scroll. */
  maxHeight?: number;
  /** Buttons for the selection bar, given the ids of the selected rows. */
  actions?: (selected: string[]) => ReactNode;
  emptyText?: string;
  caption?: string;
  className?: string;
}

const COLOR: Record<Tone, string> = { good: POSITIVE, bad: NEGATIVE, warn: "#c98a1b", info: ACCENT };

function Pill({ text, tone }: { text: string; tone?: Tone }) {
  const c = tone ? COLOR[tone] : null;
  return (
    <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: corner(999), fontSize: 12, fontWeight: 600, background: c ? `color-mix(in srgb, ${c} 16%, transparent)` : FILL2, boxShadow: EDGE, color: c ? `color-mix(in srgb, ${c} 72%, CanvasText)` : "inherit" }}>{text}</span>
  );
}

/** A data table in one flat surface. Search, sort, page and select; rows glide into their new order, one highlight stretches between rows, a selection bar replaces the toolbar, and rows open to detail. */
export function DataTable({ columns, rows, rowKey = "id", selectable = false, searchable = false, pageSize, density = "comfortable", maxHeight, actions, emptyText = "Nothing matches that.", caption = "Table", className }: DataTableProps) {
  const cornerOf = useCorner();
  const reduce = useReducedMotion();
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<{ key: string; dir: 1 | -1 } | null>(null);
  const [sel, setSel] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [hot, setHot] = useState(false);
  const els = useRef<Record<string, HTMLElement | null>>({});
  const hl = useStretch();
  const hlH = useTransform([hl.a, hl.b], ([a, b]: number[]) => b - a);
  const key = (r: Record<string, Cell>) => String(r[rowKey]);
  const anyDetail = rows.some((r) => typeof r.detail === "string");
  const rowH = density === "compact" ? 40 : 56;

  const found = useMemo(() => {
    const n = q.trim().toLowerCase();
    return n ? rows.filter((r) => Object.values(r).some((v) => String(v).toLowerCase().includes(n))) : rows;
  }, [rows, q]);
  const sorted = useMemo(() => {
    if (!sort) return found;
    return [...found].sort((a, b) => {
      const x = a[sort.key], y = b[sort.key];
      return (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), undefined, { numeric: true })) * sort.dir;
    });
  }, [found, sort]);
  const pages = pageSize ? Math.max(1, Math.ceil(sorted.length / pageSize)) : 1;
  const at = Math.min(page, pages - 1);
  const shown = pageSize ? sorted.slice(at * pageSize, at * pageSize + pageSize) : sorted;
  useEffect(() => setPage(0), [q, sort]);

  const tracks = `${selectable ? "28px " : ""}${columns.map((c) => c.width ?? "1fr").join(" ")}`;
  const allShown = shown.length > 0 && shown.every((r) => sel.has(key(r)));
  const point = (k: string) => {
    const el = els.current[k];
    if (!el) return;
    if (!hot) hl.reset();
    hl.to(el.offsetTop, el.offsetTop + el.offsetHeight);
    setHot(true);
  };

  const box = (on: boolean) => (
    <span aria-hidden style={{ display: "grid", placeItems: "center", width: 18, height: 18, borderRadius: corner(6), background: on ? INVERSE : FILL3, transition: "background-color .2s" }}>
      <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke={ON_INVERSE} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        <motion.path d="m4.5 12.75 6 6 9-13.5" initial={false} animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={{ duration: reduce ? 0 : 0.2 }} />
      </svg>
    </span>
  );
  const cell = (c: TableColumn, r: Record<string, Cell>) => {
    const v = r[c.key];
    if (c.type === "person") {
      return (
        <span style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
          <Avatar name={String(v)} size={density === "compact" ? 26 : 34} />
          <span style={{ minWidth: 0 }}>
            <span style={{ display: "block", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{String(v)}</span>
            {c.subKey && density !== "compact" && <span style={{ display: "block", fontSize: 13, opacity: 0.6, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{String(r[c.subKey] ?? "")}</span>}
          </span>
        </span>
      );
    }
    if (c.type === "status") return <Pill text={String(v)} tone={c.tones?.[String(v)]} />;
    return <span style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{String(v ?? "")}</span>;
  };
  const right = (c: TableColumn) => (c.align ?? (c.type === "number" ? "right" : "left")) === "right";

  const live = [...sel].filter((id) => rows.some((r) => key(r) === id)); // rows removed from outside drop out of the selection
  const picked = live.length;
  const btn = { border: 0, borderRadius: corner(999), background: FILL2, boxShadow: EDGE, color: "inherit", font: "inherit", fontSize: 13, fontWeight: 600, padding: "7px 14px", cursor: "pointer" } as const;

  return (
    <div className={className} role="table" aria-label={caption} aria-rowcount={sorted.length} style={{ width: "100%", borderRadius: corner(28), background: FILL1, boxShadow: EDGE, padding: 10, fontSize: 14 }}>
      {/* toolbar: search, or the selection bar when rows are picked */}
      {(searchable || selectable) && (
        <div style={{ position: "relative", minHeight: 48, marginBottom: 6 }}>
          <AnimatePresence mode="popLayout" initial={false}>
            {picked > 0 ? (
              <motion.div key="sel" initial={reduce ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -8 }} transition={SPRING.soft} style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 48, padding: "0 6px 0 14px", borderRadius: corner(18), background: INVERSE, color: ON_INVERSE }}>
                <span role="status" style={{ flex: 1, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{picked} selected</span>
                {actions?.(live)}
                <button type="button" onClick={() => setSel(new Set())} style={{ ...btn, background: "color-mix(in srgb, currentColor 16%, transparent)", color: "inherit" }}>Clear</button>
              </motion.div>
            ) : searchable ? (
              <motion.label key="find" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: 8 }} transition={SPRING.soft} style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 48, padding: "0 16px", borderRadius: corner(18), background: FILL2, boxShadow: EDGE }}>
                <Icon name="search" size={16} strokeWidth={2} />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search rows" style={{ flex: 1, minWidth: 0, border: 0, outline: "none", background: "transparent", color: "inherit", font: "inherit" }} />
                {q && <button type="button" aria-label="Clear search" onClick={() => setQ("")} style={{ border: 0, background: "none", color: "inherit", cursor: "pointer", display: "grid", opacity: 0.6, padding: 0 }}><Icon name="xMark" size={16} strokeWidth={2.2} /></button>}
              </motion.label>
            ) : <span key="none" style={{ display: "block", minHeight: 48 }} />}
          </AnimatePresence>
        </div>
      )}

      <div style={{ overflowX: "auto", overflowY: maxHeight ? "auto" : "visible", maxHeight }}>
        <div style={{ minWidth: 520 }}>
          <div role="row" style={{ position: maxHeight ? "sticky" : "static", top: 0, zIndex: 2, display: "grid", gridTemplateColumns: tracks, alignItems: "center", gap: 12, padding: "10px 16px", ...(maxHeight ? { background: SURFACE, boxShadow: EDGE, borderRadius: corner(18) } : null) }}>
            {selectable && (
              <button type="button" role="checkbox" aria-checked={allShown} aria-label="Select all rows on this page" onClick={() => setSel((s) => { const n = new Set(s); shown.forEach((r) => (allShown ? n.delete(key(r)) : n.add(key(r)))); return n; })} style={{ border: 0, background: "none", padding: 0, cursor: "pointer", display: "grid" }}>{box(allShown)}</button>
            )}
            {columns.map((c) => {
              const on = sort?.key === c.key;
              const label = <span style={{ fontSize: 13, fontWeight: 600, opacity: on ? 1 : 0.6 }}>{c.label}</span>;
              return (
                <span key={c.key} role="columnheader" aria-sort={on ? (sort!.dir === 1 ? "ascending" : "descending") : "none"} style={{ textAlign: right(c) ? "right" : "left" }}>
                  {c.sortable ? (
                    <button type="button" onClick={() => setSort(on && sort!.dir === -1 ? null : { key: c.key, dir: on ? -1 : 1 })} style={{ display: "inline-flex", alignItems: "center", gap: 4, border: 0, background: "none", color: "inherit", font: "inherit", cursor: "pointer", padding: 0 }}>
                      {label}
                      <motion.span animate={{ rotate: on && sort!.dir === -1 ? 180 : 0, opacity: on ? 1 : 0.4 }} transition={SPRING.pop} style={{ display: "grid" }}><Icon name={on ? "chevronDown" : "chevronUpDown"} size={14} strokeWidth={2.2} /></motion.span>
                    </button>
                  ) : label}
                  {anyDetail && c === columns[columns.length - 1] && <span aria-hidden style={{ display: "inline-block", width: 24 }} />}
                </span>
              );
            })}
          </div>

          <div style={{ position: "relative" }} onPointerLeave={() => setHot(false)}>
            <motion.span aria-hidden initial={false} animate={{ opacity: hot ? 1 : 0 }} transition={{ duration: 0.15 }} style={{ position: "absolute", left: 0, right: 0, top: 0, borderRadius: corner(18), background: FILL2, pointerEvents: "none", y: hl.a, height: hlH }} />
            {shown.map((r) => {
              const k = key(r), isOpen = open === k, on = sel.has(k), detail = typeof r.detail === "string" ? r.detail : null;
              return (
                <motion.div key={k} layout={!reduce} transition={reduce ? { duration: 0 } : SPRING.soft} role="row" aria-selected={selectable ? on : undefined} ref={(el) => { els.current[k] = el; }} onPointerEnter={() => point(k)} onFocus={() => point(k)} style={{ position: "relative", borderRadius: cornerOf(18) }}>
                  <div style={{ display: "grid", gridTemplateColumns: tracks, alignItems: "center", gap: 12, padding: "0 16px", minHeight: rowH }}>
                    {selectable && (
                      <button type="button" role="checkbox" aria-checked={on} aria-label={`Select ${String(r[columns[0].key])}`} onClick={() => setSel((s) => { const n = new Set(s); if (n.has(k)) n.delete(k); else n.add(k); return n; })} style={{ border: 0, background: "none", padding: 0, cursor: "pointer", display: "grid" }}>{box(on)}</button>
                    )}
                    {columns.map((c, i) => (
                      <span key={c.key} role="cell" style={{ display: "flex", alignItems: "center", justifyContent: right(c) ? "flex-end" : "flex-start", gap: 8, minWidth: 0 }}>
                        {cell(c, r)}
                        {anyDetail && !detail && i === columns.length - 1 && <span aria-hidden style={{ width: 24 }} />}
                        {detail && i === columns.length - 1 && (
                          <button type="button" aria-expanded={isOpen} aria-label={`${isOpen ? "Hide" : "Show"} details for ${String(r[columns[0].key])}`} onClick={() => setOpen(isOpen ? null : k)} style={{ border: 0, background: "none", color: "inherit", cursor: "pointer", display: "grid", padding: 4, marginRight: -4, opacity: 0.55 }}>
                            <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={SPRING.pop} style={{ display: "grid" }}><Icon name="chevronDown" size={16} strokeWidth={2.2} /></motion.span>
                          </button>
                        )}
                      </span>
                    ))}
                  </div>
                  <AnimatePresence initial={false}>
                    {isOpen && detail && (
                      <motion.div initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduce ? undefined : { height: 0, opacity: 0 }} transition={{ height: SPRING.calm, opacity: { duration: 0.2 } }} style={{ overflow: "hidden" }}>
                        <p style={{ margin: 0, padding: "0 16px 16px", fontSize: 14, lineHeight: 1.55, opacity: 0.7, paddingLeft: selectable ? 56 : 16 }}>{detail}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
            {shown.length === 0 && <p role="row" style={{ margin: 0, padding: "36px 16px", textAlign: "center", opacity: 0.55 }}>{emptyText}</p>}
          </div>
        </div>
      </div>

      {pageSize && sorted.length > pageSize && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "12px 6px 4px 16px", fontSize: 13 }}>
          <span aria-live="polite" style={{ opacity: 0.65, fontVariantNumeric: "tabular-nums" }}>{at * pageSize + 1}-{Math.min(sorted.length, (at + 1) * pageSize)} of {sorted.length}</span>
          <span style={{ display: "flex", gap: 6 }}>
            <button type="button" onClick={() => setPage(at - 1)} disabled={at === 0} aria-label="Previous page" style={{ ...btn, display: "grid", placeItems: "center", padding: "7px 10px", opacity: at === 0 ? 0.35 : 1, cursor: at === 0 ? "default" : "pointer" }}><Icon name="chevronLeft" size={16} strokeWidth={2.2} /></button>
            <button type="button" onClick={() => setPage(at + 1)} disabled={at >= pages - 1} aria-label="Next page" style={{ ...btn, display: "grid", placeItems: "center", padding: "7px 10px", opacity: at >= pages - 1 ? 0.35 : 1, cursor: at >= pages - 1 ? "default" : "pointer" }}><Icon name="chevronRight" size={16} strokeWidth={2.2} /></button>
          </span>
        </div>
      )}
    </div>
  );
}
