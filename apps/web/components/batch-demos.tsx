"use client";
import { useEffect, useState } from "react";
import { PlayButton } from "@ashutoshswamy/smoui";

/** Fake playback: a minute-long track that fills the ring while playing and loops. */
export function PlayDemo() {
  const [on, setOn] = useState(false);
  const [p, setP] = useState(0.18);
  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => setP((v) => (v >= 1 ? 0 : v + 0.01)), 250);
    return () => clearInterval(t);
  }, [on]);
  return <PlayButton playing={on} onChange={setOn} progress={p} size={72} />;
}

import { PromptEnhancer } from "@ashutoshswamy/smoui";

/** Stands in for a model call: waits a beat, then returns a fuller version of the draft. */
export function EnhanceDemo() {
  return (
    <PromptEnhancer
      defaultValue="a logo for my coffee shop"
      onEnhance={async (d) => {
        await new Promise((r) => setTimeout(r, 1100));
        return `Design a clean, modern logo for a neighbourhood coffee shop. Brief: ${d}. Warm, friendly mood, a simple mark that still reads at favicon size, one accent colour on a neutral base, and a wordmark in a rounded sans.`;
      }}
    />
  );
}
