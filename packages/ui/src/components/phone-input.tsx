import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { Portal, useAnchored, useDismiss } from "./overlay";
import { corner, EDGE, FILL2, FILL3, NEGATIVE, POSITIVE, RING, SPRING, SURFACE } from "./tokens";
import { useCorner } from "./style-provider";

export interface PhoneCountry {
  /** ISO 3166 alpha-2. */
  code: string;
  name: string;
  /** With the plus, e.g. "+44". */
  dial: string;
  /** "#" is a digit, anything else is copied through. */
  mask: string;
}

export interface PhoneInputProps {
  /** E.164, e.g. "+14155550132", or "" when empty. */
  value?: string;
  defaultValue?: string;
  /** Gets the E.164 string and whether every digit is in. */
  onChange?: (value: string, valid: boolean) => void;
  label: string;
  /** ISO code of the country shown when the value is empty. */
  defaultCountry?: string;
  countries?: PhoneCountry[];
  className?: string;
}

const COUNTRIES: PhoneCountry[] = [
  { code: "US", name: "United States", dial: "+1", mask: "(###) ###-####" },
  { code: "CA", name: "Canada", dial: "+1", mask: "(###) ###-####" },
  { code: "GB", name: "United Kingdom", dial: "+44", mask: "#### ######" },
  { code: "IE", name: "Ireland", dial: "+353", mask: "## ### ####" },
  { code: "DE", name: "Germany", dial: "+49", mask: "#### #######" },
  { code: "FR", name: "France", dial: "+33", mask: "# ## ## ## ##" },
  { code: "ES", name: "Spain", dial: "+34", mask: "### ## ## ##" },
  { code: "IT", name: "Italy", dial: "+39", mask: "### ### ####" },
  { code: "NL", name: "Netherlands", dial: "+31", mask: "# ########" },
  { code: "SE", name: "Sweden", dial: "+46", mask: "##-### ## ##" },
  { code: "IN", name: "India", dial: "+91", mask: "##### #####" },
  { code: "JP", name: "Japan", dial: "+81", mask: "##-####-####" },
  { code: "KR", name: "South Korea", dial: "+82", mask: "##-####-####" },
  { code: "SG", name: "Singapore", dial: "+65", mask: "#### ####" },
  { code: "AU", name: "Australia", dial: "+61", mask: "### ### ###" },
  { code: "NZ", name: "New Zealand", dial: "+64", mask: "## ### ####" },
  { code: "AE", name: "United Arab Emirates", dial: "+971", mask: "## ### ####" },
  { code: "ZA", name: "South Africa", dial: "+27", mask: "## ### ####" },
  { code: "NG", name: "Nigeria", dial: "+234", mask: "### ### ####" },
  { code: "BR", name: "Brazil", dial: "+55", mask: "(##) #####-####" },
  { code: "MX", name: "Mexico", dial: "+52", mask: "## #### ####" },
];

