"use client";

import type { ReactNode } from "react";
import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

/** Underlined tabs for the docs. Every panel is in the HTML, so search engines and find-in-page see the hidden ones too. */
export function Tabbed({ label, tabs }: { label: string; tabs: { id: string; name: string; content: ReactNode }[] }) {
  const [on, setOn] = useState(tabs[0].id);
  const uid = useId();
  const reduce = useReducedMotion();
  const key = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + tabs.length) % tabs.length;
    setOn(tabs[n].id);
    (e.currentTarget.parentElement?.children[n] as HTMLElement | undefined)?.focus();
  };
  return (
    <div className="min-w-0">
      <div role="tablist" aria-label={label} className="mb-3 flex gap-5 border-b border-line text-sm font-medium">
        {tabs.map((t, i) => (
          <button key={t.id} type="button" role="tab" id={`${uid}-${t.id}-tab`} aria-controls={`${uid}-${t.id}`} aria-selected={on === t.id} tabIndex={on === t.id ? 0 : -1} onClick={() => setOn(t.id)} onKeyDown={(e) => key(e, i)} className={`relative pb-2.5 pt-1 transition-colors ${on === t.id ? "text-ink" : "text-mute hover:text-ink"}`}>
            {t.name}
            {on === t.id && <motion.span aria-hidden layoutId={`${uid}-line`} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-x-0 -bottom-px h-0.5 bg-ink" />}
          </button>
        ))}
      </div>
      {tabs.map((t) => <div key={t.id} role="tabpanel" id={`${uid}-${t.id}`} aria-labelledby={`${uid}-${t.id}-tab`} hidden={on !== t.id}>{t.content}</div>)}
    </div>
  );
}
