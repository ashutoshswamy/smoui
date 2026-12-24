import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import type { IconName } from "./icons";
import { ACCENT, corner, EDGE, FILL2, FILL3, NEGATIVE, RING, SPRING } from "./tokens";
import { useCorner } from "./style-provider";

export interface AttachmentChipProps {
  name: string;
  /** Bytes. */
  size?: number;
  /** MIME type, picks the icon. */
  type?: string;
  /** Image preview. Replaces the icon in the tile. */
  previewUrl?: string;
  status?: "uploading" | "done" | "error";
  /** 0 to 1 while uploading. */
  progress?: number;
  onRemove?: () => void;
  /** Shown as a Retry button when status is "error". */
  onRetry?: () => void;
  className?: string;
}

const bytes = (n: number) => (n < 1024 ? `${n} B` : n < 1048576 ? `${Math.round(n / 1024)} KB` : `${(n / 1048576).toFixed(1)} MB`);
const iconFor = (type = ""): IconName => (type.startsWith("image/") ? "photo" : type.includes("zip") || type.includes("folder") ? "folder" : "document");
const R = 19;
const C = 2 * Math.PI * R;

/** A file waiting to be sent. A ring fills around the tile while it uploads, a tick or a warning replaces it, a long name truncates with an ellipsis, and remove and retry sit inside the chip. */
export function AttachmentChip({ name, size, type, previewUrl, status = "done", progress = 0, onRemove, onRetry, className }: AttachmentChipProps) {
  const cornerOf = useCorner();
  const reduce = useReducedMotion();
  const [key, setKey] = useState<string | null>(null);
  const failed = status === "error";
  const uploading = status === "uploading";
  const pct = Math.round(Math.min(Math.max(progress, 0), 1) * 100);
  const kb = (k: string) => ({
    onFocus: (e: React.FocusEvent<HTMLButtonElement>) => { if (e.currentTarget.matches(":focus-visible")) setKey(k); },
    onBlur: () => setKey(null),
  });
  const btn = { display: "grid", placeItems: "center", height: 28, border: 0, borderRadius: corner(999), background: FILL3, color: "inherit", font: "inherit", cursor: "pointer", padding: 0 } as const;

  return (
    <motion.div
      layout={!reduce}
      initial={reduce ? false : { scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={reduce ? { duration: 0 } : SPRING.pop}
      className={className}
      style={{ display: "inline-flex", alignItems: "center", gap: 10, maxWidth: 300, minHeight: 52, padding: "6px 8px 6px 6px", borderRadius: cornerOf(18), background: FILL2, boxShadow: EDGE }}
    >
      <span style={{ position: "relative", display: "grid", placeItems: "center", width: 40, height: 40, flexShrink: 0, borderRadius: corner(13), background: FILL3, overflow: "hidden", color: failed ? NEGATIVE : "inherit" }}>
        {previewUrl && !failed ? <img src={previewUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: uploading ? 0.55 : 1, transition: "opacity .2s" }} /> : <Icon name={failed ? "exclamation" : iconFor(type)} size={20} />}
        {uploading && (
          <svg aria-hidden viewBox="0 0 44 44" width="40" height="40" style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}>
            <motion.circle cx="22" cy="22" r={R} fill="none" stroke={ACCENT} strokeWidth="3" strokeLinecap="round" strokeDasharray={C} initial={false} animate={{ strokeDashoffset: C * (1 - Math.max(progress, 0.02)) }} transition={reduce ? { duration: 0 } : SPRING.calm} />
          </svg>
        )}
      </span>
      <span style={{ display: "grid", gap: 1, minWidth: 0, flex: 1 }}>
        <span title={name} style={{ fontSize: 14, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{name}</span>
        <span aria-live="polite" style={{ fontSize: 12, fontVariantNumeric: "tabular-nums", color: failed ? NEGATIVE : undefined, opacity: failed ? 1 : 0.6 }}>
          {failed ? "Upload failed" : uploading ? `Uploading, ${pct}%` : size !== undefined ? bytes(size) : "Attached"}
        </span>
      </span>
      {failed && onRetry && (
        <motion.button type="button" onClick={onRetry} whileTap={{ scale: 0.94 }} transition={SPRING.pop} {...kb("retry")} style={{ ...btn, padding: "0 12px", fontSize: 13, fontWeight: 600, boxShadow: RING(key === "retry") }}>Retry</motion.button>
      )}
      {onRemove && (
        <motion.button type="button" aria-label={`Remove ${name}`} onClick={onRemove} whileTap={{ scale: 0.88 }} transition={SPRING.pop} {...kb("x")} style={{ ...btn, width: 28, boxShadow: RING(key === "x") }}><Icon name="xMark" size={14} strokeWidth={2.4} /></motion.button>
      )}
    </motion.div>
  );
}
