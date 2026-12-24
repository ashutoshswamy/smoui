"use client";

import { useState } from "react";
import { BoldIcon, ItalicIcon, LinkIcon, UnderlineIcon } from "@heroicons/react/24/outline";
import {
  AspectRatio, Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, CheckboxGroup, Field, Fieldset, FileInput, Input, InputGroup, Menubar, NativeSelect, PageHeader, Select, Separator, Slider, StatusDot,
  StyleProvider, SwatchPicker, ToggleButton, Toolbar, type StyleName,
} from "@ashutoshswamy/smoui";

const icon = { width: 18, height: 18, strokeWidth: 2 } as const;
const PLACES = [{ value: "ber", label: "Berlin" }, { value: "blr", label: "Bengaluru" }, { value: "lis", label: "Lisbon" }, { value: "osa", label: "Osaka" }, { value: "syd", label: "Sydney", disabled: true }];

/** The same small form in one style, for comparing them on the Styles page. */
export function StyleSample({ name }: { name: StyleName }) {
  return (
    <StyleProvider name={name}>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 rounded-xl bg-surface p-5 sm:grid-cols-2 md:p-8">
        <div className="grid content-start gap-3">
          <Input aria-label={`Email, ${name} style`} placeholder="name@company.com" />
          <Select aria-label={`Office, ${name} style`} options={PLACES} defaultValue="blr" />
          <div className="flex flex-wrap gap-2"><Button>Save</Button><Button variant="secondary">Preview</Button><Button variant="ghost">Cancel</Button></div>
          <div className="flex flex-wrap items-center gap-2"><ToggleButton defaultPressed>Weekly</ToggleButton><Badge>Draft</Badge><Badge tone="positive">Live</Badge></div>
        </div>
        <Card>
          <CardHeader><CardTitle>Office hours</CardTitle><CardDescription>Shown on your public page.</CardDescription></CardHeader>
          <CardContent><InputGroup label="Hours"><Input aria-label="From" type="time" defaultValue="09:00" /><Input aria-label="To" type="time" defaultValue="17:30" /></InputGroup></CardContent>
          <CardFooter><Button size="sm">Update</Button></CardFooter>
        </Card>
      </div>
    </StyleProvider>
  );
}

/** One style as a narrow column, for setting all five side by side on the landing page. */
export function StyleLane({ name }: { name: StyleName }) {
  return (
    <StyleProvider name={name}>
      <div className="grid content-start gap-3">
        <h3 className="mb-3 text-2xl font-semibold capitalize">{name}</h3>
        <Input aria-label={`Email, ${name} style`} placeholder="name@company.com" />
        <Select aria-label={`Office, ${name} style`} options={PLACES} defaultValue="lis" />
        <Slider label="Volume" defaultValue={60} />
        <div className="flex flex-wrap items-center gap-2"><Button>Save</Button><Button variant="secondary">Preview</Button></div>
        <div className="flex flex-wrap items-center gap-2"><ToggleButton defaultPressed>Weekly</ToggleButton><Badge>Draft</Badge></div>
      </div>
    </StyleProvider>
  );
}

export const StyleProviderDemo = () => (
  <div className="grid w-72 gap-4">
    {(["outline", "round", "sharp"] as const).map((name) => (
      <StyleProvider key={name} name={name}><InputRow name={name} /></StyleProvider>
    ))}
  </div>
);
const InputRow = ({ name }: { name: string }) => <div className="flex gap-2"><Input aria-label={`Email, ${name} style`} placeholder={name} /><Button>Join</Button></div>;

export const SelectDemo = () => <div className="w-64"><Select aria-label="Office" options={PLACES} placeholder="Choose an office" /></div>;

export const SliderDemo = () => (
  <div className="grid w-72 gap-6">
    <Slider label="Opacity" defaultValue={60} format={(v) => `${v}%`} />
    <Slider label="Corner radius" min={0} max={32} step={2} defaultValue={12} format={(v) => `${v}px`} />
  </div>
);

