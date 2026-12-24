import type { CSSProperties, ReactNode, RefObject } from "react";
import { useContext, useEffect, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import { StyleContext } from "./style-provider";
import { styleVars } from "./styles";
import { INK } from "./tokens";

/** Renders into document.body and carries over the nearest data-theme of its anchor, so previews keep their theme override, along with the StyleProvider's variables. Internal. */
export function Portal({ anchor, children, z = 1000 }: { anchor?: RefObject<HTMLElement | null>; children: ReactNode; z?: number }) {
  const look = useContext(StyleContext);
  const [theme, setTheme] = useState<string | undefined>(undefined);
  const [ready, setReady] = useState(false);
  useLayoutEffect(() => {
    setTheme(anchor?.current?.closest("[data-theme]")?.getAttribute("data-theme") ?? undefined);
    setReady(true);
  }, [anchor]);
  if (!ready) return null;
  return createPortal(<div data-theme={theme} style={{ ...(look && styleVars(look)), position: "fixed", inset: 0, zIndex: z, color: INK, colorScheme: theme === "dark" ? "dark" : theme === "light" ? "light" : undefined, pointerEvents: "none" } as CSSProperties}>{children}</div>, document.body);
}

const FOCUSABLE = 'a[href],button:not([disabled]),textarea,input,select,[tabindex]:not([tabindex="-1"])';

/** Escape to close, body scroll lock, focus in and restore out, Tab kept inside. Internal. */
export function useOverlay(open: boolean, onClose: () => void, panel: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => {
      const el = panel.current;
      (el?.querySelector<HTMLElement>("[autofocus],[data-autofocus]") ?? el?.querySelector<HTMLElement>(FOCUSABLE) ?? el)?.focus({ preventScroll: true });
    });
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); onClose(); }
      if (e.key === "Tab" && panel.current) {
        const f = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((n) => n.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", key);
      document.body.style.overflow = overflow;
      prev?.focus?.({ preventScroll: true });
    };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
}

export interface Anchored { x: number; y: number; side: "top" | "bottom"; ox: number }

/** Where to put a floating panel beside its anchor: flips to the other side when it would leave the screen, clamps to the viewport, follows scroll and resize. Internal. */
export function useAnchored(open: boolean, anchor: RefObject<HTMLElement | null>, panel: RefObject<HTMLElement | null>, side: "top" | "bottom" = "bottom", align: "start" | "center" | "end" = "start", gap = 8) {
  const [pos, setPos] = useState<Anchored | null>(null);
  useLayoutEffect(() => {
    if (!open) { setPos(null); return; }
    let tries = 0, raf = 0;
    const calc = () => {
      const a = anchor.current?.getBoundingClientRect(), p = panel.current;
      if (!a || !p) { if (tries++ < 20) raf = requestAnimationFrame(calc); return; } // the panel mounts a frame after the portal
      const w = p.offsetWidth, h = p.offsetHeight, vh = window.innerHeight, vw = window.innerWidth;
      let s = side;
      if (s === "bottom" && a.bottom + gap + h > vh - 8 && a.top - gap - h > 8) s = "top";
      else if (s === "top" && a.top - gap - h < 8) s = "bottom";
      let x = align === "start" ? a.left : align === "end" ? a.right - w : a.left + a.width / 2 - w / 2;
      x = Math.max(8, Math.min(vw - w - 8, x));
      const y = s === "bottom" ? a.bottom + gap : a.top - gap - h;
      const ox = a.left + a.width / 2 - x;
      setPos((o) => (o && o.x === x && o.y === y && o.side === s && o.ox === ox ? o : { x, y, side: s, ox }));
    };
    calc();
    window.addEventListener("resize", calc);
    window.addEventListener("scroll", calc, true);
    const ro = new ResizeObserver(calc);
    if (panel.current) ro.observe(panel.current);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", calc); window.removeEventListener("scroll", calc, true); ro.disconnect(); };
  }, [open, side, align, gap]); // eslint-disable-line react-hooks/exhaustive-deps
  return pos;
}

/** Close on Escape or a press outside both refs. Internal. */
export function useDismiss(open: boolean, onClose: () => void, ...refs: RefObject<HTMLElement | null>[]) {
  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => { if (!refs.some((r) => r.current?.contains(e.target as Node))) onClose(); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", down); document.removeEventListener("keydown", key); };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
}
