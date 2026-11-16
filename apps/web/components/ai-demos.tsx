"use client";

import { useState } from "react";
import { AiOrb, PillNav, type OrbState } from "@ashutoshswamy/smoui";

/** Docs demo: AiOrb with a state switch. */
export function OrbDemo() {
  const [state, setState] = useState<OrbState>("listening");
  return (
    <div className="grid justify-items-center gap-4">
      <AiOrb state={state} size={110} />
      <PillNav
        defaultValue="listening"
        onChange={(id) => setState(id as OrbState)}
        items={[{ id: "idle", label: "Idle" }, { id: "listening", label: "Listening" }, { id: "thinking", label: "Thinking" }, { id: "speaking", label: "Speaking" }]}
      />
    </div>
  );
}
