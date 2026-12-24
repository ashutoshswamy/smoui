"use client";

import { useId, useSyncExternalStore } from "react";
import { STYLE_NAMES, type StyleName } from "@ashutoshswamy/smoui/styles";

const watch = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributeFilter: ["data-smoui-style"] });
  return () => mo.disconnect();
};
const read = (): StyleName => STYLE_NAMES.find((n) => n === document.documentElement.dataset.smouiStyle) ?? "soft";

const choose = (n: StyleName) => {
  document.documentElement.dataset.smouiStyle = n;
  try { localStorage.setItem("smoui:style", n); } catch {}
};

/** Switches every live component on the site to one named style. The choice sits on <html> and is remembered. */
export function StylePicker() {
  const group = useId();
  const cur = useSyncExternalStore(watch, read, () => "soft" as StyleName);
  return (
    <fieldset data-shell className="flex min-w-0 flex-wrap items-center gap-1 text-sm">
      <legend className="float-left mr-2 text-mute">Style</legend>
      {STYLE_NAMES.map((n) => (
        <label key={n} className="cursor-pointer rounded-lg px-3 py-1.5 capitalize text-mute transition-colors hover:text-ink has-checked:bg-ink has-checked:font-medium has-checked:text-bg has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
          <input type="radio" name={group} value={n} checked={cur === n} onChange={() => choose(n)} className="sr-only" />
          {n}
        </label>
      ))}
    </fieldset>
  );
}
