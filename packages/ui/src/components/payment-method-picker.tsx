import { useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import type { IconName } from "./icons";
import { ACCENT, corner, EDGE, FILL1, FILL2, FILL3, ON_ACCENT, RING, SPRING } from "./tokens";
import { useCorner } from "./style-provider";

export interface PaymentMethod {
  id: string;
  kind: "card" | "bank" | "wallet";
  /** "Visa", "Chase checking", "Apple Pay". */
  title: string;
  /** "•••• 4242", "Account ending 0912". */
  detail: string;
  /** "Expires 08/27", "Expired", "Default". Shown on the right. */
  note?: string;
  disabled?: boolean;
}

export interface PaymentMethodPickerProps {
  methods: PaymentMethod[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** Adds a last row with this label. */
  onAdd?: () => void;
  addLabel?: string;
  /** Accessible name for the group. */
  label: string;
  className?: string;
}

const ICON: Record<PaymentMethod["kind"], IconName> = { card: "creditCard", bank: "home", wallet: "bolt" };

/** Saved ways to pay as one radio group. A highlight glides to the pick, its tick springs in, arrows move between methods, and disabled ones are skipped. */
export function PaymentMethodPicker({ methods, value, defaultValue, onChange, onAdd, addLabel = "Add payment method", label, className }: PaymentMethodPickerProps) {
  const cornerOf = useCorner();
  const reduce = useReducedMotion();
  const id = useId();
  const [inner, setInner] = useState(defaultValue ?? methods.find((m) => !m.disabled)?.id);
  const [key, setKey] = useState<string | null>(null);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const current = value ?? inner;
  const live = methods.filter((m) => !m.disabled);
  const pick = (m: PaymentMethod) => { if (m.disabled) return; if (value === undefined) setInner(m.id); onChange?.(m.id); };
  const move = (from: number, step: number) => {
    const next = live[(from + step + live.length) % live.length];
    pick(next);
    refs.current[next.id]?.focus();
  };
  const tab = (m: PaymentMethod) => !m.disabled && (m.id === current || (!live.some((l) => l.id === current) && m.id === live[0]?.id));
  const kb = (k: string) => ({
    onFocus: (e: React.FocusEvent<HTMLButtonElement>) => { if (e.currentTarget.matches(":focus-visible")) setKey(k); },
    onBlur: () => setKey(null),
  });

  return (
    <div role="radiogroup" aria-label={label} className={className} style={{ display: "grid", gap: 4, minWidth: 280, padding: 6, borderRadius: corner(24), background: FILL1, boxShadow: EDGE }}>
      {methods.map((m) => {
        const on = m.id === current && !m.disabled;
        const i = live.findIndex((l) => l.id === m.id);
        return (
          <button
            key={m.id}
            ref={(el) => { refs.current[m.id] = el; }}
            type="button"
            role="radio"
            aria-checked={on}
            aria-disabled={m.disabled || undefined}
            tabIndex={tab(m) ? 0 : -1}
            onClick={() => pick(m)}
            onKeyDown={(e) => {
              if (i < 0) return;
              if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); move(i, 1); }
              if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); move(i, -1); }
            }}
            {...kb(m.id)}
            style={{ position: "relative", display: "flex", alignItems: "center", gap: 14, minHeight: 64, padding: "10px 14px 10px 10px", border: 0, borderRadius: corner(18), background: "none", color: "inherit", font: "inherit", textAlign: "left", cursor: m.disabled ? "not-allowed" : "pointer", opacity: m.disabled ? 0.45 : 1, boxShadow: RING(key === m.id) }}
          >
            {on && <motion.span layoutId={`${id}-hl`} aria-hidden transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(18), background: FILL3 }} />}
            <span aria-hidden style={{ position: "relative", display: "grid", placeItems: "center", width: 44, height: 44, borderRadius: corner(14), background: on ? FILL2 : FILL1, transition: "background .2s" }}><Icon name={ICON[m.kind]} size={22} /></span>
            <span style={{ position: "relative", display: "grid", flex: 1, minWidth: 0, gap: 2 }}>
              <span style={{ fontSize: 15, fontWeight: 600 }}>{m.title}</span>
              <span style={{ fontSize: 13, opacity: 0.6, fontVariantNumeric: "tabular-nums" }}>{m.detail}</span>
            </span>
            {m.note && <span style={{ position: "relative", fontSize: 12, opacity: 0.6, whiteSpace: "nowrap" }}>{m.note}</span>}
            <span aria-hidden style={{ position: "relative", display: "grid", placeItems: "center", width: 22, height: 22, borderRadius: 999, background: on ? ACCENT : FILL3, color: ON_ACCENT, transition: "background .2s" }}>
              <motion.span initial={false} animate={{ scale: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={reduce ? { duration: 0 } : SPRING.pop} style={{ display: "grid" }}><Icon name="check" size={14} strokeWidth={3} /></motion.span>
            </span>
          </button>
        );
      })}
      {onAdd && (
        <motion.button type="button" onClick={onAdd} whileTap={{ scale: 0.98 }} transition={SPRING.pop} {...kb("add")} style={{ display: "flex", alignItems: "center", gap: 14, minHeight: 56, padding: "6px 14px 6px 10px", border: 0, borderRadius: corner(18), background: "none", color: "inherit", font: "inherit", fontSize: 15, fontWeight: 600, cursor: "pointer", boxShadow: RING(key === "add") }}>
          <span aria-hidden style={{ display: "grid", placeItems: "center", width: 44, height: 44, borderRadius: corner(14), background: FILL2 }}><Icon name="plus" size={20} strokeWidth={2.2} /></span>
          {addLabel}
        </motion.button>
      )}
    </div>
  );
}
