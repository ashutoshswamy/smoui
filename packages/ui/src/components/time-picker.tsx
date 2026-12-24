import { useState } from "react";
import { motion } from "motion/react";
import { WheelPicker } from "./wheel-picker";
import { Swap } from "./swap";
import { corner, EDGE, FILL1, FILL3, SPRING } from "./tokens";

export interface TimePickerProps {
  label: string;
  defaultValue?: string;
  onChange?: (time: string) => void;
  /** Show the readout as 9:30 AM. The value is still HH:mm. */
  hour12?: boolean;
  className?: string;
}

const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"));
const minutes = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, "0"));
const clean = (v: string) => (/^\d{2}:\d{2}$/.test(v) && hours.includes(v.slice(0, 2)) && minutes.includes(v.slice(3)) ? v : "09:00");

/** Two wheels set one time. The readout above follows them as you spin, and Now jumps both to the current minute. Emits HH:mm. */
export function TimePicker({ label, defaultValue = "09:00", onChange, hour12 = false, className }: TimePickerProps) {
  const start = clean(defaultValue);
  const [hour, setHour] = useState(start.slice(0, 2));
  const [minute, setMinute] = useState(start.slice(3));
  const [reset, setReset] = useState(0); // remounting is how the wheels are told to move
  const [from, setFrom] = useState(start);
  const h = Number(hour);
  const text = hour12 ? `${h % 12 || 12}:${minute} ${h < 12 ? "AM" : "PM"}` : `${hour}:${minute}`;
  const now = () => { const d = new Date(), t = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; setFrom(t); setHour(t.slice(0, 2)); setMinute(t.slice(3)); setReset((n) => n + 1); onChange?.(t); };
  return (
    <div className={className} role="group" aria-label={label} style={{ display: "grid", gap: 10, width: 300, maxWidth: "100%" }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 12, padding: "0 4px" }}>
        <div style={{ display: "grid", gap: 2 }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>{label}</span>
          <span aria-live="polite" style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums", lineHeight: 1.1 }}><Swap k={text}>{text}</Swap></span>
        </div>
        <motion.button type="button" onClick={now} whileTap={{ scale: 0.94 }} transition={SPRING.pop} style={{ border: 0, height: 34, padding: "0 14px", borderRadius: corner(999), background: FILL3, color: "inherit", font: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Now</motion.button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto minmax(0, 1fr)", alignItems: "center", gap: 4, padding: 6, borderRadius: corner(24), background: FILL1, boxShadow: EDGE }}>
        <WheelPicker key={`h${reset}`} items={hours} defaultIndex={hours.indexOf(from.slice(0, 2))} label="Hour" onChange={(_, v) => { setHour(v); onChange?.(`${v}:${minute}`); }} />
        <span aria-hidden style={{ fontSize: 22, fontWeight: 700, opacity: 0.4 }}>:</span>
        <WheelPicker key={`m${reset}`} items={minutes} defaultIndex={minutes.indexOf(from.slice(3))} label="Minute" onChange={(_, v) => { setMinute(v); onChange?.(`${hour}:${v}`); }} />
      </div>
    </div>
  );
}
