import { useState } from "react";
import type { CSSProperties } from "react";
import { motion } from "motion/react";
import { Calendar } from "./calendar";
import { Icon } from "./icon";
import { Popover } from "./popover";
import { Swap } from "./swap";
import { corner, EDGE, FILL2, FILL3, SPRING } from "./tokens";

export interface DatePickerProps {
  label: string;
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date) => void;
  /** Called when the clear button is pressed. The clear button only shows when this is given or the field is uncontrolled. */
  onClear?: () => void;
  min?: Date;
  max?: Date;
  locale?: string;
  className?: string;
}

export interface DateRange {
  from: Date | null;
  to: Date | null;
}

export interface DateRangePickerProps {
  label: string;
  value?: DateRange;
  defaultValue?: DateRange;
  onChange?: (range: DateRange) => void;
  onClear?: () => void;
  min?: Date;
  max?: Date;
  locale?: string;
  className?: string;
}

const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
const short = (d: Date, l: string) => new Intl.DateTimeFormat(l, { month: "short", day: "numeric" }).format(d);
const long = (d: Date, l: string) => new Intl.DateTimeFormat(l, { dateStyle: "medium" }).format(d);

const field = (open: boolean): CSSProperties => ({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, minHeight: 60, width: "100%", boxSizing: "border-box", padding: "8px 8px 8px 16px", border: 0, borderRadius: corner(20), background: open ? FILL3 : FILL2, boxShadow: EDGE, color: "inherit", font: "inherit", cursor: "pointer", textAlign: "left", transition: "background .2s" });

function Chipicon({ open }: { open: boolean }) {
  return (
    <motion.span aria-hidden animate={{ scale: open ? 0.92 : 1 }} transition={SPRING.pop} style={{ display: "grid", placeItems: "center", width: 42, height: 42, borderRadius: 999, background: FILL3, flex: "none" }}>
      <Icon name="calendar" size={20} strokeWidth={1.75} />
    </motion.span>
  );
}

function Clear({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <motion.button type="button" aria-label={label} onClick={onClick} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} whileTap={{ scale: 0.88 }} transition={SPRING.pop}
      style={{ position: "absolute", right: 62, top: "50%", marginTop: -14, width: 28, height: 28, border: 0, borderRadius: corner(999), background: FILL3, color: "inherit", cursor: "pointer", display: "grid", placeItems: "center", padding: 0 }}>
      <Icon name="xMark" size={14} strokeWidth={2.4} />
    </motion.button>
  );
}

/** A date field that reads like a label on a value: the label sits small above, the chosen day rolls in below, and a round calendar button opens the picker. */
export function DatePicker({ label, value, defaultValue = null, onChange, onClear, min, max, locale = "en-US", className }: DatePickerProps) {
  const [inner, setInner] = useState<Date | null>(defaultValue);
  const [open, setOpen] = useState(false);
  const selected = value === undefined ? inner : value;
  const text = selected ? long(selected, locale) : "Select a date";
  const clearable = !!selected && (value === undefined || !!onClear);
  return (
    <div className={className} style={{ position: "relative", minWidth: 240 }}>
      <Popover width={320} open={open} onOpenChange={setOpen} triggerStyle={field(open)} triggerLabel={`${label}: ${selected ? long(selected, locale) : "no date selected"}`}
        trigger={<><span style={{ display: "grid", gap: 2, minWidth: 0, marginRight: clearable ? 36 : 0 }}><span style={{ fontSize: 12, opacity: 0.6 }}>{label}</span><Swap k={text} style={{ fontSize: 15, fontWeight: 500, opacity: selected ? 1 : 0.5 }}>{text}</Swap></span><Chipicon open={open} /></>}>
        <Calendar value={selected} min={min} max={max} locale={locale} onChange={(date) => { if (value === undefined) setInner(date); onChange?.(date); setOpen(false); }} />
      </Popover>
      {clearable && <Clear label={`Clear ${label}`} onClick={() => { if (value === undefined) setInner(null); onClear?.(); }} />}
    </div>
  );
}

/** Two presses make a range: the first sets the start, the second the end, and an earlier second press starts over. The field shows both days with the length of the stay between them. */
export function DateRangePicker({ label, value, defaultValue = { from: null, to: null }, onChange, onClear, min, max, locale = "en-US", className }: DateRangePickerProps) {
  const [inner, setInner] = useState<DateRange>(defaultValue);
  const [open, setOpen] = useState(false);
  const selected = value ?? inner;
  const pick = (date: Date) => {
    const next = selected.from && !selected.to && day(date) >= day(selected.from) ? { from: selected.from, to: date } : { from: date, to: null };
    if (value === undefined) setInner(next);
    onChange?.(next);
    if (next.to) setOpen(false);
  };
  const nights = selected.from && selected.to ? Math.round((day(selected.to) - day(selected.from)) / 86400000) : 0;
  const a11y = selected.from ? `${long(selected.from, locale)} to ${selected.to ? long(selected.to, locale) : "choose an end date"}` : "no dates selected";
  const clearable = !!selected.from && (value === undefined || !!onClear);
  return (
    <div className={className} style={{ position: "relative", minWidth: 300 }}>
      <Popover width={320} open={open} onOpenChange={setOpen} triggerStyle={field(open)} triggerLabel={`${label}: ${a11y}`}
        trigger={
          <>
            <span style={{ display: "grid", gap: 2, minWidth: 0, marginRight: clearable ? 36 : 0 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>
                <span style={{ opacity: 0.6 }}>{label}</span>
                {nights > 0 && <span style={{ fontWeight: 600, padding: "1px 8px", borderRadius: corner(999), background: FILL3 }}>{nights} {nights === 1 ? "night" : "nights"}</span>}
              </span>
              {selected.from ? (
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 500 }}>
                  <Swap k={short(selected.from, locale)}>{short(selected.from, locale)}</Swap>
                  <span aria-hidden style={{ display: "inline-flex", opacity: 0.45 }}><Icon name="arrowRight" size={14} strokeWidth={2} /></span>
                  <Swap k={selected.to ? short(selected.to, locale) : "end"} style={{ opacity: selected.to ? 1 : 0.45 }}>{selected.to ? short(selected.to, locale) : "End date"}</Swap>
                </span>
              ) : <span style={{ fontSize: 15, fontWeight: 500, opacity: 0.5 }}>Select dates</span>}
            </span>
            <Chipicon open={open} />
          </>
        }>
        <Calendar value={selected.to ?? selected.from} range={selected.from ? { from: selected.from, to: selected.to } : undefined} min={min} max={max} locale={locale} onChange={pick} />
      </Popover>
      {clearable && <Clear label={`Clear ${label}`} onClick={() => { if (value === undefined) setInner({ from: null, to: null }); onClear?.(); }} />}
    </div>
  );
}
