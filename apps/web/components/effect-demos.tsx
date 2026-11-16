"use client";
import { useRef, useState } from "react";
import { Reveal, ScrollProgress, SegmentedControl } from "@ashutoshswamy/smoui";

export function ScrollProgressDemo() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <div className="relative w-full max-w-sm">
      <div className="absolute inset-x-0 top-0 z-10 rounded-t-[20px] bg-surface px-5 pb-2 pt-3">
        <ScrollProgress variant="bar" container={box} />
      </div>
      <div ref={box} className="h-56 overflow-y-auto rounded-[20px] bg-surface px-5 pb-5 pt-9 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden text-sm leading-relaxed">
        {Array.from({ length: 14 }, (_, i) => (
          <p key={i} className="mb-3 opacity-70">Scroll this panel. The bar and ring follow your progress; point at the ring to go back to the top.</p>
        ))}
      </div>
      <div className="absolute bottom-3 right-3">
        <ScrollProgress container={box} />
      </div>
    </div>
  );
}

const EFFECTS = [{ value: "rise", label: "Rise" }, { value: "clip", label: "Clip" }, { value: "scale", label: "Scale" }];
const STEPS = [["Brief", "Define the one moment worth animating."], ["Block", "Lay out the static state first."], ["Move", "Add motion that carries meaning."], ["Ship", "Respect reduced motion, then release."]];

/** Reveal only fires on scroll, so the demo carries its own effect switch and a replay button. */
export function RevealDemo() {
  const [effect, setEffect] = useState<"rise" | "clip" | "scale">("rise");
  const [run, setRun] = useState(0);
  return (
    <div className="grid w-full max-w-sm gap-5">
      <div className="flex items-center justify-between gap-3">
        <SegmentedControl label="Effect" options={EFFECTS} value={effect} onChange={(v) => { setEffect(v as typeof effect); setRun((n) => n + 1); }} />
        <button type="button" onClick={() => setRun((n) => n + 1)} className="rounded-full bg-bg px-4 py-2 text-sm font-medium">Replay</button>
      </div>
      <Reveal key={`${effect}-${run}`} effect={effect} className="grid gap-3">
        {STEPS.map(([t, d]) => (
          <div key={t} className="rounded-2xl bg-bg p-4">
            <p className="text-sm font-semibold">{t}</p>
            <p className="mt-0.5 text-sm text-mute">{d}</p>
          </div>
        ))}
      </Reveal>
    </div>
  );
}
