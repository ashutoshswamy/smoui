import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { Portal, useAnchored, useDismiss } from "./overlay";
import { Spinner } from "./spinner";
import { corner, EDGE, FADE_BLUR, FILL2, FILL3, NEGATIVE, POSITIVE, RING, SPRING, SURFACE } from "./tokens";
import { useCorner } from "./style-provider";

export interface Address {
  line1: string;
  city?: string;
  region?: string;
  postcode?: string;
  country?: string;
}

export interface AddressAutocompleteProps {
  /** Your lookup (Places, Mapbox, your own table). Sync or async; stale answers are dropped. */
  source: (query: string) => Address[] | Promise<Address[]>;
  label: string;
  value?: Address | null;
  defaultValue?: Address | null;
  onChange?: (address: Address | null) => void;
  placeholder?: string;
  /** Characters before the first lookup. */
  minChars?: number;
  className?: string;
}

const rest = (a: Address) => [a.city, [a.region, a.postcode].filter(Boolean).join(" "), a.country].filter(Boolean).join(", ");
const whole = (a: Address) => [a.line1, rest(a)].filter(Boolean).join(", ");

/** Type a street and pick from live suggestions. Lookups wait for a pause, show a spinner, drop stale answers, and the match stays bold. Picking confirms the full address underneath; a clear button starts over. */
export function AddressAutocomplete({ source, label, value, defaultValue = null, onChange, placeholder = "Start typing a street", minChars = 3, className }: AddressAutocompleteProps) {
  const cornerOf = useCorner();
  const reduce = useReducedMotion();
  const id = useId();
  const [inner, setInner] = useState<Address | null>(defaultValue);
  const picked = value === undefined ? inner : value;
  const [text, setText] = useState(picked?.line1 ?? "");
  const [rows, setRows] = useState<Address[]>([]);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [open, setOpen] = useState(false);
  const [hot, setHot] = useState(0);
  const [focus, setFocus] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const run = useRef(0);
  const q = text.trim();
  const search = open && !picked && q.length >= minChars;
  const show = search && open && state !== "error" && (state !== "loading" || rows.length > 0); // keep last rows up while refetching
  const pos = useAnchored(show, field, panel); // anchor only once the panel exists, else the 20-frame retry gives up before results arrive
  useDismiss(open, () => setOpen(false), root, panel);

  useEffect(() => {
    if (!search) { setRows([]); setState("idle"); return; }
    const mine = ++run.current;
    setState("loading");
    const t = setTimeout(async () => {
      try {
        const out = await source(q);
        if (mine !== run.current) return;
        setRows(out); setHot(0); setState("idle");
      } catch {
        if (mine === run.current) { setRows([]); setState("error"); }
      }
    }, 220);
    return () => clearTimeout(t);
  }, [q, search]); // eslint-disable-line react-hooks/exhaustive-deps

  const choose = (a: Address | null) => {
    if (value === undefined) setInner(a);
    setText(a?.line1 ?? ""); setOpen(false); onChange?.(a);
  };
  const edit = (t: string) => {
    if (picked) { if (value === undefined) setInner(null); onChange?.(null); } // typing over a confirmed address un-confirms it
    setText(t); setOpen(true);
  };

  return (
    <div ref={root} className={className} style={{ display: "grid", gap: 8, minWidth: 280 }}>
      <label htmlFor={id} style={{ fontSize: 13, fontWeight: 600 }}>{label}</label>
      <div ref={field} style={{ position: "relative", display: "flex", alignItems: "center", height: 48, borderRadius: corner(16), background: focus ? FILL3 : FILL2, boxShadow: RING(focus), transition: "background .2s, box-shadow .15s" }}>
        <span aria-hidden style={{ display: "grid", marginLeft: 14, opacity: picked ? 0.9 : 0.5, color: picked ? POSITIVE : "inherit", transition: "color .2s, opacity .2s" }}><Icon name={picked ? "mapPinSolid" : "mapPin"} size={18} /></span>
        <input
          ref={input}
          id={id}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={search && open}
          aria-controls={`${id}-list`}
          aria-activedescendant={search && open && rows[hot] ? `${id}-o${hot}` : undefined}
          autoComplete="street-address"
          spellCheck={false}
          value={text}
          placeholder={placeholder}
          onFocus={() => { setFocus(true); setOpen(true); }}
          onBlur={() => setFocus(false)}
          onChange={(e) => edit(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); setOpen(true); setHot((i) => (rows.length ? (i + (e.key === "ArrowDown" ? 1 : rows.length - 1)) % rows.length : 0)); }
            if (e.key === "Enter" && search && open && rows[hot]) { e.preventDefault(); choose(rows[hot]); }
          }}
          style={{ flex: 1, minWidth: 0, height: "100%", border: 0, outline: "none", background: "transparent", color: "inherit", font: "inherit", fontSize: 16, padding: "0 8px 0 10px" }}
        />
        <span style={{ display: "grid", placeItems: "center", width: 40, marginRight: 4 }}>
          <AnimatePresence initial={false} mode="wait">
            {state === "loading" && search ? (
              <motion.span key="s" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={FADE_BLUR.opacity} style={{ display: "grid" }}><Spinner size={16} label="Looking up addresses" /></motion.span>
            ) : text ? (
              <motion.button key="x" type="button" aria-label={`Clear ${label}`} onClick={() => { choose(null); setText(""); input.current?.focus(); }} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} whileTap={{ scale: 0.88 }} transition={SPRING.pop}
                style={{ width: 28, height: 28, border: 0, borderRadius: corner(999), background: FILL3, color: "inherit", cursor: "pointer", display: "grid", placeItems: "center", padding: 0 }}><Icon name="xMark" size={14} strokeWidth={2.4} /></motion.button>
            ) : null}
          </AnimatePresence>
        </span>
      </div>
      <div aria-live="polite" style={{ minHeight: 18, fontSize: 13 }}>
        <AnimatePresence initial={false} mode="wait">
          {picked ? (
            <motion.span key="ok" initial={reduce ? false : { opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={FADE_BLUR.opacity} style={{ display: "block", opacity: 0.75 }}>{rest(picked) || whole(picked)}</motion.span>
          ) : state === "error" ? (
            <motion.span key="err" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: "block", color: NEGATIVE }}>Lookup failed. Keep typing to try again.</motion.span>
          ) : null}
        </AnimatePresence>
      </div>
      {show && (
        <Portal anchor={field}>
          <motion.div
            ref={panel}
            id={`${id}-list`}
            role="listbox"
            aria-label={label}
            initial={reduce ? false : { opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={reduce ? { duration: 0 } : SPRING.settle}
            style={{ position: "absolute", left: pos?.x ?? 0, top: pos?.y ?? 0, width: field.current?.offsetWidth ?? 280, maxWidth: "calc(100vw - 16px)", visibility: pos ? "visible" : "hidden", pointerEvents: "auto", maxHeight: 300, overflowY: "auto", padding: 6, borderRadius: corner(20), background: SURFACE, boxShadow: EDGE, transformOrigin: "top" }}
          >
            {rows.length ? rows.map((a, i) => {
              const at = a.line1.toLocaleLowerCase().indexOf(q.toLocaleLowerCase());
              return (
                <div key={whole(a)} id={`${id}-o${i}`} role="option" aria-selected={hot === i} onPointerEnter={() => setHot(i)} onPointerDown={(e) => e.preventDefault()} onClick={() => choose(a)}
                  style={{ position: "relative", minHeight: 52, padding: "6px 12px", display: "flex", alignItems: "center", gap: 10, borderRadius: corner(14), cursor: "pointer", fontSize: 14 }}>
                  {hot === i && <motion.span layoutId={`${id}-hl`} aria-hidden transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(14), background: FILL3 }} />}
                  <span aria-hidden style={{ position: "relative", display: "grid", opacity: 0.5 }}><Icon name="mapPin" size={18} /></span>
                  <span style={{ position: "relative", display: "grid", minWidth: 0 }}>
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {at < 0 ? a.line1 : <>{a.line1.slice(0, at)}<b style={{ fontWeight: 700 }}>{a.line1.slice(at, at + q.length)}</b>{a.line1.slice(at + q.length)}</>}
                    </span>
                    <span style={{ fontSize: 12, opacity: 0.6, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{rest(a)}</span>
                  </span>
                </div>
              );
            }) : <motion.div role="status" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={FADE_BLUR.opacity} style={{ padding: "14px 12px", fontSize: 14, opacity: 0.65 }}>No address found for &ldquo;{q}&rdquo;</motion.div>}
          </motion.div>
        </Portal>
      )}
    </div>
  );
}
