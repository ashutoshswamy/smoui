import { useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { ACCENT, corner, EDGE, FILL1, FILL3, RING, SPRING } from "./tokens";
import { useCorner } from "./style-provider";

export interface Track {
  id: string;
  title: string;
  artist: string;
  /** Seconds. */
  duration: number;
}

export interface TrackListProps {
  tracks: Track[];
  /** Id of the track that is loaded. */
  current?: string;
  playing?: boolean;
  /** A row was pressed. Pressing the loaded track should pause or resume it. */
  onSelect?: (id: string) => void;
  /** Accessible name. */
  label: string;
  className?: string;
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function Bars({ live }: { live: boolean }) {
  const reduce = useReducedMotion();
  return (
    <span aria-hidden style={{ display: "flex", alignItems: "flex-end", gap: 2, width: 16, height: 16, color: ACCENT }}>
      {[0.55, 1, 0.7].map((h, i) => (
        <motion.span key={i} initial={false} animate={live && !reduce ? { scaleY: [h, 0.25, h] } : { scaleY: 0.35 }} transition={live && !reduce ? { duration: 0.9 + i * 0.17, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }} style={{ flex: 1, height: "100%", borderRadius: 1.5, background: "currentColor", transformOrigin: "bottom" }} />
      ))}
    </span>
  );
}

/** Rows of tracks. The loaded one gets a highlight that glides to it and animated bars while it plays, hovering a row turns its number into a play arrow, and arrow keys move between rows. */
export function TrackList({ tracks, current, playing = false, onSelect, label, className }: TrackListProps) {
  const cornerOf = useCorner();
  const reduce = useReducedMotion();
  const id = useId();
  const [key, setKey] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const focusable = tracks.some((t) => t.id === current) ? current : tracks[0]?.id;

  return (
    <div role="list" aria-label={label} className={className} style={{ display: "grid", gap: 2, minWidth: 300, padding: 6, borderRadius: corner(22), background: FILL1, boxShadow: EDGE }}>
      {tracks.map((t, i) => {
        const on = t.id === current;
        return (
          <div role="listitem" key={t.id} style={{ display: "grid" }}>
            <button
              ref={(el) => { refs.current[i] = el; }}
              type="button"
              aria-current={on || undefined}
              aria-label={`${on && playing ? "Pause" : "Play"} ${t.title} by ${t.artist}`}
              tabIndex={t.id === focusable ? 0 : -1}
              onClick={() => onSelect?.(t.id)}
              onPointerEnter={() => setHover(t.id)}
              onPointerLeave={() => setHover(null)}
              onKeyDown={(e) => {
                const to = e.key === "ArrowDown" ? i + 1 : e.key === "ArrowUp" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tracks.length - 1 : -1;
                if (to >= 0 && to < tracks.length) { e.preventDefault(); refs.current[to]?.focus(); }
              }}
              onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setKey(t.id); }}
              onBlur={() => setKey(null)}
              style={{ position: "relative", display: "flex", alignItems: "center", gap: 14, minHeight: 56, padding: "8px 16px 8px 14px", border: 0, borderRadius: corner(16), background: "none", color: "inherit", font: "inherit", textAlign: "left", cursor: "pointer", boxShadow: RING(key === t.id) }}
            >
              {on && <motion.span layoutId={`${id}-hl`} aria-hidden transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(16), background: FILL3 }} />}
              <span style={{ position: "relative", display: "grid", placeItems: "center", width: 20, fontSize: 14, fontVariantNumeric: "tabular-nums", opacity: on ? 1 : 0.5 }}>
                {on ? (hover === t.id && playing ? <Icon name="pauseSolid" size={16} /> : <Bars live={playing} />) : hover === t.id || key === t.id ? <Icon name="playSolid" size={16} /> : i + 1}
              </span>
              <span style={{ position: "relative", display: "grid", flex: 1, minWidth: 0 }}>
                <span style={{ fontSize: 15, fontWeight: on ? 700 : 500, color: on ? ACCENT : undefined, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.title}</span>
                <span style={{ fontSize: 13, opacity: 0.6, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.artist}</span>
              </span>
              <span style={{ position: "relative", fontSize: 13, fontVariantNumeric: "tabular-nums", opacity: 0.6 }}>{clock(t.duration)}</span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
