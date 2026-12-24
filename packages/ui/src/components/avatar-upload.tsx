import type { KeyboardEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { ACCENT, corner, EDGE, FILL1, FILL2, FILL3, NEGATIVE, SPRING, tone } from "./tokens";
import { JellySlider } from "./jelly-slider";
import { StatefulButton } from "./stateful-button";
import { Paths } from "./icon";
import { useCorner } from "./style-provider";

export interface AvatarUploadProps {
  /** Called with the cropped square image (512px PNG) and an object URL for it. Return a promise to show the saving state. */
  onSave?: (image: Blob, url: string) => void | Promise<unknown>;
  onRemove?: () => void;
  /** Diameter of the crop circle in px. The stage around it is larger, so you can see what you are cutting. */
  size?: number;
  /** Largest file accepted, in megabytes. */
  maxSizeMB?: number;
  /** Accessible name for the file field. */
  label?: string;
  className?: string;
}

const OUT = 512;
const MAX_ZOOM = 3;
const SCRIM = "color-mix(in srgb, var(--smoui-ring, Canvas) 74%, transparent)";

/** The crop, shown small. It follows the stage live: same photo, same offset, scaled down. */
function Preview({ src, nat, dw, dh, x, y, size, d }: { src: string; nat: [number, number]; dw: number; dh: number; x: MotionValue<number>; y: MotionValue<number>; size: number; d: number }) {
  const r = d / size;
  const px = useTransform(x, (v) => v * r);
  const py = useTransform(y, (v) => v * r);
  void nat;
  return (
    <span aria-hidden style={{ position: "relative", display: "block", width: d, height: d, borderRadius: 999, overflow: "hidden", background: FILL3, flexShrink: 0 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <motion.img src={src} alt="" draggable={false} style={{ position: "absolute", left: "50%", top: "50%", width: dw * r, height: dh * r, maxWidth: "none", marginLeft: -(dw * r) / 2, marginTop: -(dh * r) / 2, x: px, y: py }} />
    </span>
  );
}

/** Drop or choose a photo, then frame it under a crop circle: the stage shows the whole photo, the circle shows what you keep, and three live previews show how it will look. Drag, zoom, or use the arrow keys. */
export function AvatarUpload({ onSave, onRemove, size = 168, maxSizeMB = 5, label = "Profile photo", className }: AvatarUploadProps) {
  const cornerOf = useCorner();
  const reduce = useReducedMotion();
  const stage = Math.round(size * 1.7);
  const file = useRef<HTMLInputElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [nat, setNat] = useState<[number, number]>([1, 1]);
  const [zoom, setZoom] = useState(1);
  const [over, setOver] = useState(false);
  const [error, setError] = useState("");
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // at zoom 1 the photo exactly covers the circle; zoom scales it from there
  const base = size / Math.min(nat[0], nat[1]);
  const dw = nat[0] * base * zoom, dh = nat[1] * base * zoom;
  const lim = { x: Math.max(0, (dw - size) / 2), y: Math.max(0, (dh - size) / 2) };

  useEffect(() => () => { if (src) URL.revokeObjectURL(src); }, [src]);
  // zooming out can leave the photo past its new edge, so ease it back until the circle is covered again
  useEffect(() => {
    const cx = Math.min(lim.x, Math.max(-lim.x, x.get())), cy = Math.min(lim.y, Math.max(-lim.y, y.get()));
    if (cx !== x.get()) animate(x, cx, SPRING.soft);
    if (cy !== y.get()) animate(y, cy, SPRING.soft);
  }, [lim.x, lim.y, x, y]);

  const take = useCallback((f?: File | null) => {
    if (!f) return;
    if (!f.type.startsWith("image/")) return setError("That is not an image. Try a PNG, JPG or WebP.");
    if (f.size > maxSizeMB * 1024 * 1024) return setError(`That file is over ${maxSizeMB} MB. Pick a smaller one.`);
    setError("");
    setZoom(1);
    x.set(0);
    y.set(0);
    setSrc(URL.createObjectURL(f));
  }, [maxSizeMB, x, y]);

  const save = async () => {
    const el = img.current;
    if (!el) return;
    const k = OUT / size, c = document.createElement("canvas");
    c.width = c.height = OUT;
    c.getContext("2d")!.drawImage(el, 0, 0, nat[0], nat[1], (size / 2 - dw / 2 + x.get()) * k, (size / 2 - dh / 2 + y.get()) * k, dw * k, dh * k);
    const blob = await new Promise<Blob>((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("export failed"))), "image/png"));
    await onSave?.(blob, URL.createObjectURL(blob));
  };
  const clear = () => { setSrc(null); setError(""); if (file.current) file.current.value = ""; onRemove?.(); };

  const nudge = (e: KeyboardEvent) => {
    const d = e.shiftKey ? 24 : 8;
    const to = (mv: MotionValue<number>, v: number, l: number) => animate(mv, Math.min(l, Math.max(-l, v)), SPRING.fade);
    if (e.key === "ArrowLeft") to(x, x.get() + d, lim.x);
    else if (e.key === "ArrowRight") to(x, x.get() - d, lim.x);
    else if (e.key === "ArrowUp") to(y, y.get() + d, lim.y);
    else if (e.key === "ArrowDown") to(y, y.get() - d, lim.y);
    else if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(MAX_ZOOM, z + 0.1));
    else if (e.key === "-") setZoom((z) => Math.max(1, z - 0.1));
    else return;
    e.preventDefault();
  };

  const pill = { height: 38, padding: "0 18px", border: 0, borderRadius: 999, background: FILL2, boxShadow: EDGE, color: "inherit", font: "inherit", fontSize: 14, fontWeight: 600, cursor: "pointer" } as const;
  const hole = `radial-gradient(circle at 50% 50%, transparent ${size / 2 - 0.5}px, ${SCRIM} ${size / 2 + 0.5}px)`;

  return (
    <div className={className} style={{ display: "grid", justifyItems: "center", gap: 14, width: "fit-content", maxWidth: "100%", padding: 12 }}>
      <input ref={file} type="file" accept="image/*" aria-label={label} hidden onChange={(e) => { take(e.target.files?.[0]); e.target.value = ""; }} />

      <motion.div layout={!reduce} transition={SPRING.soft} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 28 }}>
        <motion.div
          layout={!reduce ? "position" : false}
          animate={{ scale: over ? 1.03 : 1 }}
          transition={SPRING.settle}
          onDragOver={(e) => { e.preventDefault(); setOver(true); }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files?.[0]); }}
          style={{ position: "relative", width: stage, height: stage, maxWidth: "100%", borderRadius: cornerOf(36), background: over ? tone(22) : FILL1, overflow: "hidden", transition: "background .2s" }}
        >
          {src ? (
            <div
              role="group"
              tabIndex={0}
              aria-label="Crop. Drag the photo, or use the arrow keys to move it and plus and minus to zoom."
              onKeyDown={nudge}
              style={{ position: "absolute", inset: 0, outlineOffset: -4, borderRadius: corner(36) }}
            >
              <motion.img
                ref={img}
                src={src}
                alt=""
                draggable={false}
                initial={reduce ? false : { opacity: 0, scale: 1.18 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={SPRING.soft}
                onLoad={(e) => setNat([e.currentTarget.naturalWidth, e.currentTarget.naturalHeight])}
                onDragStart={(e) => e.preventDefault()}
                style={{ position: "absolute", left: "50%", top: "50%", width: dw, height: dh, maxWidth: "none", marginLeft: -dw / 2, marginTop: -dh / 2, x, y, cursor: "grab", touchAction: "none", userSelect: "none" }}
              />
              {/* the drag layer sits over the scrim so the whole stage grabs, not just the circle */}
              <motion.div
                drag
                dragMomentum={false}
                dragElastic={0}
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                onDrag={(_, i) => { x.set(Math.min(lim.x, Math.max(-lim.x, x.get() + i.delta.x))); y.set(Math.min(lim.y, Math.max(-lim.y, y.get() + i.delta.y))); }}
                whileTap={{ cursor: "grabbing" }}
                style={{ position: "absolute", inset: 0, cursor: "grab", touchAction: "none", background: hole }}
              />
              <svg aria-hidden width={stage} height={stage} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                <circle cx={stage / 2} cy={stage / 2} r={size / 2} fill="none" stroke={ACCENT} strokeWidth="2" opacity="0.9" />
              </svg>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => file.current?.click()}
              aria-label={`Choose ${label.toLowerCase()}`}
              style={{ position: "absolute", inset: 0, display: "grid", placeContent: "center", justifyItems: "center", gap: 14, border: 0, background: "none", color: "inherit", font: "inherit", cursor: "pointer", padding: 16, textAlign: "center" }}
            >
              <motion.span
                aria-hidden
                animate={{ scale: over ? 1.12 : 1 }}
                transition={SPRING.pop}
                style={{ position: "relative", display: "grid", placeItems: "center", width: size * 0.62, height: size * 0.62, borderRadius: 999, background: over ? ACCENT : FILL3, color: over ? "var(--smoui-on-accent, Canvas)" : "inherit", transition: "background .2s, color .2s" }}
              >
                {!reduce && !over && <motion.span aria-hidden animate={{ scale: [1, 1.5], opacity: [0.35, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }} style={{ position: "absolute", inset: 0, borderRadius: 999, background: FILL3 }} />}
                <motion.svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" animate={{ y: over ? -3 : 0 }} transition={SPRING.pop} style={{ position: "relative" }}><Paths name="photo" /></motion.svg>
              </motion.span>
              <span style={{ display: "grid", gap: 2 }}>
                <span style={{ fontSize: 15, fontWeight: 600 }}>{over ? "Drop to crop" : "Drop a photo"}</span>
                <span style={{ fontSize: 13, opacity: 0.6 }}>or <u style={{ textUnderlineOffset: 3 }}>browse files</u></span>
              </span>
            </button>
          )}
        </motion.div>

        <AnimatePresence initial={false}>
          {src && (
            <motion.div key="side" layout="position" initial={reduce ? false : { opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={SPRING.soft} style={{ display: "grid", gap: 22, width: 252 }}>
              <div style={{ display: "grid", gap: 10 }}>
                <span style={{ fontSize: 13, opacity: 0.6 }}>Preview</span>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 14 }}>
                  {[72, 44, 26].map((d) => <Preview key={d} src={src} nat={nat} dw={dw} dh={dh} x={x} y={y} size={size} d={d} />)}
                </div>
              </div>
              <div style={{ display: "grid", gap: 8 }}>
                <span style={{ fontSize: 13, opacity: 0.6 }}>Zoom</span>
                <JellySlider label="Zoom" min={1} max={MAX_ZOOM} step={0.01} value={zoom} onChange={setZoom} format={(v) => `${Math.round(v * 100)}%`} />
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <StatefulButton onClick={save} loadingLabel="Saving" successLabel="Saved" errorLabel="Try again" style={{ ...pill, background: ACCENT, color: "var(--smoui-on-accent, Canvas)" }}>Save</StatefulButton>
                <button type="button" onClick={() => file.current?.click()} style={pill}>Change</button>
                <button type="button" onClick={clear} style={pill}>Remove</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.p
        key={error}
        role="alert"
        animate={error && !reduce ? { x: [0, -6, 5, -3, 0] } : { x: 0 }}
        transition={{ duration: 0.35 }}
        style={{ margin: 0, minHeight: 18, textAlign: "center", fontSize: 13, color: NEGATIVE }}
      >
        {error}
      </motion.p>
    </div>
  );
}
