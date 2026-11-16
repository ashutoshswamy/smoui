"use client";

import { useEffect, useState } from "react";
import { AgentPicker, AgentStatusPill, AgentTrace, ApprovalGate, BranchSwitcher, Citation, CostMeter, ErrorRetryCard, FileDiffCard, MemoryPanel, PlanList, QuestionPrompt, RunControls, SubagentPanel, TerminalOutput } from "@ashutoshswamy/smoui";
import type { AgentState, PlanStep, Subagent } from "@ashutoshswamy/smoui";

export const ApprovalDemo = () => (
  <div className="w-full max-w-md">
    <ApprovalGate name="send_email" risk="high" input={{ to: "mara@northfield.co", subject: "Invoice 2041 is overdue", cc: [] }} />
  </div>
);

export function PlanDemo() {
  const [steps, setSteps] = useState<PlanStep[]>([
    { id: "a", title: "Read the failing test", detail: "invoice.spec.ts", status: "done" },
    { id: "b", title: "Find where tax is rounded", status: "running" },
    { id: "c", title: "Patch the rounding", status: "pending" },
    { id: "d", title: "Run the suite", detail: "142 tests", status: "pending" },
    { id: "e", title: "Open a pull request", status: "pending" },
  ]);
  useEffect(() => {
    const t = setTimeout(() => setSteps((s) => s.map((x) => (x.id === "b" ? { ...x, status: "done" } : x.id === "c" ? { ...x, status: "running" } : x))), 3200);
    return () => clearTimeout(t);
  }, []);
  return <div className="w-full max-w-md"><PlanList steps={steps} onReorder={setSteps} onSkip={(id) => setSteps((s) => s.map((x) => (x.id === id ? { ...x, status: "skipped" } : x)))} /></div>;
}

export const TraceDemo = () => (
  <div className="w-full max-w-xl">
    <AgentTrace spans={[
      { id: "r", name: "support_agent", kind: "agent", start: 0, end: 9400, children: [
        { id: "1", name: "plan", kind: "llm", start: 0, end: 1800, tokens: 912 },
        { id: "2", name: "search_orders", kind: "tool", start: 1800, end: 3100 },
        { id: "3", name: "refund_agent", kind: "agent", start: 3100, end: 8200, children: [
          { id: "3a", name: "check_policy", kind: "llm", start: 3100, end: 4700, tokens: 640 },
          { id: "3b", name: "refund_payment", kind: "tool", start: 4700, end: 8200, error: true },
        ] },
        { id: "4", name: "reply", kind: "llm", start: 8200, end: 9400, tokens: 388 },
      ] },
    ]} />
  </div>
);

export function SubagentDemo() {
  const lines = [["Opening repo", "Reading package.json", "Found 3 workspaces", "Indexing src/", "Done: 218 files"], ["Fetching changelog", "Parsing 41 entries", "Matching versions", "Drafting summary"], ["Waiting for slot"]];
  const [n, setN] = useState(1);
  useEffect(() => { const t = setInterval(() => setN((x) => (x >= 5 ? 1 : x + 1)), 1400); return () => clearInterval(t); }, []);
  const agents: Subagent[] = [
    { id: "1", name: "Indexer", task: "Map the workspace and its entry points.", status: n >= 5 ? "done" : "running", log: lines[0].slice(0, n) },
    { id: "2", name: "Changelog reader", task: "Summarise what changed since v3.1.", status: "running", log: lines[1].slice(0, Math.min(n, 4)) },
    { id: "3", name: "Test runner", task: "Run the suite once indexing ends.", status: "queued", log: lines[2] },
  ];
  return <div className="w-full max-w-3xl"><SubagentPanel agents={agents} onCancel={() => undefined} /></div>;
}

const OUT = "\x1b[1mvitest\x1b[0m run\n\n \x1b[32m✓\x1b[0m src/tax.test.ts \x1b[90m(12 tests)\x1b[0m\n \x1b[32m✓\x1b[0m src/invoice.test.ts \x1b[90m(31 tests)\x1b[0m\n \x1b[31m✗\x1b[0m src/refund.test.ts \x1b[90m(9 tests)\x1b[0m\n   \x1b[31mAssertionError\x1b[0m: expected 64 to equal 64.01\n\n Tests  \x1b[31m1 failed\x1b[0m | \x1b[32m51 passed\x1b[0m\n";
export function TerminalDemo() {
  const [running, setRunning] = useState(true);
  useEffect(() => { const t = setTimeout(() => setRunning(false), 2400); return () => clearTimeout(t); }, []);
  return <div className="w-full max-w-lg"><TerminalOutput command="npx vitest run" output={OUT} running={running} exitCode={running ? undefined : 1} maxLines={5} /></div>;
}

