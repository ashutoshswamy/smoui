import type { CSSProperties, ReactNode } from "react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, INVERSE, ON_INVERSE, SPRING } from "./tokens";
import { Icon } from "./icon";
import { Spinner } from "./spinner";
import { useCorner } from "./style-provider";

type ToastTone = "default" | "success" | "error" | "loading";

export interface ToastOptions {
  description?: ReactNode;
  /** Milliseconds on screen. Infinity keeps it until it is dismissed. Default 4000. */
  duration?: number;
  /** One button. Pressing it runs onClick and closes the toast. */
  action?: { label: string; onClick: () => void };
  /** Reuse an id to replace a toast in place. */
  id?: string;
}

interface ToastItem extends ToastOptions {
  id: string;
  title: ReactNode;
  tone: ToastTone;
}

// ponytail: one list for the whole page, so mount one <Toaster />. Add a store per Toaster if two regions are ever needed.
const EMPTY: ToastItem[] = [];
let list = EMPTY;
let count = 0;
const listeners = new Set<() => void>();
const commit = (next: ToastItem[]) => { list = next; listeners.forEach((f) => f()); };
const subscribe = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };

const push = (tone: ToastTone) => (title: ReactNode, options: ToastOptions = {}) => {
  const item: ToastItem = { ...options, id: options.id ?? `toast-${++count}`, title, tone };
  commit(list.some((t) => t.id === item.id) ? list.map((t) => (t.id === item.id ? item : t)) : [...list, item]);
  return item.id;
};
const dismiss = (id?: string) => commit(id === undefined ? EMPTY : list.filter((t) => t.id !== id));

/** Shows a toast from anywhere, inside React or out. Returns its id. */
export const toast = Object.assign(push("default"), {
  success: push("success"),
  error: push("error"),
  dismiss,
  /** One toast that follows a promise from loading to its result. Hands the same promise back. */
  promise<T>(work: Promise<T>, text: { loading: ReactNode; success: ReactNode; error: ReactNode }) {
    const id = push("loading")(text.loading, { duration: Infinity });
    work.then(() => push("success")(text.success, { id }), () => push("error")(text.error, { id }));
    return work;
  },
});

export interface ToasterProps {
  position?: "bottom-right" | "bottom-center" | "top-right" | "top-center";
  /** Most toasts shown at once; older ones wait. Default 4. */
  limit?: number;
}

function Row({ item, up }: { item: ToastItem; up: boolean }) {
  const cornerOf = useCorner();
  const [held, setHeld] = useState(false);
  const reduce = useReducedMotion();
  const { id, tone, title, description, action, duration = 4000 } = item;
  useEffect(() => {
    if (held || !Number.isFinite(duration)) return;
    const t = setTimeout(() => dismiss(id), duration);
    return () => clearTimeout(t);
  }, [held, duration, id, item]);
  return (
    <motion.li
      layout={!reduce}
      role={tone === "error" ? "alert" : "status"}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: up ? 28 : -28, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, transition: { duration: 0.14 } }}
      transition={reduce ? { duration: 0 } : { default: SPRING.settle, opacity: { duration: 0.15 } }}
      drag={reduce ? false : "x"}
      dragSnapToOrigin
      dragElastic={0.6}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={(_, i) => { if (Math.abs(i.offset.x) > 60 || Math.abs(i.velocity.x) > 500) dismiss(id); }}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 52, padding: "10px 10px 10px 16px", boxSizing: "border-box", borderRadius: cornerOf(16), background: INVERSE, color: ON_INVERSE, pointerEvents: "auto", touchAction: "pan-y", fontSize: 14, lineHeight: 1.4 }}
    >
      {tone !== "default" && <span style={{ display: "grid", flexShrink: 0, "--smoui-accent": "currentColor" } as CSSProperties}>{tone === "loading" ? <Spinner size={18} /> : <Icon name={tone === "success" ? "check" : "exclamation"} size={18} strokeWidth={2.2} />}</span>}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600 }}>{title}</div>
        {description && <div style={{ fontSize: 13, opacity: 0.8 }}>{description}</div>}
      </div>
      {action && <button type="button" onClick={() => { action.onClick(); dismiss(id); }} style={{ height: 32, padding: "0 12px", border: 0, borderRadius: corner(10), background: "color-mix(in srgb, currentColor 18%, transparent)", color: "inherit", font: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer", flexShrink: 0 }}>{action.label}</button>}
      <button type="button" aria-label="Dismiss" onClick={() => dismiss(id)} style={{ display: "grid", placeItems: "center", width: 28, height: 28, padding: 0, border: 0, borderRadius: corner(999), background: "transparent", color: "inherit", cursor: "pointer", flexShrink: 0 }}><Icon name="xMark" size={15} strokeWidth={2} /></button>
    </motion.li>
  );
}

/** Where toasts appear. Mount one near the root, then call toast("Saved") from anywhere. Resting on a toast pauses its timer, and a sideways flick throws it away. */
export function Toaster({ position = "bottom-right", limit = 4 }: ToasterProps) {
  const items = useSyncExternalStore(subscribe, () => list, () => EMPTY);
  const [y, x] = position.split("-");
  const up = y === "bottom";
  return (
    <ol aria-label="Notifications" aria-live="polite" style={{ position: "fixed", zIndex: 1200, [y]: 16, ...(x === "right" ? { right: 16 } : { left: "50%", marginLeft: "calc(min(360px, 100vw - 32px) / -2)" }), width: "min(360px, calc(100vw - 32px))", display: "flex", flexDirection: up ? "column" : "column-reverse", gap: 8, marginTop: 0, marginBottom: 0, padding: 0, listStyle: "none", pointerEvents: "none" }}>
      <AnimatePresence initial={false}>
        {items.slice(0, limit).map((t) => <Row key={t.id} item={t} up={up} />)}
      </AnimatePresence>
    </ol>
  );
}
