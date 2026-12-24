import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { corner, FADE_BLUR, FILL2, HEART, INVERSE, ON_INVERSE, POSITIVE, SPRING } from "./tokens";
import { MeshArt } from "./avatar";
import { Icon } from "./icon";

export interface DeckCard {
  id: string;
  title: string;
  subtitle?: string;
  image?: string;
  palette?: number;
  /** Extra content under the title. */
  children?: ReactNode;
}

export interface SwipeDeckProps {
  cards: DeckCard[];
  /** Drag distance in px that counts as a decision. */
  threshold?: number;
  onSwipe?: (card: DeckCard, direction: "left" | "right") => void;
  /** Labels for the two decisions. */
  labels?: [string, string];
  /** Card width in px. Height follows at about 1.23x. */
  width?: number;
  className?: string;
}

const DIM = 0.06;

function Top({ card, threshold, labels, onDecide, flyRef, focusRef, enterFrom, h, fromUnder }: { card: DeckCard; threshold: number; labels: [string, string]; onDecide: (d: "left" | "right") => void; flyRef: React.MutableRefObject<((d: "left" | "right") => void) | null>; focusRef: React.MutableRefObject<boolean>; enterFrom?: "left" | "right"; h: number; fromUnder: boolean }) {
  const reduce = useReducedMotion();
  // An undone card flies back in from the side it left by.
  const x = useMotionValue(enterFrom && !reduce ? (enterFrom === "right" ? 520 : -520) : 0);
  const rotate = useTransform(x, [-200, 200], [-14, 14]);
  const yes = useTransform(x, [20, threshold], [0, 1]);
  const no = useTransform(x, [-threshold, -20], [1, 0]);
  const fade = useTransform(x, [-440, -220, 0, 220, 440], [0, 1, 1, 1, 0]);
  const el = useRef<HTMLDivElement>(null);
  const done = useRef(false);
  const fly = (d: "left" | "right") => {
    if (done.current) return;
    done.current = true;
    animate(x, d === "right" ? 520 : -520, reduce ? { duration: 0.15 } : { type: "spring", stiffness: 260, damping: 30, velocity: x.getVelocity() });
    setTimeout(() => onDecide(d), reduce ? 150 : 300);
  };
  flyRef.current = fly;
  useEffect(() => {
    if (focusRef.current) el.current?.focus({ preventScroll: true }); // keep keyboard flow going across cards
    if (enterFrom && !reduce) animate(x, 0, { type: "spring", stiffness: 260, damping: 28 });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <motion.div
      ref={el}
      onFocus={() => (focusRef.current = true)}
      onBlur={() => (focusRef.current = false)}
      drag={reduce ? false : "x"}
      dragSnapToOrigin
      dragElastic={0.9}
      dragTransition={{ bounceStiffness: 280, bounceDamping: 16 }}
      onDragEnd={(_, i) => { if (Math.abs(x.get()) > threshold || Math.abs(i.velocity.x) > 700) fly(x.get() + i.velocity.x * 0.1 > 0 ? "right" : "left"); }}
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "ArrowRight") fly("right"); if (e.key === "ArrowLeft") fly("left"); }}
      aria-label={`${card.title}. Arrow keys decide.`}
      style={{ x, rotate, opacity: fade, position: "absolute", inset: 0, zIndex: 3, cursor: "grab", touchAction: "pan-y", outline: "none" }}
      whileTap={{ cursor: "grabbing" }}
      exit={{ opacity: 0, transition: { duration: 0.1 } }}
    >
      <Face card={card} h={h} />
      {/* The card was tinted while it sat underneath. Let the tint drain instead of popping off when it takes the top. */}
      <motion.span aria-hidden initial={reduce || !fromUnder ? false : { opacity: DIM }} animate={{ opacity: 0 }} transition={reduce ? { duration: 0 } : { duration: 0.45, ease: "easeOut" }} style={{ position: "absolute", inset: 0, borderRadius: corner(26), background: "CanvasText", pointerEvents: "none" }} />
      <motion.span aria-hidden style={{ position: "absolute", left: 16, top: 16, opacity: yes, padding: "6px 12px", borderRadius: corner(999), background: POSITIVE, color: "#04140a", fontSize: 13, fontWeight: 700 }}>{labels[1]}</motion.span>
      <motion.span aria-hidden style={{ position: "absolute", right: 16, top: 16, opacity: no, padding: "6px 12px", borderRadius: corner(999), background: HEART, color: "#fff", fontSize: 13, fontWeight: 700 }}>{labels[0]}</motion.span>
    </motion.div>
  );
}

function Face({ card, h }: { card: DeckCard; h: number }) {
  return (
    <div style={{ position: "absolute", inset: 0, borderRadius: corner(26), overflow: "hidden", background: "var(--smoui-surface, color-mix(in srgb, Canvas 90%, CanvasText))", transition: "background-color .3s", userSelect: "none" }}>
      <div style={{ height: Math.round(h * 0.656) }}>
        {card.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={card.image} alt="" draggable={false} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        ) : (
          <MeshArt palette={card.palette} seed={card.title} />
        )}
      </div>
      <div style={{ padding: "14px 18px" }}>
        <p style={{ margin: 0, fontSize: 18, fontWeight: 600, letterSpacing: "-0.015em" }}>{card.title}</p>
        {card.subtitle && <p style={{ margin: "2px 0 0", fontSize: 14, opacity: 0.6 }}>{card.subtitle}</p>}
        {card.children}
      </div>
    </div>
  );
}