export const DiffCardDemo = () => (
  <div className="w-full max-w-lg">
    <FileDiffCard path="src/tax.ts" hunks={[
      { id: "h1", header: "@@ -12,5 +12,5 @@", lines: [{ type: "ctx", text: "export function tax(cents: number) {" }, { type: "del", text: "  return Math.round(cents * 0.0825);" }, { type: "add", text: "  return Math.ceil(cents * 0.0825);" }, { type: "ctx", text: "}" }] },
      { id: "h2", header: "@@ -30,3 +30,6 @@", lines: [{ type: "ctx", text: "export const RATE = 0.0825;" }, { type: "add", text: "// Rounds up so the total never undercharges." }, { type: "add", text: "export const ROUNDING = \"ceil\";" }] },
    ]} />
  </div>
);

export const MemoryDemo = () => (
  <div className="w-full max-w-md">
    <MemoryPanel defaultValue={[
      { id: "1", text: "Prefers short replies with the answer first", source: "Chat, 9 Nov", pinned: true },
      { id: "2", text: "Works in TypeScript and Next.js", source: "Chat, 2 Nov" },
      { id: "3", text: "Based in Lisbon, so uses euros and 24 hour time", source: "Settings" },
    ]} />
  </div>
);

export function StatusDemo() {
  const order: AgentState[] = ["idle", "thinking", "tool", "waiting", "error"];
  const [i, setI] = useState(1);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % order.length), 1800); return () => clearInterval(t); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return <AgentStatusPill state={order[i]} label={order[i] === "tool" ? "Running search_orders" : undefined} />;
}

export function RunDemo() {
  const [status, setStatus] = useState<"running" | "paused" | "done" | "error">("running");
  const [ms, setMs] = useState(41000);
  useEffect(() => { if (status !== "running") return; const t = setInterval(() => setMs((m) => m + 1000), 1000); return () => clearInterval(t); }, [status]);
  return <RunControls status={status} elapsedMs={ms} step={4} steps={9} onPause={() => setStatus("paused")} onResume={() => setStatus("running")} onStop={() => setStatus("error")} onRetry={() => { setMs(0); setStatus("running"); }} />;
}

export const ErrorCardDemo = () => (
  <div className="w-full max-w-md"><ErrorRetryCard name="refund_payment" message="Refund window closed on 2 Oct. The order is 41 days old." input={'{\n  "order": "ORD-20311",\n  "amount": 64\n}'} onSkip={() => undefined} /></div>
);

export const AgentPickerDemo = () => (
  <div className="w-full max-w-2xl">
    <AgentPicker label="Agent" agents={[
      { id: "research", name: "Researcher", description: "Reads sources and writes a cited brief.", tools: ["web_search", "read_page"], meta: "About 3 min, low cost" },
      { id: "coder", name: "Engineer", description: "Edits files and runs your tests.", tools: ["edit_file", "shell"], meta: "About 8 min, medium cost" },
      { id: "ops", name: "Operator", description: "Handles refunds and account changes.", tools: ["refund", "email"], meta: "About 1 min, asks first" },
    ]} />
  </div>
);

export function BranchDemo() {
  const [i, setI] = useState(1);
  const [n, setN] = useState(3);
  return <BranchSwitcher index={i} count={n} onChange={setI} onRegenerate={() => { setN((c) => c + 1); setI(n); }} />;
}

export const CitationDemo = () => (
  <p className="max-w-md text-[15px] leading-7">
    {"Median time to first refund fell from nine days to two after the policy change"}
    <Citation n={1} title="Refund policy changes, Q3 review" href="https://example.com/reports/refunds-q3" snippet="Median time to first refund dropped from 9.1 days to 2.2 days." />
    {", and complaints about delays halved"}
    <Citation n={2} title="Support volume by topic" href="https://example.org/support/volume" />
    {"."}
  </p>
);

export function CostDemo() {
  const [s, setS] = useState(0.62);
  useEffect(() => { const t = setInterval(() => setS((x) => (x > 1.3 ? 0.2 : +(x + 0.07).toFixed(2))), 900); return () => clearInterval(t); }, []);
  return <div className="w-full max-w-xs"><CostMeter spent={s} budget={1.2} tokens={Math.round(s * 41000)} /></div>;
}

export const QuestionDemo = () => (
  <div className="w-full max-w-md"><QuestionPrompt question="Which environment should I deploy to?" allowOther onSkip={() => undefined} options={[{ id: "stg", label: "Staging", hint: "Safe, reset nightly" }, { id: "prod", label: "Production", hint: "Customers will see it" }]} /></div>
);
