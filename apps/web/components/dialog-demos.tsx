"use client";
import { useState } from "react";
import { ConfirmPopover, ContextMenu, Dialog } from "@ashutoshswamy/smoui";

const trigger = "rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg";
const quiet = "rounded-full bg-bg px-5 py-2.5 text-sm font-medium";

/** Three dialogs: informational, a destructive alert with an async confirm that fails once, and a long scrolling one. */
export function DialogDemo() {
  let tries = 0;
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Dialog
        trigger="Invite a teammate"
        triggerClassName={trigger}
        title="Invite a teammate"
        description="They get edit access to this workspace."
        confirmLabel="Send invite"
        onConfirm={() => new Promise((r) => setTimeout(r, 900))}
      >
        Invites expire after seven days. You can revoke one from Settings at any point.
      </Dialog>
      <Dialog
        alert
        tone="danger"
        trigger="Delete project"
        triggerClassName={quiet}
        size="sm"
        title="Delete this project?"
        description="This removes 12 files. You can restore it for 30 days."
        confirmLabel="Delete"
        onConfirm={() => new Promise((res, rej) => setTimeout(() => (++tries % 2 ? rej(new Error("x")) : res(null)), 900))}
      />
      <Dialog trigger="Terms" triggerClassName={quiet} size="lg" title="Terms of use" description="Last updated 4 March." footer={<button data-close type="button" className={trigger}>Got it</button>}>
        {Array.from({ length: 8 }, (_, i) => (
          <p key={i} className="mb-3 opacity-80">Section {i + 1}. The header and the footer stay where they are while this text scrolls beneath them, so the way out is always in view.</p>
        ))}
      </Dialog>
    </div>
  );
}

export function ContextMenuDemo() {
  const [said, setSaid] = useState("");
  const say = (t: string) => () => setSaid(t);
  return (
    <ContextMenu
      className="grid h-56 w-full max-w-md place-items-center rounded-3xl bg-line p-6 text-center"
      items={[
        { label: "Open", hint: "Enter", onSelect: say("Opened") },
        { label: "Rename", hint: "F2", onSelect: say("Renamed") },
        { label: "Duplicate", hint: "Ctrl+D", onSelect: say("Duplicated") },
        { label: "Move to archive", disabled: true },
        { label: "Delete", danger: true, separated: true, onSelect: say("Moved to trash") },
      ]}
    >
      <p className="text-sm text-mute" aria-live="polite">{said || "Right-click here, long-press on touch, or focus and press the Menu key."}</p>
    </ContextMenu>
  );
}

export function ConfirmPopoverDemo() {
  let tries = 0;
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <ConfirmPopover title="Delete this project?" description="Its files and history go with it." tone="danger" confirmLabel="Delete" onConfirm={async () => { await new Promise((r) => setTimeout(r, 900)); if (tries++ === 0) throw new Error("x"); }}>Delete project</ConfirmPopover>
      <ConfirmPopover title="Publish now?" description="Everyone with the link will see it." confirmLabel="Publish" onConfirm={() => new Promise((r) => setTimeout(r, 600))}>Publish</ConfirmPopover>
    </div>
  );
}
