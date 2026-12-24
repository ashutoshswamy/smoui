import type { InputHTMLAttributes, ReactNode } from "react";
import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FILL2, FILL3, INVERSE, NEGATIVE, ON_INVERSE, POSITIVE, SPRING } from "./tokens";
import { StatefulButton } from "./stateful-button";
import { Paths } from "./icon";

export interface CardValues {
  number: string;
  name: string;
  expiry: string;
  cvc: string;
}

export interface CardFormProps {
  /** Called with the digits when the card is valid. Return a promise to show the loading state. */
  onSubmit?: (values: CardValues) => void | Promise<unknown>;
  cta?: string;
  className?: string;
}

const digits = (s: string) => s.replace(/\D/g, "");
const brandOf = (n: string) => (/^4/.test(n) ? "Visa" : /^(5[1-5]|2[2-7])/.test(n) ? "Mastercard" : /^3[47]/.test(n) ? "Amex" : "");
const pattern = (n: string) => (/^3[47]/.test(n) ? [4, 6, 5] : [4, 4, 4, 4]);
const luhn = (n: string) => {
  let sum = 0;
  [...n].reverse().forEach((c, i) => { let d = +c; if (i % 2) { d *= 2; if (d > 9) d -= 9; } sum += d; });
  return sum % 10 === 0;
};
const expiryOf = (raw: string) => {
  let d = digits(raw).slice(0, 4);
  if (d[0] > "1") d = ("0" + d).slice(0, 4); // "4" can only mean April
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};
const expiryOk = (e: string) => {
  const m = +e.slice(0, 2), y = 2000 + +e.slice(3, 5), now = new Date();
  return e.length === 5 && m >= 1 && m <= 12 && (y > now.getFullYear() || (y === now.getFullYear() && m >= now.getMonth() + 1));
};

