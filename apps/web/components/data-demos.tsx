"use client";
import { useState } from "react";
import { DataTable, Leaderboard } from "@ashutoshswamy/smoui";

const START = [
  { id: "a", label: "Iris Vale", value: 482 },
  { id: "b", label: "Teo Marsh", value: 431 },
  { id: "c", label: "Noor Haddad", value: 377 },
  { id: "d", label: "Cal Rivers", value: 309 },
  { id: "e", label: "Ada Quill", value: 254 },
];

/** Leaderboard with a button that adds a burst of points to a random row, so the re-ranking is visible. */
export function LeaderboardDemo() {
  const [rows, setRows] = useState(START);
  const bump = () => setRows((r) => r.map((x, i) => (i === Math.floor(Math.random() * r.length) ? { ...x, value: x.value + 60 + Math.floor(Math.random() * 140) } : x)));
  return (
    <div className="grid w-full max-w-sm justify-items-center gap-4">
      <Leaderboard rows={rows} suffix=" pts" />
      <button type="button" onClick={bump} className="rounded-full bg-bg px-4 py-2 text-sm font-medium">Score a point streak</button>
    </div>
  );
}

const PEOPLE = [
  { id: "1", name: "Iris Vale", email: "iris@smoui.dev", role: "Design", status: "Active", seats: 12, detail: "Leads the design system and reviews every motion spec." },
  { id: "2", name: "Teo Marsh", email: "teo@smoui.dev", role: "Frontend", status: "Active", seats: 4, detail: "Owns the component library and the docs site." },
  { id: "3", name: "Noor Haddad", email: "noor@smoui.dev", role: "Research", status: "Invited", seats: 7, detail: "Runs the monthly usability sessions." },
  { id: "4", name: "Cal Rivers", email: "cal@smoui.dev", role: "Motion", status: "Active", seats: 2, detail: "Tunes every spring until it feels right." },
  { id: "5", name: "Ada Quill", email: "ada@smoui.dev", role: "Writing", status: "Paused", seats: 3, detail: "Writes the docs and the release notes." },
  { id: "6", name: "Jon Park", email: "jon@smoui.dev", role: "Accessibility", status: "Active", seats: 5, detail: "Audits contrast, focus order and reduced motion." },
  { id: "7", name: "Mira Chen", email: "mira@smoui.dev", role: "Product", status: "Invited", seats: 9, detail: "Decides what ships and what waits." },
];

/** Table with every feature on: search, sort, paging, selection with a bulk action, and row detail. */
export function DataTableDemo() {
  const [rows, setRows] = useState(PEOPLE);
  return (
    <div className="w-full max-w-3xl">
      <DataTable
        selectable
        searchable
        pageSize={5}
        columns={[
          { key: "name", label: "Member", type: "person", subKey: "email", sortable: true, width: "1.6fr" },
          { key: "role", label: "Team", sortable: true, width: "1fr" },
          { key: "status", label: "Status", type: "status", tones: { Active: "good", Invited: "info", Paused: "warn" }, sortable: true, width: "110px" },
          { key: "seats", label: "Seats", type: "number", sortable: true, width: "80px" },
        ]}
        rows={rows}
        actions={(ids) => <button type="button" onClick={() => setRows((r) => r.filter((x) => !ids.includes(x.id)))} className="rounded-full bg-white/15 px-3.5 py-1.5 text-[13px] font-semibold">Remove</button>}
      />
    </div>
  );
}
