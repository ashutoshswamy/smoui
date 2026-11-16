"use client";

import { useState } from "react";
import { ActivityFeed, Avatar, NotificationBell, ProgressBar, Sidebar, Tour } from "@ashutoshswamy/smoui";
import type { FeedItem } from "@ashutoshswamy/smoui";

const BOX = "grid h-16 place-items-center rounded-2xl bg-surface text-sm font-medium";

export function ProgressBarDemo() {
  const [value, setValue] = useState(64);
  const [unknown, setUnknown] = useState(false);
  return <div className="grid w-full max-w-xs gap-4">
    <ProgressBar value={unknown ? undefined : value} label={unknown ? "Preparing upload" : "Upload progress"} showValue />
    <div className="flex gap-2">
      <button type="button" onClick={() => { setUnknown(false); setValue((n) => n >= 100 ? 0 : Math.min(100, n + 18)); }} className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-on-accent">Advance</button>
      <button type="button" onClick={() => setUnknown((u) => !u)} className="rounded-full bg-bg px-4 py-2 text-sm font-medium">{unknown ? "Known length" : "Unknown length"}</button>
    </div>
  </div>;
}

export function NotificationBellDemo() {
  const [count, setCount] = useState(4);
  return <div className="flex items-center gap-4">
    <NotificationBell count={count} onClick={() => setCount(0)} />
    <button type="button" onClick={() => setCount((n) => n + 1)} className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-on-accent">Add alert</button>
  </div>;
}

/** The tour spotlights real elements, so the demo carries its own targets. */
export function TourDemo() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <div className="grid grid-cols-3 gap-3">
        <div data-tour="t-a" className={BOX}>Inbox</div>
        <div data-tour="t-b" className={BOX}>Reports</div>
        <div data-tour="t-c" className={BOX}>Settings</div>
      </div>
      <div className="flex justify-center">
        <Tour
          trigger="Start tour"
          triggerClassName="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg"
          steps={[
            { target: '[data-tour="t-a"]', title: "Your inbox", body: "New messages land here first. Press J and K to move through them." },
            { target: '[data-tour="t-b"]', title: "Reports", body: "Weekly numbers arrive every Monday, already charted." },
            { target: '[data-tour="t-c"]', title: "Settings", body: "Invite teammates and change your plan any time." },
          ]}
        />
      </div>
    </div>
  );
}

const NEXT: Omit<FeedItem, "id">[] = [
  { name: "Ada Okafor", action: "merged", target: "Add spring presets", time: "just now", icon: "check" },
  { name: "Jon Park", action: "opened", target: "Fix tab focus ring", time: "just now", icon: "plus" },
  { name: "Mira Chen", action: "commented on", target: "Dialog motion", time: "just now", icon: "send", detail: "The close spring feels a touch slow. Try 320 stiffness." },
];

/** The feed shows new items sliding in, so the demo adds them on a button. */
export function FeedDemo() {
  const [items, setItems] = useState<FeedItem[]>([
    { id: "a", name: "Mira Chen", action: "released", target: "v0.4.0", time: "2 hours ago", icon: "sparkles" },
    { id: "b", name: "Jon Park", action: "commented on", target: "Kanban drop slot", time: "Yesterday", icon: "send", detail: "Love the way the others slide apart." },
    { id: "c", name: "Ada Okafor", action: "starred", target: "smoui", time: "Yesterday", icon: "star" },
  ]);
  const [n, setN] = useState(0);
  return (
    <div className="w-full max-w-sm">
      <div className="mb-4 flex justify-end">
        <button className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-bg" onClick={() => { setItems((l) => [{ ...NEXT[n % NEXT.length], id: `n${n}` }, ...l]); setN(n + 1); }}>New activity</button>
      </div>
      <ActivityFeed items={items} />
    </div>
  );
}

export function SidebarDemo() {
  return (
    <Sidebar
      height={440}
      title="Studio"
      footer={(collapsed) => collapsed
        ? <Avatar name="Mira Chen" size={32} />
        : <span className="flex items-center gap-2.5"><Avatar name="Mira Chen" size={32} /><span className="min-w-0"><b className="block truncate text-[13px] font-semibold">Mira Chen</b><span className="block text-xs opacity-60">Design lead</span></span></span>}
      items={[
        { id: "home", label: "Home", icon: "home", section: "Workspace" }, { id: "inbox", label: "Inbox", icon: "inbox", badge: 4 },
        { id: "reports", label: "Reports", icon: "chartBar" }, { id: "team", label: "Team", icon: "users", section: "Manage" }, { id: "settings", label: "Settings", icon: "cog" },
      ]}
    />
  );
}