function Field({ label, trailing, ...rest }: { label: string; trailing?: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const [focus, setFocus] = useState(false);
  return (
    <div style={{ display: "grid", gap: 6, minWidth: 0 }}>
      <label htmlFor={id} style={{ fontSize: 13, fontWeight: 600 }}>{label}</label>
      <div style={{ position: "relative", borderRadius: corner(14), background: focus ? FILL3 : FILL2, boxShadow: EDGE, transition: "background .15s" }}>
        <input
          id={id}
          {...rest}
          onFocus={(e) => { setFocus(true); rest.onFocus?.(e); }}
          onBlur={(e) => { setFocus(false); rest.onBlur?.(e); }}
          style={{ display: "block", width: "100%", minWidth: 0, boxSizing: "border-box", height: 48, padding: trailing ? "0 44px 0 14px" : "0 14px", border: 0, outline: "none", borderRadius: corner(14), background: "transparent", color: "inherit", font: "inherit", fontSize: 16, fontVariantNumeric: "tabular-nums" }}
        />
        {trailing && <span style={{ position: "absolute", right: 14, top: 0, bottom: 0, display: "grid", placeItems: "center" }}>{trailing}</span>}
      </div>
    </div>
  );
}

/** A card that fills in as you type. The number groups itself, the brand is read from the first digits, and the card turns over to show the CVC. */
export function CardForm({ onSubmit, cta = "Pay now", className }: CardFormProps) {
  const reduce = useReducedMotion();
  const [num, setNum] = useState("");
  const [name, setName] = useState("");
  const [exp, setExp] = useState("");
  const [cvc, setCvc] = useState("");
  const [flip, setFlip] = useState(false);

  const groups = pattern(num);
  const max = groups.reduce((a, b) => a + b, 0);
  const cvcLen = max === 15 ? 4 : 3;
  const numOk = num.length === max && luhn(num);
  const valid = numOk && expiryOk(exp) && cvc.length === cvcLen && name.trim().length > 1;
  const shown = num.padEnd(max, "•");
  let at = 0;
  const chunks = groups.map((g) => { const c = shown.slice(at, at + g); at += g; return c; });

  const face = { position: "absolute", inset: 0, borderRadius: corner(24), padding: 22, boxSizing: "border-box", background: INVERSE, color: ON_INVERSE, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", overflow: "hidden" } as const;

  return (
    <form className={className} onSubmit={(e) => e.preventDefault()} style={{ display: "grid", gap: 22, width: "100%", maxWidth: 380 }}>
      <div style={{ perspective: 1000 }}>
        <motion.div
          animate={{ rotateY: flip ? 180 : 0 }}
          transition={reduce ? { duration: 0 } : SPRING.soft}
          style={{ position: "relative", aspectRatio: "1.586", transformStyle: "preserve-3d" }}
        >
          <div style={face} aria-hidden>
            <span aria-hidden style={{ position: "absolute", right: -60, top: -70, width: 220, height: 220, borderRadius: 999, background: ON_INVERSE, opacity: 0.07 }} />
            <span aria-hidden style={{ position: "absolute", right: 30, bottom: -110, width: 200, height: 200, borderRadius: 999, background: ON_INVERSE, opacity: 0.05 }} />
            <div style={{ position: "relative", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: 600, fontSize: 15, minHeight: 22 }}>
                <span style={{ width: 38, height: 28, borderRadius: corner(7), background: ON_INVERSE, opacity: 0.28 }} />
                <motion.span key={brandOf(num)} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={SPRING.fade}>{brandOf(num)}</motion.span>
              </div>
              <div style={{ display: "flex", gap: "0.9em", fontSize: 21, fontWeight: 500, letterSpacing: "0.08em", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
                {chunks.map((c, gi) => (
                  <span key={gi} style={{ display: "inline-flex" }}>
                    {[...c].map((ch, i) => (
                      <motion.span key={`${i}${ch}`} initial={ch === "•" || reduce ? false : { y: 8, opacity: 0 }} animate={{ y: 0, opacity: ch === "•" ? 0.4 : 1 }} transition={SPRING.fade} style={{ display: "inline-block" }}>{ch}</motion.span>
                    ))}
                  </span>
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 14 }}>
                <span style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", opacity: name ? 1 : 0.4 }}>{name || "Name on card"}</span>
                <span style={{ fontVariantNumeric: "tabular-nums", opacity: exp ? 1 : 0.4 }}>{exp || "MM/YY"}</span>
              </div>
            </div>
          </div>
          <div style={{ ...face, transform: "rotateY(180deg)", padding: "28px 0 0" }} aria-hidden>
            <div style={{ height: 44, background: ON_INVERSE, opacity: 0.22 }} />
            <div style={{ margin: "22px 22px 0", display: "flex", justifyContent: "flex-end" }}>
              <span style={{ minWidth: 76, height: 36, display: "grid", placeItems: "center", padding: "0 12px", borderRadius: corner(8), background: ON_INVERSE, color: INVERSE, fontWeight: 600, letterSpacing: "0.12em", fontVariantNumeric: "tabular-nums" }}>{cvc || "•".repeat(cvcLen)}</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div style={{ display: "grid", gap: 14 }}>
        <Field
          label="Card number" inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456"
          value={chunks.map((c) => c.replace(/•/g, "")).filter(Boolean).join(" ")}
          onChange={(e) => setNum(digits(e.target.value).slice(0, pattern(digits(e.target.value)).reduce((a, b) => a + b, 0)))}
          aria-invalid={num.length === max && !numOk ? true : undefined}
          trailing={numOk ? <svg aria-label="Valid number" role="img" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={POSITIVE} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><Paths name="check" /></svg> : num.length === max ? <svg aria-label="Check the number" role="img" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={NEGATIVE} strokeWidth="2.6" strokeLinecap="round"><Paths name="xMark" /></svg> : undefined}
          onFocus={() => setFlip(false)}
        />
        <Field label="Name on card" autoComplete="cc-name" placeholder="Iris Vale" value={name} onChange={(e) => setName(e.target.value.slice(0, 26))} onFocus={() => setFlip(false)} />
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 14 }}>
          <Field label="Expires" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={exp} onChange={(e) => setExp(expiryOf(e.target.value))} onFocus={() => setFlip(false)} />
          <Field label="CVC" inputMode="numeric" autoComplete="cc-csc" placeholder={"•".repeat(cvcLen)} value={cvc} onChange={(e) => setCvc(digits(e.target.value).slice(0, cvcLen))} onFocus={() => setFlip(true)} onBlur={() => setFlip(false)} />
        </div>
      </div>

      <StatefulButton
        type="submit"
        loadingLabel="Paying" successLabel="Paid" errorLabel="Check your details"
        onClick={async () => {
          if (!valid) throw new Error("invalid card");
          await onSubmit?.({ number: num, name: name.trim(), expiry: exp, cvc });
        }}
        style={{ height: 52, padding: "0 24px", border: 0, background: INVERSE, color: ON_INVERSE, font: "inherit", fontSize: 16, fontWeight: 600, width: "100%" }}
      >
        {cta}
      </StatefulButton>
    </form>
  );
}

