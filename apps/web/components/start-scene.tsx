"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { CopyCommand, MagneticButton } from "@ashutoshswamy/smoui";
import { CopyButton } from "./copy-button";

type Seg = [text: string, cls?: string];
const K = "text-accent", S = "text-mute";
const LINES: Seg[][] = [
  [["npm i @ashutoshswamy/smoui"]],
  [["import", K], [" { MagneticButton } "], ["from", K], [' "@ashutoshswamy/smoui"', S], [";"]],
  [["<MagneticButton>", K], ["Hover me"], ["</MagneticButton>", K]],
];
const TOTAL = LINES.flat().reduce((a, [t]) => a + t.length, 0);
const CODE = 'npm i @ashutoshswamy/smoui\n\nimport { MagneticButton } from "@ashutoshswamy/smoui";\n\n<MagneticButton>Hover me</MagneticButton>';

/** The whole install in three lines. The code types itself when scrolled into view, then the real component appears under it. */
export function StartScene() {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, amount: 0.4 });
  const [n, setN] = useState(0);
  const [run, setRun] = useState(0);
  const done = n >= TOTAL;

  useEffect(() => {
    if (!seen) return;
    if (reduce) { setN(TOTAL); return; }
    setN(0);
    let k = 0;
    const t = setInterval(() => { k += 1; setN(k); if (k >= TOTAL) clearInterval(t); }, 22);
    return () => clearInterval(t);
  }, [seen, reduce, run]);

  let left = n;
  return (
    <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="min-w-0 lg:col-span-5">
        <h2 className="text-5xl font-semibold tracking-tighter md:text-7xl">Copy in minutes.</h2>
        <p className="mb-8 mt-5 max-w-[36ch] text-lg text-mute md:text-xl">Three lines: install, import, use. Needs React 18 and motion.</p>
        <div className="flex flex-wrap items-center gap-3">
          <div className="w-[320px] max-w-full" style={{ "--smoui-surface": "var(--surface)" } as React.CSSProperties}><CopyCommand command="npm i @ashutoshswamy/smoui" /></div>
          <Link href="/components" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-on-accent transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none">Browse components<ArrowRightIcon width={18} height={18} /></Link>
        </div>
      </div>

      <div ref={box} className="min-w-0 lg:col-span-7">
        <div className="relative overflow-hidden rounded-[40px] bg-surface p-6 md:p-10">
          <motion.div aria-hidden className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-accent blur-3xl" animate={{ opacity: done ? 0.28 : 0.12 }} transition={{ duration: 0.8 }} />
          <div className="relative flex items-center justify-between pb-6">
            <span className="text-sm text-mute">Your project</span>
            <div className="flex gap-2">
              <button type="button" onClick={() => setRun((r) => r + 1)} className="rounded-full bg-bg px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-line/60">Replay</button>
              <CopyButton text={CODE} />
            </div>
          </div>

          <pre aria-label={CODE} className="relative grid gap-5 font-mono text-sm leading-relaxed md:text-base">
            {LINES.map((segs, li) => {
              const out = segs.map(([t, cls], si) => {
                const part = t.slice(0, Math.max(0, left));
                left -= t.length;
                return part ? <span key={si} className={cls}>{part}</span> : null;
              });
              const reached = out.some(Boolean);
              return (
                <code key={li} aria-hidden className="flex min-h-[1.6em] gap-4 whitespace-pre-wrap break-words">
                  <span className="select-none text-mute tabular-nums">{li + 1}</span>
                  <span>{out}{reached && !done && <span className="ml-px inline-block h-[1.1em] w-[2px] translate-y-[3px] animate-pulse bg-accent" />}</span>
                </code>
              );
            })}
          </pre>

          <div className="relative mt-8 grid min-h-[8.5rem] place-items-center rounded-[28px] bg-bg">
            <AnimatePresence>
              {done ? (
                <motion.div key="live" initial={{ opacity: 0, scale: 0.8, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="grid justify-items-center gap-3 py-6">
                  <MagneticButton className="rounded-full bg-accent px-8 py-4 font-medium text-on-accent">Hover me</MagneticButton>
                  <p className="text-sm text-mute">That is the real component. Move closer.</p>
                </motion.div>
              ) : (
                <motion.p key="wait" exit={{ opacity: 0 }} className="text-sm text-mute">Result appears here</motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
