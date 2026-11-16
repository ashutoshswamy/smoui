"use client";

import { useEffect, useState } from "react";
import { BorderBeam, WaterLevel, ImageTrail, Starfield, AddressAutocomplete, AttachmentChip, ConsentCard, DeviceApproval, ExchangeRateChip, KpiGrid, LyricsView, PaymentMethodPicker, PhoneInput, ResetPasswordForm, TokenMeter, ToolCallCard, Tooltip, TrackList, TwoFactorSetup, VolumeControl, WaveformScrubber } from "@ashutoshswamy/smoui";
import type { Address, PaymentMethod } from "@ashutoshswamy/smoui";

export const PhoneDemo = () => <PhoneInput label="Mobile number" defaultCountry="GB" />;

const ADDRESSES: Address[] = [
  { line1: "214 Larkspur Lane", city: "Portland", region: "OR", postcode: "97214", country: "US" },
  { line1: "214 Larkin Street", city: "San Francisco", region: "CA", postcode: "94102", country: "US" },
  { line1: "21 Larkhall Rise", city: "London", postcode: "SW4 6HE", country: "GB" },
  { line1: "2140 Lakeshore Drive", city: "Chicago", region: "IL", postcode: "60614", country: "US" },
  { line1: "8 Orchard Row", city: "Leeds", postcode: "LS6 2AB", country: "GB" },
];

/** Stands in for a real geocoder: filters after a short delay. */
const lookup = (q: string) =>
  new Promise<Address[]>((done) => setTimeout(() => done(ADDRESSES.filter((a) => a.line1.toLowerCase().includes(q.toLowerCase()))), 450));

export const AddressDemo = () => <AddressAutocomplete label="Delivery address" source={lookup} />;

const METHODS: PaymentMethod[] = [
  { id: "visa", kind: "card", title: "Visa", detail: "•••• 4242", note: "Expires 08/27" },
  { id: "chase", kind: "bank", title: "Chase checking", detail: "Account ending 0912", note: "Default" },
  { id: "apple", kind: "wallet", title: "Apple Pay", detail: "This device" },
  { id: "old", kind: "card", title: "Mastercard", detail: "•••• 5100", note: "Expired", disabled: true },
];

export const PaymentPickerDemo = () => <PaymentMethodPicker label="Pay with" methods={METHODS} defaultValue="chase" onAdd={() => {}} />;

const btn = "rounded-full bg-ink/10 px-4 py-2 text-sm font-semibold";
export const TooltipDemo = () => (
  <div className="flex gap-3">
    <Tooltip content="Copy link" shortcut="C"><button type="button" className={btn}>Share</button></Tooltip>
    <Tooltip content="Moves it to the archive. You can restore it for 30 days."><button type="button" className={btn}>Archive</button></Tooltip>
    <Tooltip content="Open settings" side="bottom" shortcut=","><button type="button" className={btn}>Settings</button></Tooltip>
  </div>
);

const SPLIT = [
  { label: "System prompt", value: 3200 },
  { label: "Conversation", value: 41800 },
  { label: "Tool results", value: 18600 },
  { label: "Files", value: 12400 },
];

export function TokenMeterDemo() {
  const [grow, setGrow] = useState(0);
  const segs = SPLIT.map((s, i) => (i === 1 ? { ...s, value: s.value + grow } : s));
  return (
    <div className="grid w-full max-w-sm gap-3">
      <TokenMeter label="Context window" limit={128000} segments={segs} />
      <div className="flex gap-2">
        <button type="button" className={btn} onClick={() => setGrow((g) => g + 18000)}>Add a long reply</button>
        <button type="button" className={btn} onClick={() => setGrow(0)}>Reset</button>
      </div>
    </div>
  );
}

export function ToolCallDemo() {
  const [status, setStatus] = useState<"running" | "done">("running");
  useEffect(() => { const t = setTimeout(() => setStatus("done"), 2200); return () => clearTimeout(t); }, []);
  return (
    <div className="grid w-full max-w-md gap-2">
      <ToolCallCard
        name="search_orders"
        status={status}
        input={{ customer_id: "cus_8Hq2", status: "shipped", limit: 3 }}
        output={status === "done" ? { count: 3, newest: "ORD-20418", total: "$184.20" } : undefined}
        durationMs={1840}
        defaultOpen
      />
      <ToolCallCard name="refund_payment" status="error" input={{ order: "ORD-20311", amount: 64 }} error="Refund window closed on 2 Oct." durationMs={312} />
    </div>
  );
}

export function AttachmentDemo() {
  const [pct, setPct] = useState(0.12);
  useEffect(() => {
    const t = setInterval(() => setPct((p) => (p >= 1 ? 0.08 : Math.min(1, p + 0.07))), 420);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <AttachmentChip name="Q3 board deck final v2.pdf" size={2411724} type="application/pdf" onRemove={() => {}} />
      <AttachmentChip name="site-visit-notes.docx" type="application/msword" status="uploading" progress={pct} onRemove={() => {}} />
      <AttachmentChip name="receipts-march.zip" size={18204221} type="application/zip" status="error" onRetry={() => {}} onRemove={() => {}} />
    </div>
  );
}

export function RateDemo() {
  const [rate, setRate] = useState(0.9214);
  useEffect(() => {
    const t = setInterval(() => setRate((r) => +(r + (Math.random() - 0.48) * 0.004).toFixed(4)), 2200);
    return () => clearInterval(t);
  }, []);
  return <ExchangeRateChip from="USD" to="EUR" rate={rate} />;
}

export const KpiDemo = () => (
  <KpiGrid
    title="This month"
    items={[
      { label: "Revenue", value: 48210, prefix: "$", delta: 12.4, data: [31, 33, 32, 38, 41, 40, 46, 48] },
      { label: "Active accounts", value: 1286, delta: 4.1, data: [11, 12, 12, 13, 12, 13, 14, 13] },
      { label: "Churn", value: 2.4, suffix: "%", decimals: 1, delta: -0.6, data: [3.1, 3, 2.9, 2.8, 2.7, 2.5, 2.5, 2.4] },
      { label: "Avg. order", value: 62.8, prefix: "$", decimals: 2, delta: 1.9 },
    ]}
  />
);

/* media and auth */

/** Playhead that advances on its own, so the media demos have something to show. */
function useClock(duration: number, running = true) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!running) return;
    const i = setInterval(() => setT((s) => (s + 0.25 >= duration ? 0 : s + 0.25)), 250);
    return () => clearInterval(i);
  }, [duration, running]);
  return [t, setT] as const;
}

