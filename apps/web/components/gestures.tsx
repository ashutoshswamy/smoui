"use client";

import Link from "next/link";
import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { FitStage } from "./fit-stage";

export interface Gesture {
  verb: string;
  /** What the movement tells you. */
  answer: string;
  href: string;
  name: string;
  demo: ReactNode;
}

/**
 * Six panels in a row, one always open: the closed ones are strips of the brand colour, each a shade deeper than the last, and the open one holds the live component.
 * Side by side on wide screens, stacked on narrow ones.
 */
export function Gestures({ items }: { items: Gesture[] }) {
  const id = useId();
  const [open, setOpen] = useState(0);
  return (
    <div className="flex flex-col gap-2 lg:min-h-[44rem] lg:flex-row">
      {items.map((g, i) => {
        const on = i === open;
        return (
          // Every panel has the same basis and only flex-grow changes, so the row keeps its full width while one hands its space to the next.
          <article
            key={g.verb}
            style={on ? undefined : ({ "--shade": `${100 - i * 9}%` } as CSSProperties)}
            className={`relative flex min-w-0 flex-col overflow-hidden rounded-xl motion-safe:transition-[flex-grow,background-color] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.16,1,.3,1)] lg:basis-[7.5rem] ${on ? "bg-surface lg:grow" : "cobalt gesture-strip lg:grow-0"}`}
          >
            <h3 className={on ? "" : "flex-1"}>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(i)}
                className={`flex w-full rounded-xl text-left font-semibold tracking-tight focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent ${on ? "cursor-default px-5 pt-5 text-4xl md:px-8 md:pt-7 md:text-5xl" : "h-full cursor-pointer items-center justify-between p-4 text-xl lg:flex-col lg:items-start"}`}
              >
                {g.verb}
                {!on && <PlusIcon aria-hidden width={22} height={22} strokeWidth={2} />}
              </button>
            </h3>
            <div id={`${id}-${i}`} hidden={!on} className={on ? "flex flex-1 flex-col" : undefined}>
              {on && (
                <>
                  {/* Waits for the panel to finish opening, so the component is measured at its final width. */}
                  <div className="rise flex flex-1 items-center px-4 py-8 md:px-8" style={{ "--i": 3 } as CSSProperties}><FitStage>{g.demo}</FitStage></div>
                  <p className="rise max-w-[56ch] px-5 pb-6 text-mute md:px-8 md:pb-8" style={{ "--i": 4 } as CSSProperties}>{g.answer} <Link href={g.href} className="font-medium text-ink underline">{g.name}</Link></p>
                </>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
