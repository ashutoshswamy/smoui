"use client";

import { useState } from "react";
import { BoldIcon, CloudArrowUpIcon, GlobeAltIcon, ItalicIcon, PlusIcon, StarIcon, UnderlineIcon } from "@heroicons/react/24/outline";
import {
  Alert, Badge, Button, ButtonGroup, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Collapsible, Field, Input, Item, Kbd, NativeSelect, RadioGroup, ScrollArea, Separator,
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Textarea, Toaster, Toggle, ToggleButton, ToggleGroup, toast,
} from "@ashutoshswamy/smoui";

const icon = { width: 18, height: 18, strokeWidth: 2 } as const;
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export function ButtonDemo() {
  const [busy, setBusy] = useState(false);
  return (
    <div className="flex max-w-sm flex-wrap items-center justify-center gap-2">
      <Button loading={busy} onClick={async () => { setBusy(true); await wait(1400); setBusy(false); }}>Save changes</Button>
      <Button variant="secondary">Preview</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="danger">Delete</Button>
      <Button variant="secondary" size="icon" aria-label="Add"><PlusIcon {...icon} /></Button>
    </div>
  );
}

export const ButtonGroupDemo = () => (
  <ButtonGroup label="History">
    <Button variant="secondary">Undo</Button>
    <Button variant="secondary">Redo</Button>
    <Button variant="secondary">Reset</Button>
  </ButtonGroup>
);

export const InputDemo = () => (
  <div className="grid w-72 gap-2">
    <Input aria-label="Full name" placeholder="Full name" />
    <Input aria-label="Website" before="https://" defaultValue="smoui.ashutoshswamy.in" />
    <Input aria-label="Search files" placeholder="Search files" after={<Kbd keys="/" />} />
  </div>
);

export const TextareaDemo = () => <div className="w-80 max-w-full"><Textarea aria-label="Notes" placeholder="Write a few lines and watch it grow" maxRows={7} /></div>;

export function FieldDemo() {
  const [v, setV] = useState("");
  const [left, setLeft] = useState(false);
  const bad = left && v !== "" && !/^\S+@\S+\.\S+$/.test(v);
  return (
    <div className="grid w-80 max-w-full gap-5">
      <Field label="Work email" required hint="We send the receipt here." error={bad ? "Enter an address like name@company.com." : undefined}>
        <Input type="email" autoComplete="off" value={v} onChange={(e) => setV(e.target.value)} onBlur={() => setLeft(true)} />
      </Field>
      <Field label="Message"><Textarea minRows={2} /></Field>
    </div>
  );
}

export const NativeSelectDemo = () => (
  <div className="w-64">
    <NativeSelect aria-label="Region" defaultValue="eu">
      <option value="us">United States</option>
      <option value="eu">Europe</option>
      <option value="in">India</option>
    </NativeSelect>
  </div>
);

export const RadioGroupDemo = () => (
  <div className="w-72">
    <RadioGroup label="Email frequency" defaultValue="weekly" options={[
      { value: "all", label: "Everything", description: "Every comment and mention" },
      { value: "weekly", label: "Weekly summary", description: "One email on Monday" },
      { value: "none", label: "Nothing" },
    ]} />
  </div>
);

export const ToggleButtonDemo = () => (
  <div className="flex gap-2">
    <ToggleButton aria-label="Star" defaultPressed><StarIcon {...icon} /></ToggleButton>
    <ToggleButton>Follow</ToggleButton>
  </div>
);

export const ToggleGroupDemo = () => (
  <ToggleGroup label="Text style" defaultValue={["bold"]} items={[
    { value: "bold", label: "Bold", content: <BoldIcon {...icon} /> },
    { value: "italic", label: "Italic", content: <ItalicIcon {...icon} /> },
    { value: "underline", label: "Underline", content: <UnderlineIcon {...icon} /> },
  ]} />
);

export const CardPartsDemo = () => (
  <Card className="w-80 max-w-full">
    <CardHeader><CardTitle>Invite your team</CardTitle><CardDescription>They get access as soon as they accept.</CardDescription></CardHeader>
    <CardContent><Input type="email" aria-label="Email address" placeholder="name@company.com" /></CardContent>
    <CardFooter><Button>Send invite</Button><Button variant="ghost">Copy link</Button></CardFooter>
  </Card>
);

