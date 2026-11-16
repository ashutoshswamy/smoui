"use client";

import { Children, useEffect, useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ComputerDesktopIcon, MoonIcon, SunIcon } from "@heroicons/react/24/outline";

const EVENT = "smoui-theme";
type Theme = "light" | "dark";

const spring = { type: "spring", stiffness: 420, damping: 26 } as const;

function Icon({ k }: { k: "light" | "dark" | "auto" }) {
  const I = k === "light" ? SunIcon : k === "dark" ? MoonIcon : ComputerDesktopIcon;
  return (
    <motion.span
      key={k}
      initial={{ opacity: 0, rotate: -70, scale: 0.5 }}
      animate={{ opacity: 1, rotate: 0, scale: 1 }}
      exit={{ opacity: 0, rotate: 70, scale: 0.5 }}
      transition={spring}
      className="absolute inset-0 grid place-items-center"
    >
      <I width={18} height={18} />
    </motion.span>
  );
}

const btn =
  "grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-bg text-ink transition-colors hover:bg-line/60";

type Pref = Theme | "system";
const OPTIONS: { k: Pref; label: string; I: typeof SunIcon }[] = [
  { k: "light", label: "Light theme", I: SunIcon },
  { k: "system", label: "Match system theme", I: ComputerDesktopIcon },
  { k: "dark", label: "Dark theme", I: MoonIcon },
];

const resolve = (p: Pref): Theme => (p === "system" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : p);

/** Site-wide theme switch: light, system or dark. Persists the choice, and the inline script in the layout applies it before paint. "System" follows the OS live. */
export function SiteThemeSwitch() {
  const [pref, setPref] = useState<Pref>("system");
  const id = useId();

  useEffect(() => {
    try { const v = localStorage.getItem("smoui:theme"); setPref(v === "light" || v === "dark" ? v : "system"); } catch {}
  }, []);
  useEffect(() => {
    if (pref !== "system") return;
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const follow = () => { document.documentElement.dataset.theme = resolve("system"); window.dispatchEvent(new Event(EVENT)); };
    mq.addEventListener("change", follow);
    return () => mq.removeEventListener("change", follow);
  }, [pref]);

  const choose = (next: Pref) => {
    setPref(next);
    document.documentElement.dataset.theme = resolve(next);
    try { next === "system" ? localStorage.removeItem("smoui:theme") : localStorage.setItem("smoui:theme", next); } catch {}
    window.dispatchEvent(new Event(EVENT));
  };

  return (
    <div role="radiogroup" aria-label="Theme" className="relative flex shrink-0 gap-0.5 rounded-full bg-bg p-0.5">
      {OPTIONS.map(({ k, label, I }) => {
        const on = pref === k;
        return (
          <button
            key={k}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={label}
            title={label}
            tabIndex={on ? 0 : -1}
            onClick={() => choose(k)}
            onKeyDown={(e) => {
              const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
              if (!d) return;
              e.preventDefault();
              const to = OPTIONS[(OPTIONS.findIndex((o) => o.k === k) + d + OPTIONS.length) % OPTIONS.length].k;
              choose(to);
              (e.currentTarget.parentElement?.querySelector(`[data-k="${to}"]`) as HTMLElement | null)?.focus();
            }}
            data-k={k}
            className={`relative grid size-8 place-items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-accent ${on ? "text-ink" : "text-ink/50 hover:text-ink"}`}
          >
            {on && <motion.span layoutId={`theme-${id}`} aria-hidden transition={spring} className="absolute inset-0 rounded-full bg-surface shadow-sm" />}
            <I width={16} height={16} className="relative" />
          </button>
        );
      })}
    </div>
  );
}

/** Preview stage for one component with its own theme override: site, then light, then dark. */
export function DemoStage({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [local, setLocal] = useState<Theme | null>(null);
  const next = local === null ? "light" : local === "light" ? "dark" : null;
  const label = local === null ? "Preview in light theme" : local === "light" ? "Preview in dark theme" : "Follow site theme";
  return (
    <div data-theme={local ?? undefined} className={`relative bg-surface text-ink transition-colors ${className}`}>
      <motion.button
        type="button"
        whileTap={{ scale: 0.88 }}
        transition={spring}
        onClick={() => setLocal(next)}
        aria-label={label}
        title={label}
        className={`${btn} absolute right-3 top-3 z-10 !size-8 opacity-70 hover:opacity-100`}
      >
        <AnimatePresence mode="popLayout" initial={false}><Icon key={local ?? "auto"} k={local ?? "auto"} /></AnimatePresence>
      </motion.button>
      {Children.toArray(children)}
    </div>
  );
}
