import { HoverCard } from "./hover-card";
import { Icon } from "./icon";
import { FILL3 } from "./tokens";

export interface CitationProps {
  /** The number shown in the marker. */
  n: number;
  title: string;
  /** Page address. The marker links to it. */
  href: string;
  /** Passage the claim rests on. */
  snippet?: string;
  className?: string;
}

/** An inline [1] marker for a claim. Rest on it (or tab to it) for the source title, address and the passage it came from; click to open the page. */
export function Citation({ n, title, href, snippet, className }: CitationProps) {
  const host = (() => { try { return new URL(href).hostname.replace(/^www\./, ""); } catch { return href; } })();
  return (
    <HoverCard
      width={300}
      side="top"
      content={
        <a href={href} target="_blank" rel="noreferrer" tabIndex={-1} style={{ display: "grid", gap: 6, color: "inherit", textDecoration: "none" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, opacity: 0.6 }}>{host}<Icon name="arrowRight" size={12} strokeWidth={2.2} /></span>
          <span style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.35 }}>{title}</span>
          {snippet && <span style={{ fontSize: 13, lineHeight: 1.5, opacity: 0.8 }}>{snippet}</span>}
        </a>
      }
    >
      <a href={href} target="_blank" rel="noreferrer" aria-label={`Source ${n}: ${title}`} className={className} style={{ display: "inline-grid", placeItems: "center", minWidth: 18, height: 18, padding: "0 5px", margin: "0 0 0 3px", lineHeight: 1, boxSizing: "border-box", borderRadius: 999, background: FILL3, color: "inherit", fontSize: 11, fontWeight: 700, fontVariantNumeric: "tabular-nums", textDecoration: "none", verticalAlign: "baseline", position: "relative", top: -2 }}>{n}</a>
    </HoverCard>
  );
}