/** A pile of cards. Drag the top one: it tilts, a label fades in, and past the threshold it flies off while the next rises. Arrow keys or the buttons decide too, and Undo brings the last card back from the side it left by. */
export function SwipeDeck({ cards, threshold = 110, onSwipe, labels = ["Nope", "Like"], width = 260, className }: SwipeDeckProps) {
  const W = width, H = Math.round(width * 1.23);
  const [i, setI] = useState(0);
  const [round, setRound] = useState(0);
  const [history, setHistory] = useState<("left" | "right")[]>([]);
  const [note, setNote] = useState("");
  const [back, setBack] = useState<"left" | "right" | undefined>();
  const reduce = useReducedMotion();
  const started = useRef(false);
  useEffect(() => { started.current = true; }, []);
  const flyRef = useRef<((d: "left" | "right") => void) | null>(null);
  const focusRef = useRef(false);
  const decide = (d: "left" | "right") => {
    onSwipe?.(cards[i], d);
    setBack(undefined);
    setHistory((h) => [...h, d]);
    setNote(`${d === "right" ? labels[1] : labels[0]}: ${cards[i].title}. ${Math.max(0, cards.length - i - 1)} left.`);
    setI((n) => n + 1);
  };
  const undo = () => {
    const d = history[history.length - 1];
    if (!d) return;
    setHistory((h) => h.slice(0, -1));
    setBack(d);
    setNote(`Back to ${cards[i - 1].title}.`);
    setI((n) => n - 1);
  };
  const left = cards.length - i;
  const btn = { width: 52, height: 52, border: 0, borderRadius: corner(999), display: "grid", placeItems: "center", cursor: "pointer", fontSize: 20 } as const;

  return (
    <div className={className} style={{ display: "grid", gap: 20, justifyItems: "center" }}>
      <div style={{ position: "relative", width: W, height: H + 8 }}>
        {left <= 0 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={FADE_BLUR} style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center" }}>
            <div>
              <p style={{ margin: "0 0 12px", fontWeight: 600 }}>That is the deck</p>
              <motion.button type="button" whileTap={{ scale: 0.94 }} transition={SPRING.pop} onClick={() => { setI(0); setHistory([]); setBack(undefined); setNote(""); setRound((r) => r + 1); }} style={{ ...btn, width: "auto", padding: "0 18px", height: 40, background: INVERSE, color: ON_INVERSE, fontSize: 14, fontWeight: 600 }}>Start over</motion.button>
            </div>
          </motion.div>
        )}
        {cards.slice(i + 1, i + 3).reverse().map((c, k, arr) => {
          const depth = arr.length - k; // 1 = just under the top
          return (
            <motion.div key={`${round}-${c.id}`} initial={false} animate={{ scale: 1 - depth * 0.05, y: depth * 12 }} transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, zIndex: 3 - depth, transformOrigin: "50% 100%" }}>
              <Face card={c} h={H} />
              <motion.span aria-hidden initial={false} animate={{ opacity: DIM * (depth === 1 ? 1 : 1.8) }} transition={reduce ? { duration: 0 } : { duration: 0.45, ease: "easeOut" }} style={{ position: "absolute", inset: 0, borderRadius: corner(26), background: "CanvasText", pointerEvents: "none" }} />
            </motion.div>
          );
        })}
        <AnimatePresence>
          {left > 0 && (
            <motion.div key={`${round}-${cards[i].id}`} initial={reduce ? false : { scale: 0.95, y: 12 }} animate={{ scale: 1, y: 0 }} transition={SPRING.soft} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "50% 100%", zIndex: 4 }}>
              <Top card={cards[i]} threshold={threshold} labels={labels} onDecide={decide} flyRef={flyRef} focusRef={focusRef} enterFrom={back} h={H} fromUnder={started.current && !back} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p role="status" aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" }}>{note}</p>
      <div style={{ display: "flex", gap: 16 }}>
        <motion.button type="button" aria-label={labels[0]} disabled={left <= 0} whileTap={{ scale: 0.88 }} transition={SPRING.pop} onClick={() => (flyRef.current ? flyRef.current("left") : decide("left"))} style={{ ...btn, background: FILL2, color: HEART, opacity: left <= 0 ? 0.4 : 1 }}><Icon name="xMark" size={22} strokeWidth={2.2} /></motion.button>
        <motion.button type="button" aria-label={labels[1]} disabled={left <= 0} whileTap={{ scale: 0.88 }} transition={SPRING.pop} onClick={() => (flyRef.current ? flyRef.current("right") : decide("right"))} style={{ ...btn, background: FILL2, color: POSITIVE, opacity: left <= 0 ? 0.4 : 1 }}><Icon name="heartSolid" size={22} /></motion.button>
        <motion.button type="button" aria-label="Undo last decision" disabled={history.length === 0} whileTap={{ scale: 0.88 }} transition={SPRING.pop} onClick={undo} style={{ ...btn, background: FILL2, opacity: history.length === 0 ? 0.4 : 1 }}><Icon name="refresh" size={20} strokeWidth={2.2} /></motion.button>
      </div>
    </div>
  );
}
