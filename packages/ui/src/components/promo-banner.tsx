import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { ACCENT, corner, INVERSE, LIFT, ON_ACCENT, ON_INVERSE, SPRING } from "./tokens";
import { useWidth } from "./size";

export interface PromoBannerProps {
  title: string;
  /** One supporting line under the title. */
  description?: string;
  /** A code to copy. Shown as a chip that confirms the copy. */
  code?: string;
  /** ISO date the offer ends. */
  endsAt?: string;
  /** Alternative to `endsAt`: counts down this many ms from when the banner mounts. Good for demos. */
  durationMs?: number;
  cta?: string;
  href?: string;
  dismissible?: boolean;
  className?: string;
}

const soft = (pct: number) => `color-mix(in srgb, ${ON_ACCENT} ${pct}%, transparent)`;

function Unit({ value, label }: { value: number; label: string }) {
  const t = String(value).padStart(2, "0");
  return (
    <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <span style={{ position: "relative", display: "inline-grid", placeItems: "center", width: 54, height: 58, borderRadius: corner(16), background: soft(18), overflow: "hidden", fontVariantNumeric: "tabular-nums", fontWeight: 700, fontSize: 28, letterSpacing: "-0.02em" }}>
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span key={t} initial={{ y: "70%", opacity: 0, filter: "blur(4px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} exit={{ y: "-70%", opacity: 0, filter: "blur(4px)" }} transition={{ ...SPRING.fade, filter: { duration: 0.15 } }} style={{ gridArea: "1 / 1" }}>{t}</motion.span>
        </AnimatePresence>
      </span>
      <span style={{ fontSize: 12, opacity: 0.75 }}>{label}</span>
    </span>
  );
}

/** A coupon-style offer. Big rolling digits count down, a bar drains with the time left, the code copies with a confirmation, and dismissing collapses it on a spring. */
export function PromoBanner({ title, description, code, endsAt, durationMs = 6 * 3600_000 + 24 * 60_000, cta = "Claim offer", href = "#", dismissible = true, className }: PromoBannerProps) {
  const reduce = useReducedMotion();
  const [box, w] = useWidth<HTMLDivElement>(640);
  const wide = w >= 560;
  const [end] = useState(() => (endsAt ? new Date(endsAt).getTime() : Date.now() + durationMs));
  const [now, setNow] = useState(() => Date.now());
  const total = useRef(Math.max(1, end - Date.now()));
  const [shown, setShown] = useState(true);
  const [copied, setCopied] = useState(false);
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  useEffect(() => { if (!copied) return; const t = setTimeout(() => setCopied(false), 1600); return () => clearTimeout(t); }, [copied]);

  const left = Math.max(0, Math.floor((end - now) / 1000));
  const over = left === 0;
  const d = Math.floor(left / 86400), h = Math.floor((left % 86400) / 3600), m = Math.floor((left % 3600) / 60), s = left % 60;
  const copy = () => { try { navigator.clipboard?.writeText(code ?? ""); } catch {} setCopied(true); };
  const notch = { position: "absolute", width: 26, height: 26, borderRadius: 999, background: "var(--smoui-ring, Canvas)" } as const;

  return (
    <AnimatePresence initial={false}>
      {shown && (
        <motion.div
          ref={box}
          className={className}
          role="region"
          aria-label="Promotion"
          initial={{ height: "auto", opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
          transition={reduce ? { duration: 0 } : { height: SPRING.calm, opacity: { duration: 0.2 } }}
          style={{ overflow: "hidden", width: "100%" }}
        >
          <div style={{ position: "relative", display: "flex", flexDirection: wide ? "row" : "column", alignItems: "stretch", borderRadius: corner(32), background: ACCENT, color: ON_ACCENT, overflow: "hidden" }}>
            {!reduce && <motion.span aria-hidden initial={{ x: "-130%" }} animate={{ x: "260%" }} transition={{ duration: 1.6, ease: "easeInOut", repeat: Infinity, repeatDelay: 4.5 }} style={{ position: "absolute", inset: "-20% auto -20% 0", width: "38%", transform: "skewX(-18deg)", background: soft(14), pointerEvents: "none" }} />}

            <div style={{ position: "relative", flex: 1, minWidth: 0, display: "grid", alignContent: "center", gap: 10, padding: wide ? "26px 28px 26px 30px" : "24px 24px 22px" }}>
              <span style={{ justifySelf: "start", display: "inline-flex", alignItems: "center", gap: 6, height: 26, padding: "0 12px 0 9px", borderRadius: corner(999), background: soft(18), fontSize: 13, fontWeight: 600 }}>
                <Icon name="bolt" size={14} />{over ? "Offer ended" : "Limited offer"}
              </span>
              <strong style={{ fontSize: wide ? 26 : 22, lineHeight: 1.15, letterSpacing: "-0.02em", paddingRight: dismissible && !wide ? 32 : 0 }}>{title}</strong>
              {description && <span style={{ fontSize: 15, opacity: 0.8, maxWidth: "46ch" }}>{description}</span>}
              {code && (
                <motion.button type="button" onClick={copy} whileTap={{ scale: 0.96 }} transition={SPRING.pop} aria-label={`Copy code ${code}`} style={{ justifySelf: "start", display: "inline-flex", alignItems: "center", gap: 10, height: 38, padding: "0 14px", border: 0, borderRadius: corner(12), background: soft(16), color: "inherit", font: "inherit", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
                  <span style={{ letterSpacing: "0.12em", fontVariantNumeric: "tabular-nums" }}>{code}</span>
                  <span aria-live="polite" style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12.5, opacity: 0.85 }}>
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span key={copied ? "y" : "n"} initial={reduce ? false : { scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={SPRING.pop} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                        <Icon name={copied ? "check" : "copy"} size={15} />{copied ? "Copied" : "Copy"}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </motion.button>
              )}
            </div>

            {/* the seam: a ticket tear with a notch at each end */}
            <div aria-hidden style={{ position: "relative", flexShrink: 0, ...(wide ? { width: 0, alignSelf: "stretch" } : { height: 0, width: "100%" }) }}>
              <span style={{ ...notch, ...(wide ? { left: -13, top: -13 } : { left: -13, top: -13 }) }} />
              <span style={{ ...notch, ...(wide ? { left: -13, bottom: -13 } : { right: -13, top: -13 }) }} />
              <span style={{ position: "absolute", ...(wide ? { left: -1, top: 18, bottom: 18, width: 0, borderLeft: `2px dotted ${soft(35)}` } : { left: 18, right: 18, top: -1, height: 0, borderTop: `2px dotted ${soft(35)}` }) }} />
            </div>

            <div style={{ position: "relative", display: "grid", justifyItems: wide ? "center" : "start", alignContent: "center", gap: 18, padding: wide ? `${dismissible ? 48 : 26}px 30px 26px` : "22px 24px 26px" }}>
              <span role="timer" aria-label={over ? "Offer ended" : `${d} days ${h} hours ${m} minutes ${s} seconds left`} style={{ display: "flex", gap: 8, alignItems: "flex-start", opacity: over ? 0.5 : 1 }}>
                {d > 0 && <Unit value={d} label="days" />}<Unit value={h} label="hours" /><Unit value={m} label="mins" /><Unit value={s} label="secs" />
              </span>
              <motion.a
                href={over ? undefined : href}
                aria-disabled={over || undefined}
                whileHover={over ? undefined : "go"}
                whileTap={over ? undefined : { scale: 0.96 }}
                transition={SPRING.pop}
                style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, height: 46, padding: "0 22px", borderRadius: corner(999), background: INVERSE, boxShadow: LIFT, color: ON_INVERSE, fontSize: 15, fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap", width: wide ? "100%" : "auto", opacity: over ? 0.5 : 1, pointerEvents: over ? "none" : "auto" }}
              >
                {cta}
                <motion.span variants={{ go: { x: 4 } }} transition={SPRING.pop} style={{ display: "grid" }}><Icon name="arrowRight" size={18} /></motion.span>
              </motion.a>
            </div>

            {dismissible && (
              <motion.button type="button" aria-label="Dismiss" onClick={() => setShown(false)} whileTap={{ scale: 0.9 }} transition={SPRING.pop} style={{ position: "absolute", top: 12, right: 12, display: "grid", placeItems: "center", width: 32, height: 32, border: 0, borderRadius: corner(999), background: soft(14), color: "inherit", cursor: "pointer" }}>
                <Icon name="xMark" size={16} />
              </motion.button>
            )}

            {/* time left, draining */}
            <span aria-hidden style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 4, background: soft(14) }}>
              <motion.span initial={false} animate={{ scaleX: over ? 0 : Math.min(1, (end - now) / total.current) }} transition={{ duration: 1, ease: "linear" }} style={{ display: "block", height: "100%", transformOrigin: "left", background: ON_ACCENT, opacity: 0.55 }} />
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
