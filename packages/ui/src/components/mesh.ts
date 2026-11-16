// Grainy mesh gradients for avatars and banners. Internal.
const P = [
  ["#ff8fd0", "#ff3fa6", "#6a35ff", "#ffd3ec"],
  ["#7fe3ff", "#2b8cff", "#5a35ff", "#cdf3ff"],
  ["#d6ff5a", "#22d39a", "#0a8a8f", "#efffb0"],
  ["#ffb866", "#ff4a5e", "#c31f86", "#ffe0b8"],
  ["#fff27a", "#ffa51f", "#ff4a2e", "#fff3bf"],
  ["#7dffea", "#1fa8ff", "#3a3cff", "#c9fff5"],
  ["#ffd3f1", "#c07bff", "#ff4f9a", "#f0dcff"],
  ["#c2ffd6", "#2fe08a", "#0a9a6a", "#e2ffec"],
] as const;

export const PALETTES = P.length;
export const GRAIN = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .6 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export const hash = (s: string) => {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  h ^= h >>> 15; h = Math.imul(h, 2246822519); h ^= h >>> 13;
  return h >>> 0;
};

/** Three soft spots of color over a base, under fine grain. `pos` are the 3 spot centers in %. */
export const mesh = (palette: number, pos: number[] = [12, 10, 92, 8, 88, 96]) => {
  const [l, a, b, p] = P[((palette % P.length) + P.length) % P.length];
  return {
    backgroundImage: `${GRAIN}, radial-gradient(70% 70% at ${pos[0]}% ${pos[1]}%, ${l} 0, transparent 70%), radial-gradient(60% 60% at ${pos[2]}% ${pos[3]}%, ${p} 0, transparent 70%), radial-gradient(75% 75% at ${pos[4]}% ${pos[5]}%, ${b} 0, transparent 72%)`,
    backgroundColor: a,
    backgroundBlendMode: "overlay, normal, normal, normal",
  } as const;
};

export const colors = (palette: number) => {
  const [l, a, b, p] = P[((palette % P.length) + P.length) % P.length];
  return { l, a, b, p };
};
