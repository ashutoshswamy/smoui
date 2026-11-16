"use client";
import { useRef, useState } from "react";
import { AvatarPicker, AvatarUpload, PatternLock, RangeSlider, RichTextToolbar, SignaturePad, StatefulButton, type SignaturePadHandle } from "@ashutoshswamy/smoui";

export function RichTextToolbarDemo() {
  const editor = useRef<HTMLDivElement>(null);
  return <div className="w-full max-w-sm rounded-2xl bg-bg p-5">
    <div ref={editor} contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-label="Editable text" className="min-h-28 rounded-xl p-3 text-sm leading-relaxed outline-none transition-colors focus:bg-bg" spellCheck={false}>
      Select some of this text to format it. You can make a word bold, italic, or underlined.
    </div>
    <RichTextToolbar editorRef={editor} />
  </div>;
}

export function StatefulButtonDemo() {
  return (
    <StatefulButton className="rounded-full bg-ink px-6 py-3 font-medium text-bg" onClick={() => new Promise((r) => setTimeout(r, 1400))}>
      Save changes
    </StatefulButton>
  );
}

export function RangeSliderDemo() {
  return (
    <div className="w-full max-w-sm">
      <RangeSlider label="Price" defaultValue={[20, 70]} format={(v) => "$" + v} />
    </div>
  );
}

/** The right pattern is an L: down the left column and along the bottom. */
export function PatternLockDemo() {
  return (
    <div className="grid justify-items-center gap-2">
      <PatternLock onComplete={(p) => p.join() === "0,3,6,7,8"} />
      <p className="text-xs text-mute">Hint: draw an L, down the left and along the bottom.</p>
    </div>
  );
}

/** The pad, the SVG it reports through onChange, and a PNG download through the ref. */
export function SignaturePadDemo() {
  const pad = useRef<SignaturePadHandle>(null);
  const [svg, setSvg] = useState<string | null>(null);
  const save = () => {
    const png = pad.current?.toPng();
    if (!png) return;
    const a = document.createElement("a");
    a.href = png;
    a.download = "signature.png";
    a.click();
  };
  return (
    <div className="grid w-full max-w-sm gap-4">
      <SignaturePad ref={pad} onChange={setSvg} />
      <div className="flex items-center gap-3">
        <div className="grid h-14 flex-1 place-items-center overflow-hidden rounded-2xl bg-bg">
          {svg ? <img alt="Exported signature" src={`data:image/svg+xml;utf8,${encodeURIComponent(svg)}`} className="max-h-12 max-w-full" /> : <span className="text-xs text-mute">Exported SVG appears here</span>}
        </div>
        <button type="button" onClick={save} disabled={!svg} className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-bg disabled:opacity-40">Save PNG</button>
      </div>
    </div>
  );
}

import { AddButton, CartSummary, NotchDial, OtpInput, PromoCodeField } from "@ashutoshswamy/smoui";

export function NotchDialDemo() {
  return <div className="grid w-full max-w-md justify-items-center gap-3"><NotchDial defaultValue={0} /><p className="text-xs text-mute">Drag sideways, or focus it and use the arrow keys.</p></div>;
}

export function AddButtonDemo() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-10 pt-6">
      <AddButton name="Oat milk" max={6} />
      <AddButton name="Croissant" defaultQuantity={2} />
      <p className="basis-full text-center text-xs text-mute">Hold + or − to repeat. Push past the limit.</p>
    </div>
  );
}

export function PromoDemo() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <PromoCodeField onApply={async (c) => { await new Promise((r) => setTimeout(r, 800)); if (c === "SMOOTH10") return "10% off"; if (c === "EXPIRED") throw new Error("That code expired on 1 March."); throw new Error("We do not know that code."); }} />
      <p className="text-center text-xs text-mute">Try SMOOTH10, EXPIRED, or anything else.</p>
    </div>
  );
}

export const CartDemo = () => (
  <CartSummary
    defaultQuantities={{ croissant: 2 }}
    items={[
      { id: "milk", name: "Oat milk", price: 3.2, detail: "1 L", max: 6 },
      { id: "croissant", name: "Butter croissant", price: 2.6, detail: "baked today", max: 8 },
      { id: "cherries", name: "Cherries", price: 5.8, detail: "500 g", max: 3 },
    ]}
  />
);

export function OtpDemo() {
  const [err, setErr] = useState("");
  const [ok, setOk] = useState(false);
  return (
    <div className="grid w-full max-w-sm justify-items-center gap-4">
      <OtpInput groupSize={3} autoFocus={false} error={err} onChange={() => { setErr(""); setOk(false); }} onComplete={(c) => (c === "123456" ? setOk(true) : setErr("That code is not right."))} />
      <p className="text-xs text-mute">{ok ? "Verified." : "The right code is 123456. Try pasting it."}</p>
    </div>
  );
}

export function AvatarPickerDemo() {
  return <AvatarPicker label="Profile picture" defaultValue="2" />;
}

export function AvatarUploadDemo() {
  return <AvatarUpload onSave={() => new Promise((r) => setTimeout(r, 900))} />;
}