/** ISO alpha-2 to flag emoji (regional indicators). ponytail: Windows Chrome/Edge draw letters instead; swap for SVG flags if that matters. */
const flag = (code: string) => String.fromCodePoint(...[...code.toUpperCase()].map((c) => 127397 + c.charCodeAt(0)));
const FLAG_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
const slots = (mask: string) => (mask.match(/#/g) ?? []).length;
const format = (digits: string, mask: string) => {
  let i = 0, out = "";
  for (const c of mask) {
    if (i >= digits.length) break;
    out += c === "#" ? digits[i++] : c;
  }
  return out;
};
/** Reads "+44 7700 900123" or a bare national number. A shared dial code (US and CA) keeps the country you already have. */
const split = (text: string, list: PhoneCountry[], prefer: PhoneCountry) => {
  const s = text.replace(/[^\d+]/g, "");
  if (!s.startsWith("+")) return { country: prefer, digits: s.replace(/\D/g, "") };
  const d = s.slice(1);
  const hits = list.filter((c) => d.startsWith(c.dial.slice(1))).sort((a, b) => b.dial.length - a.dial.length);
  const country = hits.find((c) => c.code === prefer.code) ?? hits[0] ?? prefer;
  return { country, digits: d.slice(country.dial.length - 1) };
};

/** Phone field with a country picker. Digits take the country's grouping as you type, a pasted "+44…" switches the country, and the result is always E.164. */
export function PhoneInput({ value, defaultValue = "", onChange, label, defaultCountry = "US", countries = COUNTRIES, className }: PhoneInputProps) {
  const cornerOf = useCorner();
  const reduce = useReducedMotion();
  const id = useId();
  const [inner, setInner] = useState(defaultValue);
  const [code, setCode] = useState(defaultCountry);
  const [focus, setFocus] = useState(false);
  const [touched, setTouched] = useState(false);
  const [open, setOpen] = useState(false);
  const [hot, setHot] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const fallback = countries.find((c) => c.code === code) ?? countries[0];
  const { country, digits } = split(value ?? inner, countries, fallback);
  const need = slots(country.mask);
  const complete = digits.length === need;
  const pos = useAnchored(open, root, panel);
  useDismiss(open, () => setOpen(false), root, panel);
  useEffect(() => { if (open) document.getElementById(`${id}-o${hot}`)?.scrollIntoView({ block: "nearest" }); }, [open, hot, id]);

  const commit = (c: PhoneCountry, d: string) => {
    const digitsOnly = d.slice(0, slots(c.mask));
    const out = digitsOnly ? c.dial + digitsOnly : "";
    setInner(out); setCode(c.code);
    onChange?.(out, digitsOnly.length === slots(c.mask));
  };
  const type = (raw: string) => {
    if (raw.trim().startsWith("+")) { const s = split(raw, countries, country); commit(s.country, s.digits); }
    else commit(country, raw.replace(/\D/g, ""));
  };
  const pick = (c: PhoneCountry) => { setOpen(false); commit(c, digits); input.current?.focus(); };
  const bad = touched && !focus && digits.length > 0 && !complete;

  return (
    <div className={className} style={{ display: "grid", gap: 8, minWidth: 260 }}>
      <label htmlFor={id} style={{ fontSize: 13, fontWeight: 600 }}>{label}</label>
      <div
        ref={root}
        onFocus={() => setFocus(true)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) { setFocus(false); setTouched(true); } }}
        style={{ display: "flex", alignItems: "center", height: 48, borderRadius: corner(16), background: focus ? FILL3 : FILL2, boxShadow: RING(focus), transition: "background .2s, box-shadow .15s" }}
      >
        <button
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-activedescendant={open ? `${id}-o${hot}` : undefined}
          aria-label={`Country: ${country.name} ${country.dial}`}
          onClick={() => { setHot(Math.max(0, countries.findIndex((c) => c.code === country.code))); setOpen((o) => !o); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!open) { setHot(Math.max(0, countries.findIndex((c) => c.code === country.code))); setOpen(true); } else setHot((i) => (i + (e.key === "ArrowDown" ? 1 : countries.length - 1)) % countries.length); }
            if ((e.key === "Enter" || e.key === " ") && open) { e.preventDefault(); pick(countries[hot]); }
          }}
          style={{ display: "flex", alignItems: "center", gap: 6, height: 36, margin: "0 4px 0 6px", padding: "0 8px 0 12px", border: 0, borderRadius: corner(12), background: open ? FILL3 : "transparent", color: "inherit", font: "inherit", fontSize: 14, cursor: "pointer", transition: "background .2s" }}
        >
          <span aria-hidden style={{ fontSize: 22, lineHeight: 1, fontFamily: FLAG_FONT }}>{flag(country.code)}</span>
          <span style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{country.dial}</span>
          <motion.span aria-hidden animate={{ rotate: open ? 180 : 0 }} transition={reduce ? { duration: 0 } : SPRING.settle} style={{ display: "grid", opacity: 0.6 }}><Icon name="chevronDown" size={16} /></motion.span>
        </button>
        <input
          ref={input}
          id={id}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          aria-invalid={bad || undefined}
          aria-describedby={`${id}-hint`}
          value={format(digits, country.mask)}
          placeholder={country.mask.replace(/#/g, "5")}
          onChange={(e) => type(e.target.value)} // ponytail: caret jumps to the end when you edit mid-number; track it if that matters
          style={{ flex: 1, minWidth: 0, height: "100%", border: 0, outline: "none", background: "transparent", color: "inherit", font: "inherit", fontSize: 16, fontVariantNumeric: "tabular-nums", padding: "0 4px" }}
        />
        <motion.span aria-hidden initial={false} animate={{ opacity: complete ? 1 : 0, scale: complete ? 1 : 0.5 }} transition={reduce ? { duration: 0 } : SPRING.pop} style={{ display: "grid", marginRight: 14, color: POSITIVE }}><Icon name="check" size={18} strokeWidth={2.4} /></motion.span>
      </div>
      <span id={`${id}-hint`} aria-live="polite" style={{ fontSize: 13, minHeight: 18, color: bad ? NEGATIVE : undefined, opacity: bad ? 1 : 0.6 }}>
        {bad ? `${need - digits.length} more ${need - digits.length === 1 ? "digit" : "digits"} needed for ${country.name}` : complete ? "" : `${need} digits for ${country.name}`}
      </span>
      {open && (
        <Portal anchor={root}>
          <motion.div
            ref={panel}
            id={`${id}-list`}
            role="listbox"
            aria-label="Countries"
            initial={reduce ? false : { opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={reduce ? { duration: 0 } : SPRING.settle}
            style={{ position: "absolute", left: pos?.x ?? 0, top: pos?.y ?? 0, width: Math.max(root.current?.offsetWidth ?? 260, 260), maxWidth: "calc(100vw - 16px)", visibility: pos ? "visible" : "hidden", pointerEvents: "auto", maxHeight: 280, overflowY: "auto", padding: 6, borderRadius: corner(20), background: SURFACE, boxShadow: EDGE, transformOrigin: "top" }}
          >
            {countries.map((c, i) => {
              const on = c.code === country.code;
              return (
                <div key={c.code} id={`${id}-o${i}`} role="option" aria-selected={on} onPointerEnter={() => setHot(i)} onPointerDown={(e) => e.preventDefault()} onClick={() => pick(c)}
                  style={{ position: "relative", minHeight: 40, padding: "6px 12px", display: "flex", alignItems: "center", gap: 10, borderRadius: corner(14), cursor: "pointer", fontSize: 14 }}>
                  {hot === i && <motion.span layoutId={`${id}-hl`} aria-hidden transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(14), background: FILL3 }} />}
                  <span aria-hidden style={{ position: "relative", width: 28, fontSize: 22, lineHeight: 1, fontFamily: FLAG_FONT }}>{flag(c.code)}</span>
                  <span style={{ position: "relative", flex: 1, minWidth: 0, fontWeight: on ? 600 : 400 }}>{c.name}</span>
                  <span style={{ position: "relative", opacity: 0.6, fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>{c.dial}</span>
                </div>
              );
            })}
          </motion.div>
        </Portal>
      )}
    </div>
  );
}
