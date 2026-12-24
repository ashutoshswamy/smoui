import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL2, FILL3, ON_ACCENT, POSITIVE, SPRING } from "./tokens";
import { Avatar } from "./avatar";
import { Icon } from "./icon";
import { useCorner } from "./style-provider";

export interface BookingDay {
  label: string;
  slots: string[];
}

export interface BookingCardProps {
  name: string;
  role?: string;
  avatar?: string;
  days: BookingDay[];
  /** Called with the chosen day and slot when Book is pressed. May return a promise. */
  onBook?: (day: string, slot: string) => void | Promise<unknown>;
  className?: string;
}

/** Pick a day, pick a time, book. The selection is one pill that slides between choices, and the button names what you are about to book. */
export function BookingCard({ name, role, avatar, days, onBook, className }: BookingCardProps) {
  const cornerOf = useCorner();
  const [d, setD] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const reduce = useReducedMotion();
  const uid = useId();
  const day = days[d];
  const label = state === "done" ? "Booked" : state === "busy" ? "Booking" : slot ? `Book ${day.label} at ${slot}` : "Choose a time";
  const book = async () => {
    if (!slot || state !== "idle") return;
    setState("busy");
    try { await onBook?.(day.label, slot); } catch { setState("idle"); return; }
    setState("done");
  };
  const pill = (layout: string) => <motion.span layoutId={`${uid}${layout}`} transition={reduce ? { duration: 0 } : SPRING.lead} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(999), background: ACCENT }} />;
  return (
    <div className={className} style={{ width: "100%", maxWidth: 340, borderRadius: corner(28), background: FILL2, boxShadow: EDGE, padding: 20, display: "grid", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Avatar name={name} src={avatar} size={48} />
        <div style={{ minWidth: 0 }}><h3 style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>{name}</h3>{role && <p style={{ margin: "1px 0 0", fontSize: 13, opacity: 0.65 }}>{role}</p>}</div>
        <span style={{ marginLeft: "auto", display: "inline-flex", opacity: 0.5 }}><Icon name="calendar" size={20} strokeWidth={1.75} /></span>
      </div>
      <div role="tablist" aria-label="Day" style={{ display: "flex", gap: 6 }}>
        {days.map((x, i) => (
          <button key={x.label} type="button" role="tab" aria-selected={d === i} onClick={() => { setD(i); setSlot(null); setState("idle"); }} style={{ position: "relative", flex: 1, height: 38, border: 0, borderRadius: corner(999), background: "transparent", color: d === i ? ON_ACCENT : "inherit", font: "inherit", fontSize: 13, fontWeight: 500, cursor: "pointer", transition: "color .2s" }}>
            {d === i && pill("d")}
            <span style={{ position: "relative" }}>{x.label}</span>
          </button>
        ))}
      </div>
      <div role="radiogroup" aria-label="Time" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
        {day.slots.map((s) => {
          const on = slot === s;
          return (
            <motion.button key={d + s} type="button" role="radio" aria-checked={on} onClick={() => { setSlot(s); setState("idle"); }} whileTap={{ scale: 0.94 }} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={SPRING.fade} style={{ position: "relative", height: 40, border: 0, borderRadius: corner(14), background: FILL3, color: on ? ON_ACCENT : "inherit", font: "inherit", fontSize: 14, fontVariantNumeric: "tabular-nums", cursor: "pointer", transition: "color .2s" }}>
              {on && <motion.span layoutId={`${uid}s`} transition={reduce ? { duration: 0 } : SPRING.lead} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(14), background: ACCENT }} />}
              <span style={{ position: "relative" }}>{s}</span>
            </motion.button>
          );
        })}
      </div>
      <motion.button type="button" onClick={book} disabled={!slot || state !== "idle"} whileTap={slot ? { scale: 0.97 } : undefined} transition={SPRING.pop} style={{ border: 0, height: 48, borderRadius: corner(999), background: state === "done" ? POSITIVE : slot ? ACCENT : FILL3, color: slot ? ON_ACCENT : "inherit", opacity: slot ? 1 : 0.55, font: "inherit", fontWeight: 600, cursor: slot && state === "idle" ? "pointer" : "default", display: "grid", placeItems: "center", overflow: "hidden", position: "relative", transition: "background .25s, opacity .2s" }}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={label} initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(3px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -10, filter: "blur(3px)" }} transition={FADE_BLUR} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            {state === "done" && <Icon name="check" size={18} strokeWidth={2.5} />}{label}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