export const SeparatorDemo = () => (
  <div className="grid w-72 gap-4 text-sm">
    <Separator>or</Separator>
    <div className="flex h-5 items-center justify-center gap-4"><span>Docs</span><Separator orientation="vertical" /><span>Source</span><Separator orientation="vertical" /><span>License</span></div>
  </div>
);

const ZONES = ["Amsterdam", "Auckland", "Berlin", "Bogotá", "Chicago", "Dubai", "Helsinki", "Kolkata", "Lagos", "Lima", "Lisbon", "Nairobi", "Osaka", "Reykjavík", "Seoul", "Toronto"];
export const ScrollAreaDemo = () => (
  <div className="w-60">
    <ScrollArea label="Time zones" maxHeight={200}>
      <ul className="grid gap-1 text-sm">{ZONES.map((z) => <li key={z} className="px-2 py-1.5">{z}</li>)}</ul>
    </ScrollArea>
  </div>
);

export const CollapsibleDemo = () => (
  <div className="min-h-36 w-72"><Collapsible trigger="Advanced settings" defaultOpen>Requests time out after 30 seconds and retry twice before they fail.</Collapsible></div>
);

export const ItemDemo = () => (
  <div className="grid w-80 max-w-full gap-1.5">
    <Item media={<GlobeAltIcon width={20} height={20} />} title="Public profile" description="Anyone with the link can see it" action={<Toggle label="Public profile" defaultChecked />} />
    <Item media={<CloudArrowUpIcon width={20} height={20} />} title="Backups" description="Runs every night" onClick={() => {}} />
  </div>
);

export const TableDemo = () => (
  <div className="w-96 max-w-full">
    <Table>
      <TableHeader><TableRow><TableHead>Branch</TableHead><TableHead>Status</TableHead><TableHead style={{ textAlign: "right" }}>Commits</TableHead></TableRow></TableHeader>
      <TableBody>
        <TableRow><TableCell>main</TableCell><TableCell><Badge tone="positive">Deployed</Badge></TableCell><TableCell style={{ textAlign: "right" }}>48</TableCell></TableRow>
        <TableRow><TableCell>new-header</TableCell><TableCell><Badge tone="warning">In review</Badge></TableCell><TableCell style={{ textAlign: "right" }}>7</TableCell></TableRow>
        <TableRow><TableCell>fix-tabs</TableCell><TableCell><Badge>Draft</Badge></TableCell><TableCell style={{ textAlign: "right" }}>2</TableCell></TableRow>
      </TableBody>
    </Table>
  </div>
);

export const KbdDemo = () => (
  <div className="grid gap-3 text-sm">
    <span className="flex items-center justify-between gap-10">Search <Kbd keys={["⌘", "K"]} /></span>
    <span className="flex items-center justify-between gap-10">Undo <Kbd keys={["⌘", "Z"]} /></span>
    <span className="flex items-center justify-between gap-10">Close <Kbd keys="esc" /></span>
  </div>
);

export const AlertDemo = () => (
  <div className="grid w-96 max-w-full gap-2">
    <Alert title="A new version is ready">Reload the page to get it.</Alert>
    <Alert tone="warning" title="Your card expires this month" action={<Button size="sm" variant="secondary">Update card</Button>} />
    <Alert tone="negative" title="The upload did not finish" onDismiss={() => {}}>Check your connection and try again.</Alert>
  </div>
);

export const ToasterDemo = () => (
  <div className="flex flex-wrap justify-center gap-2">
    <Button variant="secondary" onClick={() => toast("Message archived", { action: { label: "Undo", onClick: () => toast("Message restored") } })}>With undo</Button>
    <Button variant="secondary" onClick={() => { void toast.promise(wait(1600), { loading: "Uploading", success: "Upload finished", error: "Upload failed" }); }}>Promise</Button>
    <Button variant="secondary" onClick={() => toast.error("Could not save", { description: "You appear to be offline." })}>Error</Button>
    <Toaster />
  </div>
);
