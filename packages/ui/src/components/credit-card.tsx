import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ACCENT, FADE_BLUR, ON_ACCENT, SPRING } from "./tokens";

export interface CreditCardProps {
  /** Digits only or spaced. Only the last four are ever shown unless `reveal` is set. */
  number: string;
  name: string;
  /** "MM/YY" */
  expiry: string;
  cvc?: string;
  /** Show the whole number instead of dots. */
  reveal?: boolean;
  className?: string;
}

/** A card that tilts toward the pointer and flips to its back on click or Enter. The number is masked down to the last four digits; a touch device flips by tap. */
export function CreditCard({ number, name, expiry, cvc = "•••", reveal = false, className }: CreditCardProps) {
  const [back, setBack] = useState(false);
  const reduce = useReducedMotion();
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const sx = useSpring(rx, SPRING.soft), sy = useSpring(ry, SPRING.soft);
  const flip = useSpring(0, SPRING.soft);
  const turn = useTransform([sy, flip], ([a, b]: number[]) => a + b);
  const digits = number.replace(/\D/g, "");
  const groups = (reveal ? digits.padEnd(16, "•") : "••••••••••••" + digits.slice(-4)).replace(/(.{4})/g, "$1 ").trim();
  const toggle = () => { const v = !back; setBack(v); flip.set(v ? 180 : 0); };
  // Every measure is a share of the card's own width (designed at 340px), so the front and back keep their proportions at any size.
  const q = (px: number) => `${((px / 340) * 100).toFixed(3)}cqw`;

  const face: React.CSSProperties = { position: "absolute", inset: 0, borderRadius: q(24), padding: q(24), background: ACCENT, color: ON_ACCENT, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", overflow: "hidden" };

  return (
    <div style={{ perspective: 1000, width: "100%", maxWidth: 340 }} className={className}>
      <motion.button
        type="button"
        onClick={toggle}
        aria-pressed={back}
        aria-label={back ? "Card back. Show front" : `Card ending ${digits.slice(-4)}. Show back`}
        onPointerMove={(e) => {
          if (reduce || e.pointerType === "touch") return;
          const r = e.currentTarget.getBoundingClientRect();
          ry.set(((e.clientX - r.left) / r.width - 0.5) * 16);
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * 16);
        }}
        onPointerLeave={() => { rx.set(0); ry.set(0); }}
        whileTap={{ scale: 0.98 }}
        style={{ position: "relative", display: "block", width: "100%", aspectRatio: "1.586", border: 0, padding: 0, background: "none", color: "inherit", font: "inherit", textAlign: "left", cursor: "pointer", transformStyle: "preserve-3d", containerType: "inline-size", rotateX: reduce ? 0 : sx, rotateY: reduce ? flip : turn }}
      >
        <div style={face}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span aria-hidden style={{ width: q(40), height: q(30), borderRadius: q(8), background: "color-mix(in srgb, currentColor 28%, transparent)" }} />
            <span style={{ fontSize: q(12), opacity: 0.75 }}>Debit</span>
          </div>
          <p style={{ position: "absolute", left: q(24), right: q(24), bottom: q(62), margin: 0, fontSize: q(20), fontWeight: 600, letterSpacing: "0.06em", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{groups}</p>
          <div style={{ position: "absolute", left: q(24), right: q(24), bottom: q(22), display: "flex", justifyContent: "space-between", gap: q(12), fontSize: q(13) }}>
            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{name}</span>
            <span style={{ fontVariantNumeric: "tabular-nums", opacity: 0.85 }}>{expiry}</span>
          </div>
        </div>
        <div style={{ ...face, padding: 0, transform: "rotateY(180deg)" }}>
          {/* magnetic stripe, signature panel with the code beside it, and a line of small print: all placed as shares of the card so nothing is cut at small sizes */}
          <div aria-hidden style={{ position: "absolute", left: 0, right: 0, top: q(26), height: q(42), background: "color-mix(in srgb, currentColor 30%, transparent)" }} />
          <div style={{ position: "absolute", left: q(24), right: q(24), top: q(88), display: "flex", alignItems: "center", gap: q(10) }}>
            <span aria-hidden style={{ flex: 1, height: q(34), borderRadius: q(8), background: "color-mix(in srgb, currentColor 16%, transparent)" }} />
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={String(back)} initial={reduce ? false : { opacity: 0, filter: "blur(4px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={FADE_BLUR} style={{ fontSize: q(16), fontWeight: 600, letterSpacing: "0.1em", fontVariantNumeric: "tabular-nums" }}>{cvc}</motion.span>
            </AnimatePresence>
          </div>
          <p style={{ position: "absolute", left: q(24), right: q(24), bottom: q(22), margin: 0, fontSize: q(11), lineHeight: 1.35, opacity: 0.7 }}>Never share this code with anyone.</p>
        </div>
      </motion.button>
    </div>
  );
}
