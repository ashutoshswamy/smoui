import { Icon } from "./icon";
import { Btn, clock } from "./agent-kit";
import { corner, EDGE, FILL1, NEGATIVE, POSITIVE } from "./tokens";

export interface RunControlsProps {
  status: "running" | "paused" | "done" | "error";
  /** Time since the run started, in ms. You drive it; the bar only formats it. */
  elapsedMs: number;
  step?: number;
  steps?: number;
  onPause?: () => void;
  onResume?: () => void;
  onStop?: () => void;
  onRetry?: () => void;
  className?: string;
}

/** Controls for a run in progress: pause or resume, stop, then retry once it has ended. Shows elapsed time and step count beside them. */
export function RunControls({ status, elapsedMs, step, steps, onPause, onResume, onStop, onRetry, className }: RunControlsProps) {
  const live = status === "running" || status === "paused";
  return (
    <div className={className} role="group" aria-label="Run controls" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: 6, borderRadius: corner(18), background: FILL1, boxShadow: EDGE }}>
      {live ? (
        <>
          {status === "running"
            ? <Btn variant="solid" label="Pause" onClick={onPause}><Icon name="pauseSolid" size={16} />Pause</Btn>
            : <Btn variant="solid" label="Resume" onClick={onResume}><Icon name="playSolid" size={16} />Resume</Btn>}
          <Btn variant="danger" label="Stop" onClick={onStop}><Icon name="stopSolid" size={16} />Stop</Btn>
        </>
      ) : <Btn variant="solid" label="Retry" onClick={onRetry}><Icon name="refresh" size={16} strokeWidth={2.2} />Retry</Btn>}
      <span aria-live="polite" style={{ display: "grid", padding: "0 10px 0 4px", fontSize: 12, lineHeight: 1.35, fontVariantNumeric: "tabular-nums" }}>
        <span style={{ fontWeight: 600, color: status === "error" ? NEGATIVE : status === "done" ? POSITIVE : undefined }}>{status === "paused" ? "Paused" : status === "done" ? "Finished" : status === "error" ? "Stopped with an error" : "Running"} {clock(elapsedMs)}</span>
        {steps !== undefined && <span style={{ opacity: 0.6 }}>Step {Math.min(step ?? 0, steps)} of {steps}</span>}
      </span>
    </div>
  );
}