export function MenubarDemo() {
  const [last, setLast] = useState("");
  return (
    <div className="grid justify-items-center gap-4">
      <Menubar label="Editor" onSelect={setLast} menus={[
        { label: "File", items: [{ id: "New file", label: "New file", icon: "document", shortcut: "⌘N" }, { id: "Open", label: "Open", icon: "folder", shortcut: "⌘O" }, { id: "Delete", label: "Delete", danger: true, separator: true }] },
        { label: "Edit", items: [{ id: "Undo", label: "Undo", shortcut: "⌘Z" }, { id: "Redo", label: "Redo", shortcut: "⇧⌘Z", disabled: true }, { id: "Copy", label: "Copy", icon: "copy", shortcut: "⌘C", separator: true }] },
        { label: "View", items: [{ id: "Zoom in", label: "Zoom in", icon: "plus", shortcut: "⌘+" }, { id: "Zoom out", label: "Zoom out", icon: "minus", shortcut: "⌘-" }] },
      ]} />
      <p aria-live="polite" className="min-h-5 text-sm text-mute">{last && `Picked ${last}`}</p>
    </div>
  );
}

export const InputGroupDemo = () => (
  <div className="grid w-80 max-w-full gap-3">
    <InputGroup label="Invite by email"><Input type="email" aria-label="Email address" placeholder="name@company.com" /><Button>Invite</Button></InputGroup>
    <InputGroup label="Budget"><Input inputMode="decimal" aria-label="Amount" defaultValue="250" /><NativeSelect aria-label="Currency" defaultValue="EUR" style={{ width: 96, flexShrink: 0 }}><option>EUR</option><option>INR</option><option>USD</option></NativeSelect></InputGroup>
  </div>
);

export const FileInputDemo = () => <div className="grid w-80 max-w-full gap-5"><Field label="Contract" hint="PDF only."><FileInput accept="application/pdf" /></Field></div>;

export const CheckboxGroupDemo = () => (
  <div className="w-72">
    <CheckboxGroup label="Notify me about" defaultValue={["replies"]} options={[
      { value: "replies", label: "Replies", description: "When someone answers you" },
      { value: "mentions", label: "Mentions" },
      { value: "billing", label: "Billing", description: "Only account owners get these", disabled: true },
    ]} />
  </div>
);

export const SwatchPickerDemo = () => <SwatchPicker label="Label colour" swatches={[{ color: "#d64545", name: "Red" }, { color: "#d98a1f", name: "Amber" }, { color: "#2f9e5f", name: "Green" }, { color: "#2878c8", name: "Blue" }, { color: "#6b7280", name: "Grey" }]} />;

export const ToolbarDemo = () => (
  <Toolbar label="Formatting">
    <ToggleButton aria-label="Bold"><BoldIcon {...icon} /></ToggleButton>
    <ToggleButton aria-label="Italic"><ItalicIcon {...icon} /></ToggleButton>
    <ToggleButton aria-label="Underline"><UnderlineIcon {...icon} /></ToggleButton>
    <Separator orientation="vertical" />
    <Button variant="ghost" size="icon" aria-label="Add link"><LinkIcon {...icon} /></Button>
    <Button size="sm">Publish</Button>
  </Toolbar>
);

const PHOTO = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#9eacb9"/><path d="M0 130 80 82l60 38 74-62 106 78v44H0z" fill="#6f8191"/><circle cx="252" cy="42" r="16" fill="#eeece7"/></svg>')}`;
export const AspectRatioDemo = () => <div className="w-80 max-w-full"><AspectRatio ratio={16 / 9}><img src={PHOTO} alt="Hills under a pale sun" style={{ width: "100%", height: "100%", objectFit: "cover" }} /></AspectRatio></div>;

export const PageHeaderDemo = () => <div className="w-[28rem] max-w-full"><PageHeader level={2} title="Deployments" description="Every build that reached production." actions={<><Button variant="secondary">Filter</Button><Button>Deploy</Button></>} /></div>;

export const FieldsetDemo = () => (
  <div className="w-80 max-w-full">
    <Fieldset legend="Shipping address" description="Where we send the order.">
      <Field label="Street"><Input autoComplete="off" /></Field>
      <Field label="Country"><Select options={[{ value: "de", label: "Germany" }, { value: "in", label: "India" }, { value: "pt", label: "Portugal" }]} /></Field>
    </Fieldset>
  </div>
);

export const StatusDotDemo = () => (
  <div className="grid gap-3">
    <StatusDot tone="positive" live>Accepting orders</StatusDot>
    <StatusDot tone="warning">Slow responses</StatusDot>
    <StatusDot tone="negative">Offline</StatusDot>
    <StatusDot>Paused</StatusDot>
  </div>
);