export function WaveformDemo() {
  const [t, setT] = useClock(214);
  return <div className="w-full max-w-md"><WaveformScrubber duration={214} value={t} onChange={setT} label="Seek in Night Ferry" /></div>;
}

export const VolumeDemo = () => <VolumeControl defaultValue={0.6} />;

const TRACKS = [
  { id: "1", title: "Night Ferry", artist: "Halden Moss", duration: 214 },
  { id: "2", title: "Salt on the Glass", artist: "Halden Moss", duration: 187 },
  { id: "3", title: "Low Tide Radio", artist: "Ines Varga", duration: 243 },
  { id: "4", title: "Paper Lanterns", artist: "Ines Varga", duration: 198 },
];

export function TrackListDemo() {
  const [current, setCurrent] = useState("2");
  const [playing, setPlaying] = useState(true);
  return (
    <div className="w-full max-w-sm">
      <TrackList label="Album tracks" tracks={TRACKS} current={current} playing={playing} onSelect={(id) => { if (id === current) setPlaying((p) => !p); else { setCurrent(id); setPlaying(true); } }} />
    </div>
  );
}

const LYRICS = [
  "The ferry leaves before the light",
  "and every window holds a name",
  "I counted all the harbour bells",
  "and none of them were quite the same",
  "So take the long way home tonight",
  "let the engine hum us slow",
  "there is a lamp on the far pier",
  "and it is the only one I know",
].map((text, i) => ({ time: i * 4, text }));

export function LyricsDemo() {
  const [t, setT] = useClock(32);
  return <div className="w-full max-w-sm"><LyricsView lines={LYRICS} currentTime={t} onSeek={setT} height={300} /></div>;
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const DeviceDemo = () => <DeviceApproval device="Chrome on Windows" location="Lisbon, Portugal" when="2 minutes ago" ip="188.93.41.207" onApprove={() => wait(900)} onDeny={() => wait(900)} />;

export const ConsentDemo = () => (
  <ConsentCard
    appName="Ledgerly"
    account="your Northwind Bank account"
    scopes={[
      { id: "profile", label: "Your name and email", required: true },
      { id: "balances", label: "View account balances", description: "Current and available balance." },
      { id: "history", label: "Read transaction history", description: "The last 24 months." },
      { id: "transfer", label: "Start transfers", description: "Always asks you to confirm." },
    ]}
    onAllow={() => wait(1000)}
    onDeny={() => {}}
  />
);

export const ResetDemo = () => <ResetPasswordForm onSubmit={() => wait(1000)} />;

export const TwoFactorDemo = () => (
  <TwoFactorSetup
    secret="JBSWY3DPEHPK3PXP6KQ2"
    qr={<div className="grid h-36 w-36 place-items-center text-center text-xs text-black/60">Your QR code renders here</div>}
    onVerify={async (code) => { await wait(900); if (code !== "123456") throw new Error("That code is wrong. Try 123456 in this demo."); }}
  />
);

/* effects */

export const BeamDemo = () => (
  <BorderBeam radius={24}>
    <div className="grid w-72 gap-1 rounded-[24px] bg-ink/5 p-6">
      <strong className="text-lg">Priority support</strong>
      <span className="text-sm opacity-65">Replies inside the hour, every day of the week.</span>
    </div>
  </BorderBeam>
);

export const StarfieldDemo = () => (
  <div className="w-full max-w-lg overflow-hidden rounded-[24px] bg-ink text-surface"><Starfield height={240} /></div>
);

const TILES = ["#d6a98c", "#8fb3a3", "#b4a0c8", "#e0c27a", "#8aa6c9"];
export const TrailDemo = () => (
  <div className="w-full max-w-lg">
    <ImageTrail
      height={260}
      items={TILES.map((c) => <div key={c} className="h-full w-full" style={{ background: c }} />)}
    >
      <span className="text-sm opacity-60">Move your pointer across this area</span>
    </ImageTrail>
  </div>
);

export function WaterDemo() {
  const [v, setV] = useState(62);
  return (
    <div className="grid justify-items-center gap-4">
      <div className="flex items-end gap-8">
        <WaterLevel value={v} unit="L" max={200} low={0.2} label="Rainwater tank" />
        <WaterLevel value={v} max={200} shape="circle" size={120} label="Flask" />
      </div>
      <div className="flex gap-2">
        <button type="button" className={btn} onClick={() => setV((x) => Math.max(0, x - 40))}>Drain 40 L</button>
        <button type="button" className={btn} onClick={() => setV((x) => Math.min(200, x + 40))}>Fill 40 L</button>
      </div>
    </div>
  );
}
