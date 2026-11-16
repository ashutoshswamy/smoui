"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

export interface Way {
  name: string;
  count: number;
  /** Name of the component shown on the stage. */
  sample: string;
  demo: ReactNode;
  /** Every component in the category, for the chips under the stage. */
  items: { name: string; slug: string }[];
}

const EASE = [0.16, 1, 0.3, 1] as const;
const href = (name: string) => `/components?c=${encodeURIComponent(name)}`;

/** The total counts up once when it scrolls into view. */
function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const v = useMotionValue(to); // starts at the real total so the server-rendered HTML (what search engines read) never says 0
  const text = useTransform(v, (n) => Math.round(n).toString());
  useEffect(() => { if (inView && !reduce) { v.set(0); const c = animate(v, to, { duration: 1.4, ease: EASE }); return () => c.stop(); } }, [inView, reduce, to, v]);
  return <span ref={ref} aria-label={String(to)} className="tabular-nums text-accent"><motion.span aria-hidden>{text}</motion.span></span>;
}

/** A directory, not a list: the total counts up, each category is a row with a bar sized by how much it holds, and the stage beside it shows a live component from the one you point at, with every other component in that category as a chip below. On touch widths the rows become a swipeable strip. */
export function IndexScene({ ways, total }: { ways: Way[]; total: number }) {
  const [on, setOn] = useState(0);
  const w = ways[on];
  const max = Math.max(...ways.map((x) => x.count));
  const hoverless = () => typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;

  return (
    <div>
      <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-16">
        <h2 className="text-4xl font-semibold tracking-tighter md:text-6xl lg:col-span-7"><CountUp to={total} /> components,<br />sorted into {ways.length} categories.</h2>
        <p className="max-w-[40ch] text-lg text-mute lg:col-span-5">Point at a category. The stage shows a live component from it, and every other one is a click away.</p>
      </div>

      {/* touch widths: a swipeable strip */}
      <div className="-mx-4 mt-10 flex snap-x gap-2 overflow-x-auto px-4 pb-2 lg:hidden" role="tablist" aria-label="Categories">
        {ways.map((x, i) => (
          <button key={x.name} type="button" role="tab" aria-selected={i === on} onClick={() => setOn(i)} className={`snap-start whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors ${i === on ? "bg-ink font-medium text-bg" : "bg-surface text-mute"}`}>
            {x.name} <span className="ml-1 font-mono text-xs opacity-70">{x.count}</span>
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-12">
        <ul className="hidden gap-1.5 self-start lg:col-span-5 lg:grid">
          {ways.map((x, i) => {
            const active = i === on;
            return (
              <li key={x.name}>
                <Link
                  href={href(x.name)}
                  onPointerEnter={() => setOn(i)}
                  onFocus={() => setOn(i)}
                  onClick={(e) => { if (hoverless() && !active) { e.preventDefault(); setOn(i); } }}
                  className={`group relative block rounded-3xl px-5 py-3.5 outline-none transition-colors duration-200 ${active ? "bg-surface" : "hover:bg-surface/50"}`}
                >
                  <span className="flex items-baseline justify-between gap-4">
                    <span className={`font-display text-2xl font-semibold tracking-tight transition-colors md:text-3xl ${active ? "text-accent" : ""}`}>{x.name}</span>
                    <span className="flex items-center gap-2 font-mono text-sm tabular-nums text-mute">
                      {x.count}
                      <ArrowRightIcon aria-hidden width={16} height={16} className={`transition-all duration-300 ${active ? "translate-x-0 text-accent opacity-100" : "-translate-x-2 opacity-0"}`} />
                    </span>
                  </span>
                  <span aria-hidden className="mt-2.5 block h-1.5 overflow-hidden rounded-full bg-ink/5">
                    <span className={`block h-full origin-left rounded-full transition-[transform,background-color] duration-500 ease-out ${active ? "bg-accent" : "bg-ink/25"}`} style={{ transform: `scaleX(${x.count / max})` }} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="min-w-0 lg:col-span-7">
          <div className="lg:sticky lg:top-8">
            <div className="relative grid min-h-[22rem] place-items-center overflow-hidden rounded-[36px] bg-surface p-6 md:min-h-[30rem] md:p-10">
              <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 55% at 50% 45%, color-mix(in srgb, var(--accent) 14%, transparent), transparent 70%)" }} />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={w.name}
                  initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)", y: 20 }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)", y: 0 }}
                  exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)", y: -20 }}
                  transition={{ duration: 0.32, ease: EASE }}
                  className="relative flex w-full items-center justify-center [&>*]:max-w-full"
                >
                  {w.demo}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 px-1">
              <span className="mr-1 text-sm text-mute">{w.name}</span>
              {w.items.slice(0, 9).map((c) => (
                <Link key={c.slug} href={`/components/${c.slug}`} className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${c.name === w.sample ? "bg-ink text-bg" : "bg-surface text-ink hover:bg-line/70"}`}>{c.name}</Link>
              ))}
              <Link href={href(w.name)} className="ml-1 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-accent underline decoration-2 underline-offset-4">
                All {w.count}<ArrowRightIcon aria-hidden width={14} height={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
