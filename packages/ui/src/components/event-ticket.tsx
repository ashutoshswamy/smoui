import { motion, useReducedMotion } from "motion/react";
import { hash } from "./mesh";
import { corner, EDGE, FILL1, FILL2, FILL3, INVERSE, SPRING } from "./tokens";

export interface EventTicketProps {
  event: string;
  date: string;
  venue: string;
  /** Ticket type, e.g. "General admission". */
  admission?: string;
  seat?: string;
  gate?: string;
  /** Printed under the barcode, and what the barcode is drawn from. */
  code?: string;
  className?: string;
}

const STUB = 128;
const cut = (y: string) => `radial-gradient(circle 11px at calc(100% - ${STUB}px) ${y}, #0000 97%, #000)`;

/**
 * An admission pass that looks like one. Real notches are cut out of the card where the stub tears off, so it sits on any background,
 * a dotted perforation runs between them, and the barcode is drawn from the code. It lifts slightly when you point at it.
 */
export function EventTicket({ event, date, venue, admission = "General admission", seat, gate, code, className }: EventTicketProps) {
  const reduce = useReducedMotion();
  const h = hash(code ?? event);
  const bars = Array.from({ length: 34 }, (_, i) => 1 + ((h >> (i % 26)) & 1) + (((i * 5 + h) % 4 === 0) ? 1 : 0));
  const label = (t: string) => <span style={{ display: "block", fontSize: 12, opacity: 0.58, marginBottom: 2 }}>{t}</span>;
  return (
    <motion.article className={className} aria-label={`${event} ticket`} whileHover={reduce ? undefined : { y: -3 }} transition={SPRING.settle}
      style={{ position: "relative", display: "grid", gridTemplateColumns: `minmax(0, 1fr) ${STUB}px`, width: "100%", maxWidth: 480, minWidth: 300, borderRadius: corner(26), background: FILL1, boxShadow: EDGE, overflow: "hidden", WebkitMask: `${cut("0")} top / 100% 51% no-repeat, ${cut("100%")} bottom / 100% 51% no-repeat`, mask: `${cut("0")} top / 100% 51% no-repeat, ${cut("100%")} bottom / 100% 51% no-repeat` }}>
      <div style={{ padding: "22px 20px 22px 24px", minWidth: 0, display: "grid", alignContent: "space-between", gap: 22 }}>
        <div>
          <span style={{ display: "inline-flex", height: 24, padding: "0 10px", alignItems: "center", borderRadius: corner(999), background: FILL3, fontSize: 12, fontWeight: 600 }}>{admission}</span>
          <h3 style={{ margin: "14px 0 0", fontSize: 26, lineHeight: 1.1, fontWeight: 700, letterSpacing: "-0.035em", textWrap: "balance" as never }}>{event}</h3>
        </div>
        <div style={{ display: "grid", gap: 12, fontSize: 14 }}>
          <div>{label("Date and time")}<strong style={{ fontWeight: 650 }}>{date}</strong></div>
          <div>{label("Venue")}<strong style={{ fontWeight: 650 }}>{venue}</strong></div>
        </div>
      </div>
      <span aria-hidden style={{ position: "absolute", top: 18, bottom: 18, right: STUB - 1, width: 2, backgroundImage: `radial-gradient(circle, ${FILL3} 1px, transparent 1.3px)`, backgroundSize: "2px 8px" }} />
      <div style={{ background: FILL2, padding: "22px 16px 20px 20px", display: "grid", alignContent: "space-between", gap: 16 }}>
        <div style={{ display: "grid", gap: 10 }}>
          <div>{label("Seat")}<strong style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em" }}>{seat ?? "General"}</strong></div>
          {gate && <div>{label("Gate")}<strong style={{ fontSize: 15, fontWeight: 650 }}>{gate}</strong></div>}
        </div>
        {code && (
          <div>
            <div aria-hidden style={{ display: "flex", gap: 1.5, height: 34 }}>{bars.map((w, i) => <span key={i} style={{ flex: w, background: INVERSE, borderRadius: 1 }} />)}</div>
            <code style={{ display: "block", marginTop: 6, fontSize: 11.5, fontWeight: 600, letterSpacing: "0.04em", overflowWrap: "anywhere" }}>{code}</code>
          </div>
        )}
      </div>
    </motion.article>
  );
}
